import { afterAll, beforeEach, expect, test } from 'bun:test'

// Test the generated bundles, since those are what gets deployed
import api from './pls-api/index.js'
import script from './pls-script/index.js'

type Received = { headers: Headers; body: string }
let received: Received | undefined

// Fake Plausible server
const upstream = Bun.serve({
  port: 0,
  async fetch(request) {
    received = { headers: request.headers, body: await request.text() }

    if (new URL(request.url).pathname == '/script.js') {
      return new Response('console.log(1)', {
        headers: { 'content-type': 'application/javascript', 'x-other': '1' },
      })
    }

    return new Response(Bun.gzipSync('ok'), {
      status: 202,
      headers: { 'content-encoding': 'gzip', 'cf-a': '1', 'cf-b': '2', 'cf-c': '3', 'x-other': '1' },
    })
  },
})

afterAll(() => upstream.stop(true))

beforeEach(() => {
  received = undefined
  delete process.env.VERCEL
  process.env.PLAUSIBLE_API_EVENT = new URL('/api/event', upstream.url).href
  process.env.PLAUSIBLE_SCRIPT = new URL('/script.js', upstream.url).href

  // Unsigned token that expires in the far future, so the OIDC helper does not try to refresh it
  const payload = Buffer.from(JSON.stringify({ exp: 4_000_000_000 })).toString('base64url')
  process.env.VERCEL_OIDC_TOKEN = `e30.${payload}.sig`
})

function eventRequest() {
  return new Request('https://docs.example.com/pls/api/event', {
    method: 'POST',
    body: '{"n":"pageview"}',
    headers: {
      'content-type': 'text/plain',
      cookie: 'session=1',
      'user-agent': 'test-agent',
      'x-real-ip': '192.0.2.1',
      'x-vercel-a': '1',
      'x-vercel-b': '2',
      'x-vercel-c': '3',
      'x-vercel-d': '4',
    },
  })
}

test('pls-api forwards the event without cookies and Vercel headers', async () => {
  const response = await api.fetch(eventRequest())
  expect(response.status).toBe(202)

  expect(received!.body).toBe('{"n":"pageview"}')
  expect(received!.headers.get('user-agent')).toBe('test-agent')
  expect(received!.headers.get('x-forwarded-for')).toBe('192.0.2.1')
  expect(received!.headers.get('authorization')).toBe('Bearer ' + process.env.VERCEL_OIDC_TOKEN)
  expect(received!.headers.has('cookie')).toBe(false)
  expect([...received!.headers.keys()].filter((key) => key.startsWith('x-vercel-'))).toEqual([])
})

test('pls-api returns the decompressed response without Cloudflare headers', async () => {
  const response = await api.fetch(eventRequest())

  expect(await response.text()).toBe('ok')
  expect(response.headers.has('content-encoding')).toBe(false)
  expect(response.headers.has('content-length')).toBe(false)
  expect(response.headers.get('x-other')).toBe('1')
  expect([...response.headers.keys()].filter((key) => key.startsWith('cf-'))).toEqual([])
})

test('pls-api fails when it is not configured', async () => {
  delete process.env.PLAUSIBLE_API_EVENT
  const response = await api.fetch(eventRequest())
  expect(response.status).toBe(500)
})

test('pls-script proxies the script with cache headers', async () => {
  const response = await script.fetch(new Request('https://docs.example.com/pls/index.js'))
  expect(response.status).toBe(200)
  expect(await response.text()).toContain('console.log(1)')
  expect(response.headers.get('content-type')).toBe('application/javascript')
  expect(response.headers.get('cache-control')).toBe('public, max-age=32400')
  expect(response.headers.has('x-other')).toBe(false)
})

test('pls-script returns an empty script when it is not configured', async () => {
  delete process.env.PLAUSIBLE_SCRIPT
  const response = await script.fetch(new Request('https://docs.example.com/pls/index.js'))
  expect(response.status).toBe(200)
  expect(await response.text()).toBe('')
})
