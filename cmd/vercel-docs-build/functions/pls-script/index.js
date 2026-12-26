var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// functions/node_modules/@vercel/functions/headers.js
var require_headers = __commonJS({
  "functions/node_modules/@vercel/functions/headers.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var headers_exports = {};
    __export2(headers_exports, {
      CITY_HEADER_NAME: () => CITY_HEADER_NAME,
      COUNTRY_HEADER_NAME: () => COUNTRY_HEADER_NAME,
      EMOJI_FLAG_UNICODE_STARTING_POSITION: () => EMOJI_FLAG_UNICODE_STARTING_POSITION,
      IP_HEADER_NAME: () => IP_HEADER_NAME,
      LATITUDE_HEADER_NAME: () => LATITUDE_HEADER_NAME,
      LONGITUDE_HEADER_NAME: () => LONGITUDE_HEADER_NAME,
      POSTAL_CODE_HEADER_NAME: () => POSTAL_CODE_HEADER_NAME,
      REGION_HEADER_NAME: () => REGION_HEADER_NAME,
      REQUEST_ID_HEADER_NAME: () => REQUEST_ID_HEADER_NAME,
      geolocation: () => geolocation2,
      ipAddress: () => ipAddress2
    });
    module2.exports = __toCommonJS2(headers_exports);
    var CITY_HEADER_NAME = "x-vercel-ip-city";
    var COUNTRY_HEADER_NAME = "x-vercel-ip-country";
    var IP_HEADER_NAME = "x-real-ip";
    var LATITUDE_HEADER_NAME = "x-vercel-ip-latitude";
    var LONGITUDE_HEADER_NAME = "x-vercel-ip-longitude";
    var REGION_HEADER_NAME = "x-vercel-ip-country-region";
    var POSTAL_CODE_HEADER_NAME = "x-vercel-ip-postal-code";
    var REQUEST_ID_HEADER_NAME = "x-vercel-id";
    var EMOJI_FLAG_UNICODE_STARTING_POSITION = 127397;
    function getHeader(headers, key) {
      return headers.get(key) ?? void 0;
    }
    function hasRequestHeaders(input) {
      return "headers" in input && typeof input.headers?.get === "function";
    }
    function getHeaderWithDecode(request, key) {
      const header = getHeader(request.headers, key);
      return header ? decodeURIComponent(header) : void 0;
    }
    function getFlag(countryCode) {
      const regex = new RegExp("^[A-Z]{2}$").test(countryCode);
      if (!countryCode || !regex)
        return void 0;
      return String.fromCodePoint(
        ...countryCode.split("").map((char) => EMOJI_FLAG_UNICODE_STARTING_POSITION + char.charCodeAt(0))
      );
    }
    function ipAddress2(input) {
      const headers = hasRequestHeaders(input) ? input.headers : input;
      return getHeader(headers, IP_HEADER_NAME);
    }
    function getRegionFromRequestId(requestId) {
      if (!requestId) {
        return "dev1";
      }
      return requestId.split(":")[0];
    }
    function geolocation2(request) {
      return {
        // city name may be encoded to support multi-byte characters
        city: getHeaderWithDecode(request, CITY_HEADER_NAME),
        country: getHeader(request.headers, COUNTRY_HEADER_NAME),
        flag: getFlag(getHeader(request.headers, COUNTRY_HEADER_NAME)),
        countryRegion: getHeader(request.headers, REGION_HEADER_NAME),
        region: getRegionFromRequestId(
          getHeader(request.headers, REQUEST_ID_HEADER_NAME)
        ),
        latitude: getHeader(request.headers, LATITUDE_HEADER_NAME),
        longitude: getHeader(request.headers, LONGITUDE_HEADER_NAME),
        postalCode: getHeader(request.headers, POSTAL_CODE_HEADER_NAME)
      };
    }
  }
});

// functions/node_modules/@vercel/functions/get-env.js
var require_get_env = __commonJS({
  "functions/node_modules/@vercel/functions/get-env.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var get_env_exports = {};
    __export2(get_env_exports, {
      getEnv: () => getEnv3
    });
    module2.exports = __toCommonJS2(get_env_exports);
    var getEnv3 = (env = process.env) => ({
      /**
       * An indicator to show that System Environment Variables have been exposed to your project's Deployments.
       * @example "1"
       */
      VERCEL: get(env, "VERCEL"),
      /**
       * An indicator that the code is running in a Continuous Integration environment.
       * @example "1"
       */
      CI: get(env, "CI"),
      /**
       * The Environment that the app is deployed and running on.
       * @example "production"
       */
      VERCEL_ENV: get(env, "VERCEL_ENV"),
      /**
       * The domain name of the generated deployment URL. The value does not include the protocol scheme https://.
       * NOTE: This Variable cannot be used in conjunction with Standard Deployment Protection.
       * @example "*.vercel.app"
       */
      VERCEL_URL: get(env, "VERCEL_URL"),
      /**
       * The domain name of the generated Git branch URL. The value does not include the protocol scheme https://.
       * @example "*-git-*.vercel.app"
       */
      VERCEL_BRANCH_URL: get(env, "VERCEL_BRANCH_URL"),
      /**
       * A production domain name of the project. This is useful to reliably generate links that point to production such as OG-image URLs.
       * The value does not include the protocol scheme https://.
       * @example "myproject.vercel.app"
       */
      VERCEL_PROJECT_PRODUCTION_URL: get(env, "VERCEL_PROJECT_PRODUCTION_URL"),
      /**
       * The ID of the Region where the app is running.
       *
       * Possible values:
       * - arn1 (Stockholm, Sweden)
       * - bom1 (Mumbai, India)
       * - cdg1 (Paris, France)
       * - cle1 (Cleveland, USA)
       * - cpt1 (Cape Town, South Africa)
       * - dub1 (Dublin, Ireland)
       * - fra1 (Frankfurt, Germany)
       * - gru1 (São Paulo, Brazil)
       * - hkg1 (Hong Kong)
       * - hnd1 (Tokyo, Japan)
       * - iad1 (Washington, D.C., USA)
       * - icn1 (Seoul, South Korea)
       * - kix1 (Osaka, Japan)
       * - lhr1 (London, United Kingdom)
       * - pdx1 (Portland, USA)
       * - sfo1 (San Francisco, USA)
       * - sin1 (Singapore)
       * - syd1 (Sydney, Australia)
       * - dev1 (Development Region)
       *
       * @example "iad1"
       */
      VERCEL_REGION: get(env, "VERCEL_REGION"),
      /**
       * The unique identifier for the deployment, which can be used to implement Skew Protection.
       * @example "dpl_7Gw5ZMBpQA8h9GF832KGp7nwbuh3"
       */
      VERCEL_DEPLOYMENT_ID: get(env, "VERCEL_DEPLOYMENT_ID"),
      /**
       * When Skew Protection is enabled in Project Settings, this value is set to 1.
       * @example "1"
       */
      VERCEL_SKEW_PROTECTION_ENABLED: get(env, "VERCEL_SKEW_PROTECTION_ENABLED"),
      /**
       * The Protection Bypass for Automation value, if the secret has been generated in the project's Deployment Protection settings.
       */
      VERCEL_AUTOMATION_BYPASS_SECRET: get(env, "VERCEL_AUTOMATION_BYPASS_SECRET"),
      /**
       * The Git Provider the deployment is triggered from.
       * @example "github"
       */
      VERCEL_GIT_PROVIDER: get(env, "VERCEL_GIT_PROVIDER"),
      /**
       * The origin repository the deployment is triggered from.
       * @example "my-site"
       */
      VERCEL_GIT_REPO_SLUG: get(env, "VERCEL_GIT_REPO_SLUG"),
      /**
       * The account that owns the repository the deployment is triggered from.
       * @example "acme"
       */
      VERCEL_GIT_REPO_OWNER: get(env, "VERCEL_GIT_REPO_OWNER"),
      /**
       * The ID of the repository the deployment is triggered from.
       * @example "117716146"
       */
      VERCEL_GIT_REPO_ID: get(env, "VERCEL_GIT_REPO_ID"),
      /**
       * The git branch of the commit the deployment was triggered by.
       * @example "improve-about-page"
       */
      VERCEL_GIT_COMMIT_REF: get(env, "VERCEL_GIT_COMMIT_REF"),
      /**
       * The git SHA of the commit the deployment was triggered by.
       * @example "fa1eade47b73733d6312d5abfad33ce9e4068081"
       */
      VERCEL_GIT_COMMIT_SHA: get(env, "VERCEL_GIT_COMMIT_SHA"),
      /**
       * The message attached to the commit the deployment was triggered by.
       * @example "Update about page"
       */
      VERCEL_GIT_COMMIT_MESSAGE: get(env, "VERCEL_GIT_COMMIT_MESSAGE"),
      /**
       * The username attached to the author of the commit that the project was deployed by.
       * @example "johndoe"
       */
      VERCEL_GIT_COMMIT_AUTHOR_LOGIN: get(env, "VERCEL_GIT_COMMIT_AUTHOR_LOGIN"),
      /**
       * The name attached to the author of the commit that the project was deployed by.
       * @example "John Doe"
       */
      VERCEL_GIT_COMMIT_AUTHOR_NAME: get(env, "VERCEL_GIT_COMMIT_AUTHOR_NAME"),
      /**
       * The git SHA of the last successful deployment for the project and branch.
       * NOTE: This Variable is only exposed when an Ignored Build Step is provided.
       * @example "fa1eade47b73733d6312d5abfad33ce9e4068080"
       */
      VERCEL_GIT_PREVIOUS_SHA: get(env, "VERCEL_GIT_PREVIOUS_SHA"),
      /**
       * The pull request id the deployment was triggered by. If a deployment is created on a branch before a pull request is made, this value will be an empty string.
       * @example "23"
       */
      VERCEL_GIT_PULL_REQUEST_ID: get(env, "VERCEL_GIT_PULL_REQUEST_ID")
    });
    var get = (env, key) => {
      const value = env[key];
      return value === "" ? void 0 : value;
    };
  }
});

// functions/node_modules/@vercel/functions/get-context.js
var require_get_context = __commonJS({
  "functions/node_modules/@vercel/functions/get-context.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var get_context_exports = {};
    __export2(get_context_exports, {
      SYMBOL_FOR_REQ_CONTEXT: () => SYMBOL_FOR_REQ_CONTEXT,
      getContext: () => getContext2
    });
    module2.exports = __toCommonJS2(get_context_exports);
    var SYMBOL_FOR_REQ_CONTEXT = /* @__PURE__ */ Symbol.for("@vercel/request-context");
    function getContext2() {
      const fromSymbol = globalThis;
      return fromSymbol[SYMBOL_FOR_REQ_CONTEXT]?.get?.() ?? {};
    }
  }
});

// functions/node_modules/@vercel/functions/deadline.js
var require_deadline = __commonJS({
  "functions/node_modules/@vercel/functions/deadline.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var deadline_exports = {};
    __export2(deadline_exports, {
      getDeadline: () => getDeadline2
    });
    module2.exports = __toCommonJS2(deadline_exports);
    var import_get_context = require_get_context();
    function getDeadline2() {
      const deadline = (0, import_get_context.getContext)().deadline;
      if (deadline === void 0) {
        return void 0;
      }
      const date = new Date(deadline);
      if (isNaN(date.getTime())) {
        return void 0;
      }
      return date;
    }
  }
});

// functions/node_modules/@vercel/functions/wait-until.js
var require_wait_until = __commonJS({
  "functions/node_modules/@vercel/functions/wait-until.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var wait_until_exports = {};
    __export2(wait_until_exports, {
      waitUntil: () => waitUntil2
    });
    module2.exports = __toCommonJS2(wait_until_exports);
    var import_get_context = require_get_context();
    var waitUntil2 = (promise) => {
      if (promise === null || typeof promise !== "object" || typeof promise.then !== "function") {
        throw new TypeError(
          `waitUntil can only be called with a Promise, got ${typeof promise}`
        );
      }
      return (0, import_get_context.getContext)().waitUntil?.(promise);
    };
  }
});

// functions/node_modules/@vercel/functions/metric.js
var require_metric = __commonJS({
  "functions/node_modules/@vercel/functions/metric.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var metric_exports = {};
    __export2(metric_exports, {
      metric: () => metric2
    });
    module2.exports = __toCommonJS2(metric_exports);
    var RUSTY_RUNTIME_IPC_SYMBOL = /* @__PURE__ */ Symbol.for("@vercel/rusty-runtime-ipc");
    var PIPE_BUF = 4096;
    var DROP_METRIC_ERRORS = /* @__PURE__ */ new Set([
      // The FIFO does not exist.
      "ENOENT",
      // The FIFO has no reader.
      "ENXIO",
      "EPIPE",
      // The pipe is full.
      "EAGAIN"
    ]);
    function metric2(name, value, tags) {
      const ipc = globalThis[RUSTY_RUNTIME_IPC_SYMBOL];
      if (ipc?.sendMetric) {
        ipc.sendMetric(name, value, tags);
        return;
      }
      writeToFifo(name, value, tags);
    }
    function writeToFifo(name, value, tags) {
      const path = globalThis.process?.env?.VERCEL_CUSTOM_METRICS_PATH;
      if (!path) {
        return;
      }
      const line = new TextEncoder().encode(
        `${JSON.stringify({ name, value, tags })}
`
      );
      if (line.byteLength > PIPE_BUF) {
        throw new RangeError(
          `metric(): "${name}" is ${line.byteLength} bytes as a JSON line. The limit in a daemon is ${PIPE_BUF} bytes.`
        );
      }
      const fs = loadFs();
      if (!fs) {
        return;
      }
      try {
        const fd = fs.openSync(
          path,
          fs.constants.O_WRONLY | fs.constants.O_NONBLOCK
        );
        try {
          fs.writeSync(fd, line);
        } finally {
          fs.closeSync(fd);
        }
      } catch (err) {
        if (!DROP_METRIC_ERRORS.has(err.code ?? "")) {
          throw err;
        }
      }
    }
    function loadFs() {
      try {
        return globalThis.process?.getBuiltinModule?.("node:fs");
      } catch {
        return void 0;
      }
    }
  }
});

// functions/node_modules/@vercel/functions/middleware.js
var require_middleware = __commonJS({
  "functions/node_modules/@vercel/functions/middleware.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var middleware_exports = {};
    __export2(middleware_exports, {
      next: () => next2,
      rewrite: () => rewrite2
    });
    module2.exports = __toCommonJS2(middleware_exports);
    function handleMiddlewareField(init, headers) {
      if (init?.request?.headers) {
        if (!(init.request.headers instanceof Headers)) {
          throw new Error("request.headers must be an instance of Headers");
        }
        const keys = [];
        for (const [key, value] of init.request.headers) {
          headers.set("x-middleware-request-" + key, value);
          keys.push(key);
        }
        headers.set("x-middleware-override-headers", keys.join(","));
      }
    }
    function rewrite2(destination, init) {
      const headers = new Headers(init?.headers ?? {});
      headers.set("x-middleware-rewrite", String(destination));
      handleMiddlewareField(init, headers);
      return new Response(null, {
        ...init,
        headers
      });
    }
    function next2(init) {
      const headers = new Headers(init?.headers ?? {});
      headers.set("x-middleware-next", "1");
      handleMiddlewareField(init, headers);
      return new Response(null, {
        ...init,
        headers
      });
    }
  }
});

// functions/node_modules/@vercel/functions/cache/in-memory-cache.js
var require_in_memory_cache = __commonJS({
  "functions/node_modules/@vercel/functions/cache/in-memory-cache.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var in_memory_cache_exports = {};
    __export2(in_memory_cache_exports, {
      InMemoryCache: () => InMemoryCache
    });
    module2.exports = __toCommonJS2(in_memory_cache_exports);
    var InMemoryCache = class {
      constructor() {
        this.cache = {};
      }
      async get(key) {
        const entry = this.cache[key];
        if (entry) {
          if (entry.ttl && entry.lastModified + entry.ttl * 1e3 < Date.now()) {
            await this.delete(key);
            return null;
          }
          return JSON.parse(entry.value);
        }
        return null;
      }
      async set(key, value, options) {
        const serialized = JSON.stringify(value ?? null);
        this.cache[key] = {
          value: serialized,
          lastModified: Date.now(),
          ttl: options?.ttl,
          tags: new Set(options?.tags || [])
        };
      }
      async delete(key) {
        delete this.cache[key];
      }
      async expireTag(tag) {
        const tags = Array.isArray(tag) ? tag : [tag];
        for (const key in this.cache) {
          if (Object.prototype.hasOwnProperty.call(this.cache, key)) {
            const entry = this.cache[key];
            if (tags.some((t) => entry.tags.has(t))) {
              delete this.cache[key];
            }
          }
        }
      }
    };
  }
});

// functions/node_modules/@vercel/functions/cache/build-client.js
var require_build_client = __commonJS({
  "functions/node_modules/@vercel/functions/cache/build-client.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var build_client_exports = {};
    __export2(build_client_exports, {
      BuildCache: () => BuildCache
    });
    module2.exports = __toCommonJS2(build_client_exports);
    var import_index = require_cache();
    var BuildCache = class {
      constructor({
        endpoint,
        headers,
        onError,
        timeout = 500
      }) {
        this.get = async (key) => {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), this.timeout);
          try {
            const res = await fetch(`${this.endpoint}${key}`, {
              headers: this.headers,
              method: "GET",
              signal: controller.signal
            });
            if (res.status === 404) {
              clearTimeout(timeoutId);
              return null;
            }
            if (res.status === 200) {
              const cacheState = res.headers.get(
                import_index.HEADERS_VERCEL_CACHE_STATE
              );
              if (cacheState !== import_index.PkgCacheState.Fresh) {
                res.body?.cancel?.();
                clearTimeout(timeoutId);
                return null;
              }
              const result = await res.json();
              clearTimeout(timeoutId);
              return result;
            } else {
              clearTimeout(timeoutId);
              throw new Error(`Failed to get cache: ${res.statusText}`);
            }
          } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === "AbortError") {
              const timeoutError = new Error(
                `Cache request timed out after ${this.timeout}ms`
              );
              timeoutError.stack = error.stack;
              this.onError?.(timeoutError);
            } else {
              this.onError?.(error);
            }
            return null;
          }
        };
        this.set = async (key, value, options) => {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), this.timeout);
          try {
            const optionalHeaders = {};
            if (options?.ttl) {
              optionalHeaders[import_index.HEADERS_VERCEL_REVALIDATE] = options.ttl.toString();
            }
            if (options?.tags && options.tags.length > 0) {
              optionalHeaders[import_index.HEADERS_VERCEL_CACHE_TAGS] = options.tags.join(",");
            }
            if (options?.name) {
              optionalHeaders[import_index.HEADERS_VERCEL_CACHE_ITEM_NAME] = options.name;
            }
            const res = await fetch(`${this.endpoint}${key}`, {
              method: "POST",
              headers: {
                ...this.headers,
                ...optionalHeaders
              },
              body: JSON.stringify(value),
              signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (res.status !== 200) {
              throw new Error(`Failed to set cache: ${res.status} ${res.statusText}`);
            }
          } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === "AbortError") {
              const timeoutError = new Error(
                `Cache request timed out after ${this.timeout}ms`
              );
              timeoutError.stack = error.stack;
              this.onError?.(timeoutError);
            } else {
              this.onError?.(error);
            }
          }
        };
        this.delete = async (key) => {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), this.timeout);
          try {
            const res = await fetch(`${this.endpoint}${key}`, {
              method: "DELETE",
              headers: this.headers,
              signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (res.status !== 200) {
              throw new Error(`Failed to delete cache: ${res.statusText}`);
            }
          } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === "AbortError") {
              const timeoutError = new Error(
                `Cache request timed out after ${this.timeout}ms`
              );
              timeoutError.stack = error.stack;
              this.onError?.(timeoutError);
            } else {
              this.onError?.(error);
            }
          }
        };
        this.expireTag = async (tag) => {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), this.timeout);
          try {
            if (Array.isArray(tag)) {
              tag = tag.join(",");
            }
            const res = await fetch(`${this.endpoint}revalidate?tags=${tag}`, {
              method: "POST",
              headers: this.headers,
              signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (res.status !== 200) {
              throw new Error(`Failed to revalidate tag: ${res.statusText}`);
            }
          } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === "AbortError") {
              const timeoutError = new Error(
                `Cache request timed out after ${this.timeout}ms`
              );
              timeoutError.stack = error.stack;
              this.onError?.(timeoutError);
            } else {
              this.onError?.(error);
            }
          }
        };
        this.endpoint = endpoint;
        this.headers = headers;
        this.onError = onError;
        this.timeout = timeout;
      }
    };
  }
});

// functions/node_modules/@vercel/functions/cache/key-hash.js
var require_key_hash = __commonJS({
  "functions/node_modules/@vercel/functions/cache/key-hash.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var key_hash_exports = {};
    __export2(key_hash_exports, {
      sha256Hex: () => sha256Hex
    });
    module2.exports = __toCommonJS2(key_hash_exports);
    var nodeCrypto = globalThis.process?.getBuiltinModule?.("node:crypto");
    var encoder = new TextEncoder();
    function toHex(bytes) {
      let hex = "";
      for (let i = 0; i < bytes.length; i++) {
        hex += bytes[i].toString(16).padStart(2, "0");
      }
      return hex;
    }
    function sha256Hex(key) {
      if (nodeCrypto) {
        return nodeCrypto.hash("sha256", key);
      }
      return crypto.subtle.digest("SHA-256", encoder.encode(key)).then((digest) => toHex(new Uint8Array(digest)));
    }
  }
});

// functions/node_modules/@vercel/functions/cache/index.js
var require_cache = __commonJS({
  "functions/node_modules/@vercel/functions/cache/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var cache_exports = {};
    __export2(cache_exports, {
      HEADERS_VERCEL_CACHE_ITEM_NAME: () => HEADERS_VERCEL_CACHE_ITEM_NAME,
      HEADERS_VERCEL_CACHE_STATE: () => HEADERS_VERCEL_CACHE_STATE,
      HEADERS_VERCEL_CACHE_TAGS: () => HEADERS_VERCEL_CACHE_TAGS,
      HEADERS_VERCEL_REVALIDATE: () => HEADERS_VERCEL_REVALIDATE,
      PkgCacheState: () => PkgCacheState,
      getCache: () => getCache3
    });
    module2.exports = __toCommonJS2(cache_exports);
    var import_get_context = require_get_context();
    var import_in_memory_cache = require_in_memory_cache();
    var import_build_client = require_build_client();
    var import_key_hash = require_key_hash();
    var defaultKeyHashFunction = import_key_hash.sha256Hex;
    var defaultNamespaceSeparator = "$";
    var inMemoryCacheInstance = null;
    var buildCacheInstance = null;
    var getCache3 = (cacheOptions) => {
      const resolveCache = () => {
        let cache;
        if ((0, import_get_context.getContext)().cache) {
          cache = (0, import_get_context.getContext)().cache;
        } else {
          cache = getCacheImplementation(
            process.env.SUSPENSE_CACHE_DEBUG === "true"
          );
        }
        return cache;
      };
      return wrapWithKeyTransformation(
        resolveCache,
        createKeyTransformer(cacheOptions)
      );
    };
    function createKeyTransformer(cacheOptions) {
      const hashFunction = cacheOptions?.keyHashFunction || defaultKeyHashFunction;
      return async (key) => {
        const hashed = await hashFunction(key);
        if (!cacheOptions?.namespace)
          return hashed;
        const separator = cacheOptions.namespaceSeparator || defaultNamespaceSeparator;
        return `${cacheOptions.namespace}${separator}${hashed}`;
      };
    }
    function wrapWithKeyTransformation(resolveCache, makeKey) {
      return {
        get: async (key) => {
          const cache = resolveCache();
          return cache.get(await makeKey(key));
        },
        set: async (key, value, options) => {
          const cache = resolveCache();
          return cache.set(await makeKey(key), value, {
            ...options,
            name: options?.name ?? key
          });
        },
        delete: async (key) => {
          const cache = resolveCache();
          return cache.delete(await makeKey(key));
        },
        expireTag: (tag) => {
          return resolveCache().expireTag(tag);
        }
      };
    }
    var warnedCacheUnavailable = false;
    function getCacheImplementation(debug) {
      if (!inMemoryCacheInstance) {
        inMemoryCacheInstance = new import_in_memory_cache.InMemoryCache();
      }
      if (process.env.RUNTIME_CACHE_DISABLE_BUILD_CACHE === "true") {
        debug && console.log("Using InMemoryCache as build cache is disabled");
        return inMemoryCacheInstance;
      }
      const { RUNTIME_CACHE_ENDPOINT, RUNTIME_CACHE_HEADERS } = process.env;
      if (debug) {
        console.log("Runtime cache environment variables:", {
          RUNTIME_CACHE_ENDPOINT,
          RUNTIME_CACHE_HEADERS
        });
      }
      if (!RUNTIME_CACHE_ENDPOINT || !RUNTIME_CACHE_HEADERS) {
        if (!warnedCacheUnavailable) {
          console.warn(
            "Runtime Cache unavailable in this environment. Falling back to in-memory cache."
          );
          warnedCacheUnavailable = true;
        }
        return inMemoryCacheInstance;
      }
      if (!buildCacheInstance) {
        let parsedHeaders = {};
        try {
          parsedHeaders = JSON.parse(RUNTIME_CACHE_HEADERS);
        } catch (e) {
          console.error("Failed to parse RUNTIME_CACHE_HEADERS:", e);
          return inMemoryCacheInstance;
        }
        let timeout = 500;
        if (process.env.RUNTIME_CACHE_TIMEOUT) {
          const parsed = parseInt(process.env.RUNTIME_CACHE_TIMEOUT, 10);
          if (!isNaN(parsed) && parsed > 0) {
            timeout = parsed;
          } else {
            console.warn(
              `Invalid RUNTIME_CACHE_TIMEOUT value: "${process.env.RUNTIME_CACHE_TIMEOUT}". Using default: ${timeout}ms`
            );
          }
        }
        buildCacheInstance = new import_build_client.BuildCache({
          endpoint: RUNTIME_CACHE_ENDPOINT,
          headers: parsedHeaders,
          onError: (error) => console.error(error),
          timeout
        });
      }
      return buildCacheInstance;
    }
    var PkgCacheState = /* @__PURE__ */ ((PkgCacheState2) => {
      PkgCacheState2["Fresh"] = "fresh";
      PkgCacheState2["Stale"] = "stale";
      PkgCacheState2["Expired"] = "expired";
      PkgCacheState2["NotFound"] = "notFound";
      PkgCacheState2["Error"] = "error";
      return PkgCacheState2;
    })(PkgCacheState || {});
    var HEADERS_VERCEL_CACHE_STATE = "x-vercel-cache-state";
    var HEADERS_VERCEL_REVALIDATE = "x-vercel-revalidate";
    var HEADERS_VERCEL_CACHE_TAGS = "x-vercel-cache-tags";
    var HEADERS_VERCEL_CACHE_ITEM_NAME = "x-vercel-cache-item-name";
  }
});

// functions/node_modules/@vercel/functions/db-connections/index.js
var require_db_connections = __commonJS({
  "functions/node_modules/@vercel/functions/db-connections/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var db_connections_exports = {};
    __export2(db_connections_exports, {
      attachDatabasePool: () => attachDatabasePool2,
      experimental_attachDatabasePool: () => experimental_attachDatabasePool2
    });
    module2.exports = __toCommonJS2(db_connections_exports);
    var import_get_context = require_get_context();
    var import_deadline = require_deadline();
    var DEBUG = !!process.env.DEBUG;
    function isPostgresJsSql(dbPool) {
      if (typeof dbPool !== "function")
        return false;
      const { options } = dbPool;
      return typeof options === "object" && options !== null && "idle_timeout" in options;
    }
    function getIdleTimeout(dbPool) {
      if (isPostgresJsSql(dbPool)) {
        return (dbPool.options.idle_timeout || 0) * 1e3;
      }
      if ("options" in dbPool && dbPool.options) {
        if ("idleTimeoutMillis" in dbPool.options) {
          return typeof dbPool.options.idleTimeoutMillis === "number" ? dbPool.options.idleTimeoutMillis : 1e4;
        }
        if ("maxIdleTimeMS" in dbPool.options) {
          return typeof dbPool.options.maxIdleTimeMS === "number" ? dbPool.options.maxIdleTimeMS : 0;
        }
        if ("status" in dbPool) {
          return 5e3;
        }
        if ("connect" in dbPool && "execute" in dbPool) {
          return 3e4;
        }
      }
      if ("config" in dbPool && dbPool.config) {
        if ("connectionConfig" in dbPool.config && dbPool.config.connectionConfig) {
          return dbPool.config.connectionConfig.idleTimeout || 6e4;
        }
        if ("idleTimeout" in dbPool.config) {
          return typeof dbPool.config.idleTimeout === "number" ? dbPool.config.idleTimeout : 6e4;
        }
      }
      if ("poolTimeout" in dbPool) {
        return typeof dbPool.poolTimeout === "number" ? dbPool.poolTimeout : 6e4;
      }
      if ("idleTimeout" in dbPool) {
        return typeof dbPool.idleTimeout === "number" ? dbPool.idleTimeout : 0;
      }
      return 1e4;
    }
    var fallbackDuration = 15 * 60 * 1e3;
    function captureRequest() {
      const context = (0, import_get_context.getContext)();
      return {
        waitUntil: context.waitUntil?.bind(context),
        deadline: (0, import_deadline.getDeadline)()?.getTime()
      };
    }
    var idleTimeouts = /* @__PURE__ */ new WeakMap();
    var attachedPgPools = /* @__PURE__ */ new WeakSet();
    function trackPgRequests(pgPool) {
      if (typeof pgPool.connect !== "function")
        return;
      const requests = /* @__PURE__ */ new WeakMap();
      const connect = pgPool.connect.bind(pgPool);
      function connectWithContext(callback) {
        const request = captureRequest();
        if (callback) {
          return connect(function(...args) {
            const [error, client] = args;
            if (!error && client)
              requests.set(client, request);
            callback.apply(this, args);
          });
        }
        return connect().then((client) => {
          requests.set(client, request);
          return client;
        });
      }
      pgPool.connect = connectWithContext;
      return requests;
    }
    function isVercelFunction() {
      return !!process.env.VERCEL_URL && !!process.env.VERCEL_REGION;
    }
    function waitUntilIdleTimeout(dbPool, request = captureRequest()) {
      if (!isVercelFunction()) {
        return;
      }
      if (!request?.waitUntil) {
        console.warn("Pool release event triggered outside of request scope.");
        return;
      }
      let { waitUntil: waitUntil2 } = request;
      let deadline = request.deadline ?? Date.now() + fallbackDuration;
      const previous = idleTimeouts.get(dbPool);
      if (previous) {
        if (previous.deadline > deadline) {
          waitUntil2 = previous.waitUntil;
          deadline = previous.deadline;
        }
        clearTimeout(previous.timeout);
        previous.resolve();
      }
      const idleMargin = "options" in dbPool && dbPool.options && "maxIdleTimeMS" in dbPool.options ? 200 : 100;
      const waitTime = Math.min(
        getIdleTimeout(dbPool) + idleMargin,
        Math.max(100, deadline - Date.now() - 1e3)
      );
      const promise = new Promise((resolve) => {
        const timeout = setTimeout(() => {
          if (idleTimeouts.get(dbPool)?.timeout === timeout) {
            idleTimeouts.delete(dbPool);
          }
          resolve();
          if (DEBUG) {
            console.log(
              "Database pool idle timeout reached. Releasing connections."
            );
          }
        }, waitTime);
        idleTimeouts.set(dbPool, { timeout, resolve, waitUntil: waitUntil2, deadline });
      });
      waitUntil2(promise);
    }
    var attachedPostgresJsPools = /* @__PURE__ */ new Set();
    var postgresJsQueryRequests = /* @__PURE__ */ new WeakMap();
    var postgresJsConnections = /* @__PURE__ */ new Map();
    var postgresJsSubscribed = false;
    var warnedAmbiguousPostgresJsPools = false;
    function getDiagnosticsChannel() {
      const dc = globalThis.process?.getBuiltinModule?.("node:diagnostics_channel");
      return typeof dc?.tracingChannel === "function" ? dc : void 0;
    }
    function matchPostgresJsPools(trace) {
      const matches = [];
      for (const ref of attachedPostgresJsPools) {
        const sql = ref.deref();
        if (!sql) {
          attachedPostgresJsPools.delete(ref);
          continue;
        }
        if (sql.stats?.connections === 0)
          continue;
        const { database, user, host, port } = sql.options;
        if (database !== trace.database)
          continue;
        if (trace.user != null && typeof user === "string" && user !== trace.user) {
          continue;
        }
        if (trace.host != null && Array.isArray(host) && !host.some(
          (h, i) => h === trace.host && (trace.port == null || !Array.isArray(port) || (port[i] || port[0]) === trace.port)
        )) {
          continue;
        }
        matches.push(sql);
      }
      return matches;
    }
    function holdPostgresJsConnection(info) {
      for (const pool of info.pools) {
        waitUntilIdleTimeout(pool, info.request);
      }
    }
    function subscribePostgresJs(dc) {
      if (postgresJsSubscribed)
        return;
      postgresJsSubscribed = true;
      dc.tracingChannel("postgres:query").subscribe({
        // `start` runs in the request issuing the query, before the query has a
        // connection. Capture the request against the trace object. This runs
        // before any I/O, including in prerenders, so it must not read the clock.
        start(trace) {
          postgresJsQueryRequests.set(trace, captureRequest());
        },
        // `asyncEnd` runs in the socket's async context, which can belong to an
        // earlier request, but the trace now carries the connection ID. Move the
        // captured request onto that connection.
        asyncEnd(trace) {
          const request = postgresJsQueryRequests.get(trace);
          postgresJsQueryRequests.delete(trace);
          const { connection } = trace;
          if (connection == null || !request)
            return;
          let info = postgresJsConnections.get(connection);
          if (info) {
            info.request = request;
          } else {
            const pools = matchPostgresJsPools(trace);
            if (pools.length === 0)
              return;
            if (pools.length > 1 && !warnedAmbiguousPostgresJsPools) {
              warnedAmbiguousPostgresJsPools = true;
              console.warn(
                "Multiple attached postgres.js pools share the same database, user, host, and port. The function may stay alive longer than necessary."
              );
            }
            info = { pools, database: trace.database, request };
            postgresJsConnections.set(connection, info);
          }
          if (request.waitUntil)
            holdPostgresJsConnection(info);
        }
      });
      dc.subscribe("postgres:pool", (message) => {
        const { event, connection, database } = message ?? {};
        if (connection == null)
          return;
        if (event === "close") {
          postgresJsConnections.delete(connection);
          return;
        }
        if (event !== "idle")
          return;
        const info = postgresJsConnections.get(connection);
        if (!info || info.database !== database)
          return;
        if (DEBUG) {
          console.log("postgres.js connection idle");
        }
        holdPostgresJsConnection(info);
      });
    }
    function attachPostgresJsPool(sql) {
      for (const ref of attachedPostgresJsPools) {
        if (ref.deref() === sql)
          return;
      }
      if (sql.stats === void 0) {
        throw new Error(
          "Unsupported postgres.js version. attachDatabasePool requires postgres.js v4 or later."
        );
      }
      if (!sql.options.idle_timeout) {
        console.warn(
          "postgres.js pool has no idle_timeout set, so idle connections are never closed. Set idle_timeout to use attachDatabasePool."
        );
        return;
      }
      if (!isVercelFunction())
        return;
      const dc = getDiagnosticsChannel();
      if (!dc) {
        console.warn(
          "attachDatabasePool could not load node:diagnostics_channel, which postgres.js support requires."
        );
        return;
      }
      attachedPostgresJsPools.add(new WeakRef(sql));
      subscribePostgresJs(dc);
    }
    function attachDatabasePool2(dbPool) {
      if (isPostgresJsSql(dbPool)) {
        attachPostgresJsPool(dbPool);
        return;
      }
      if ("on" in dbPool && dbPool.on && "options" in dbPool && "idleTimeoutMillis" in dbPool.options) {
        const pgPool = dbPool;
        if (attachedPgPools.has(pgPool))
          return;
        const requests = trackPgRequests(pgPool);
        pgPool.on("release", (_error, client) => {
          if (DEBUG) {
            console.log("Client released from pool");
          }
          const request = requests ? (client && requests.get(client)) ?? null : captureRequest();
          if (client)
            requests?.delete(client);
          waitUntilIdleTimeout(dbPool, request);
        });
        attachedPgPools.add(pgPool);
        return;
      } else if ("on" in dbPool && dbPool.on && "config" in dbPool && dbPool.config && "connectionConfig" in dbPool.config) {
        const mysqlPool = dbPool;
        mysqlPool.on("release", () => {
          if (DEBUG) {
            console.log("MySQL client released from pool");
          }
          waitUntilIdleTimeout(dbPool);
        });
        return;
      } else if ("on" in dbPool && dbPool.on && "config" in dbPool && dbPool.config && "idleTimeout" in dbPool.config) {
        const mysql2Pool = dbPool;
        mysql2Pool.on("release", () => {
          if (DEBUG) {
            console.log("MySQL2/MariaDB client released from pool");
          }
          waitUntilIdleTimeout(dbPool);
        });
        return;
      }
      if ("on" in dbPool && dbPool.on && "options" in dbPool && dbPool.options && "maxIdleTimeMS" in dbPool.options) {
        const mongoPool = dbPool;
        mongoPool.on("connectionCheckedIn", () => {
          if (DEBUG) {
            console.log("MongoDB connection checked in");
          }
          waitUntilIdleTimeout(dbPool);
        });
        return;
      }
      if ("on" in dbPool && dbPool.on && "options" in dbPool && dbPool.options && "socket" in dbPool.options) {
        const redisPool = dbPool;
        redisPool.on("end", () => {
          if (DEBUG) {
            console.log("Redis connection ended");
          }
          waitUntilIdleTimeout(dbPool);
        });
        return;
      }
      throw new Error("Unsupported database pool type");
    }
    var experimental_attachDatabasePool2 = attachDatabasePool2;
  }
});

// functions/node_modules/@vercel/functions/purge/index.js
var require_purge = __commonJS({
  "functions/node_modules/@vercel/functions/purge/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var purge_exports = {};
    __export2(purge_exports, {
      dangerouslyDeleteBySrcImage: () => dangerouslyDeleteBySrcImage2,
      dangerouslyDeleteByTag: () => dangerouslyDeleteByTag2,
      invalidateBySrcImage: () => invalidateBySrcImage2,
      invalidateByTag: () => invalidateByTag2
    });
    module2.exports = __toCommonJS2(purge_exports);
    var import_get_context = require_get_context();
    var invalidateByTag2 = (tag) => {
      const api = (0, import_get_context.getContext)().purge;
      if (api) {
        return api.invalidateByTag(tag);
      }
      return Promise.resolve();
    };
    var dangerouslyDeleteByTag2 = (tag, options) => {
      const api = (0, import_get_context.getContext)().purge;
      if (api) {
        return api.dangerouslyDeleteByTag(tag, options);
      }
      return Promise.resolve();
    };
    var invalidateBySrcImage2 = (src) => {
      const api = (0, import_get_context.getContext)().purge;
      return api ? api.invalidateBySrcImage(src) : Promise.resolve();
    };
    var dangerouslyDeleteBySrcImage2 = (src, options) => {
      const api = (0, import_get_context.getContext)().purge;
      return api ? api.dangerouslyDeleteBySrcImage(src, options) : Promise.resolve();
    };
  }
});

// functions/node_modules/@vercel/functions/addcachetag/index.js
var require_addcachetag = __commonJS({
  "functions/node_modules/@vercel/functions/addcachetag/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var addcachetag_exports = {};
    __export2(addcachetag_exports, {
      addCacheTag: () => addCacheTag2
    });
    module2.exports = __toCommonJS2(addcachetag_exports);
    var import_get_context = require_get_context();
    var addCacheTag2 = (tag) => {
      const addCacheTag22 = (0, import_get_context.getContext)().addCacheTag;
      if (addCacheTag22) {
        return addCacheTag22(tag);
      }
      return Promise.resolve();
    };
  }
});

// functions/node_modules/@vercel/functions/websocket/index.js
var require_websocket = __commonJS({
  "functions/node_modules/@vercel/functions/websocket/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var websocket_exports = {};
    __export2(websocket_exports, {
      experimental_upgradeWebSocket: () => experimental_upgradeWebSocket2,
      upgradeWebSocket: () => upgradeWebSocket2
    });
    module2.exports = __toCommonJS2(websocket_exports);
    var import_get_context = require_get_context();
    var DEFAULT_MAX_PAYLOAD = 256 * 1024;
    async function loadWebSocketServer() {
      try {
        const ws = await import("ws");
        return ws.WebSocketServer;
      } catch {
        throw new Error(
          'The "ws" package is required for upgradeWebSocket(). Install it with: npm install ws'
        );
      }
    }
    async function upgradeWebSocket2(handler, options = {}) {
      const ctx = (0, import_get_context.getContext)();
      if (typeof ctx.upgradeWebSocket !== "function") {
        throw new Error(
          "upgradeWebSocket is not available in the current runtime environment. This feature requires a Vercel runtime that supports WebSocket upgrades."
        );
      }
      const WebSocketServer = await loadWebSocketServer();
      const { req, socket, head } = ctx.upgradeWebSocket();
      const wss = new WebSocketServer({
        noServer: true,
        maxPayload: options.maxPayload ?? DEFAULT_MAX_PAYLOAD
      });
      const ws = await new Promise((resolve, reject) => {
        const cleanup = () => {
          socket.removeListener("error", onError);
          socket.removeListener("close", onClose);
        };
        const rejectUpgrade = (err) => {
          cleanup();
          if (err instanceof Error) {
            reject(err);
            return;
          }
          const error = new Error("WebSocket upgrade failed");
          error.cause = err;
          reject(error);
        };
        const resolveUpgrade = (ws2) => {
          cleanup();
          resolve(ws2);
        };
        const onError = (err) => rejectUpgrade(err);
        const onClose = () => rejectUpgrade(
          new Error("socket closed before the WebSocket upgrade completed")
        );
        socket.once("error", onError);
        socket.once("close", onClose);
        try {
          wss.handleUpgrade(req, socket, head, resolveUpgrade);
        } catch (err) {
          rejectUpgrade(err);
        }
      });
      try {
        await handler(ws);
      } catch (err) {
        ws.close(1011, "WebSocket handler failed");
        throw err;
      }
      return new Response(null, { status: 204 });
    }
    var experimental_upgradeWebSocket2 = upgradeWebSocket2;
  }
});

// functions/node_modules/@vercel/oidc/dist/until-aborted.js
var require_until_aborted = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/until-aborted.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var until_aborted_exports = {};
    __export2(until_aborted_exports, {
      untilAborted: () => untilAborted
    });
    module2.exports = __toCommonJS2(until_aborted_exports);
    function untilAborted(promise, signal) {
      return new Promise((resolve, reject) => {
        const onAbort = () => reject(signal.reason);
        if (signal.aborted) {
          onAbort();
          return;
        }
        signal.addEventListener("abort", onAbort, { once: true });
        promise.then(
          (value) => {
            signal.removeEventListener("abort", onAbort);
            resolve(value);
          },
          (error) => {
            signal.removeEventListener("abort", onAbort);
            reject(error);
          }
        );
      });
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/version.js
var require_version = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/version.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var version_exports = {};
    __export2(version_exports, {
      version: () => version
    });
    module2.exports = __toCommonJS2(version_exports);
    var version = "6.0.8";
  }
});

// functions/node_modules/@vercel/oidc/dist/exchange-vercel-oidc-token.js
var require_exchange_vercel_oidc_token = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/exchange-vercel-oidc-token.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var exchange_vercel_oidc_token_exports = {};
    __export2(exchange_vercel_oidc_token_exports, {
      exchangePlatformVercelOidcToken: () => exchangePlatformVercelOidcToken,
      exchangeVercelOidcToken: () => exchangeVercelOidcToken2
    });
    module2.exports = __toCommonJS2(exchange_vercel_oidc_token_exports);
    var import_until_aborted = require_until_aborted();
    var import_version = require_version();
    var TokenCache = class {
      constructor(maxEntries) {
        this.maxEntries = maxEntries;
        this.entries = /* @__PURE__ */ new Map();
      }
      /**
       * Returns the entry for the key when present and unexpired, refreshing its
       * recency for LRU eviction. Expired entries are removed on access.
       */
      get(key) {
        const entry = this.entries.get(key);
        if (entry === void 0) {
          return void 0;
        }
        if (entry.expiresAt <= Date.now()) {
          this.entries.delete(key);
          return void 0;
        }
        this.entries.delete(key);
        this.entries.set(key, entry);
        return entry;
      }
      /**
       * Stores an entry under the key and evicts the least-recently-used entries
       * once the cache exceeds its size limit.
       */
      set(key, entry) {
        this.entries.delete(key);
        this.entries.set(key, entry);
        while (this.entries.size > this.maxEntries) {
          const oldest = this.entries.keys().next().value;
          if (oldest === void 0) {
            break;
          }
          this.entries.delete(oldest);
        }
      }
    };
    var MAX_CACHE_ENTRIES = 1e3;
    var tokenCache = new TokenCache(MAX_CACHE_ENTRIES);
    async function getCacheKey(source, options) {
      const input = JSON.stringify([source, options.audience, options.jti]);
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(input)
      );
      return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
    }
    var REFRESH_MARGIN_MS = 60 * 60 * 1e3;
    var REFRESH_JITTER_MS = 5 * 60 * 1e3;
    var MIN_REMAINING_MS = 5 * 60 * 1e3;
    var RATE_LIMIT_RETRIES = 3;
    var RETRY_DELAY_MS = 3500;
    var RETRY_JITTER_MS = 1500;
    var REFRESH_RETRY_DELAY_MS = 5e3;
    var MAX_REFRESH_RETRY_DELAY_MS = 3e4;
    var inFlight = /* @__PURE__ */ new Map();
    async function exchangeVercelOidcToken2(options) {
      return exchange(options, void 0, 0);
    }
    async function exchangePlatformVercelOidcToken(options) {
      return exchange(
        options,
        readPlatformToken(options.token),
        Math.max(MIN_REMAINING_MS, options.expirationBufferMs ?? 0)
      );
    }
    function readPlatformToken(token) {
      try {
        const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        const { iat, nbf, exp, ...claims } = JSON.parse(atob(payload));
        if (typeof exp === "number") {
          return { claims: JSON.stringify(claims), expiresAt: exp * 1e3 };
        }
      } catch (_error) {
      }
      return void 0;
    }
    async function exchange(options, platform, minRemainingMs) {
      if (options.signal?.aborted) {
        throw options.signal.reason;
      }
      const cacheKey = await getCacheKey(
        platform === void 0 ? `token:${options.token}` : `claims:${platform.claims}`,
        options
      );
      const cached = options.skipCache ? void 0 : tokenCache.get(cacheKey);
      if (cached !== void 0) {
        if (platform === void 0 || cached.expiresAt >= platform.expiresAt) {
          return cached.token;
        }
        const now = Date.now();
        if (cached.expiresAt - now >= minRemainingMs) {
          if (now >= cached.refreshAt) {
            exchangeShared(cacheKey, options);
          }
          return cached.token;
        }
      }
      const request = exchangeShared(cacheKey, options);
      return options.signal ? (0, import_until_aborted.untilAborted)(request, options.signal) : request;
    }
    function exchangeShared(cacheKey, options) {
      let request = inFlight.get(cacheKey);
      if (request === void 0) {
        request = requestExchange(options).then(
          ({ token, expiry }) => {
            const expiresAt = (expiry ?? 0) * 1e3;
            if (expiresAt > Date.now()) {
              const refreshAt = expiresAt - REFRESH_MARGIN_MS - Math.random() * REFRESH_JITTER_MS;
              tokenCache.set(cacheKey, {
                token,
                expiresAt,
                refreshAt,
                failures: 0
              });
            }
            return token;
          },
          (error) => {
            const cached = tokenCache.get(cacheKey);
            if (cached !== void 0) {
              cached.failures += 1;
              cached.refreshAt = Date.now() + getRefreshRetryDelayMs(cached.failures);
            }
            throw error;
          }
        ).finally(() => {
          inFlight.delete(cacheKey);
        });
        request.catch(() => {
        });
        inFlight.set(cacheKey, request);
      }
      return request;
    }
    function getRefreshRetryDelayMs(failures) {
      return Math.min(
        REFRESH_RETRY_DELAY_MS * 2 ** (failures - 1),
        MAX_REFRESH_RETRY_DELAY_MS
      ) * (0.5 + Math.random());
    }
    async function requestExchange(options) {
      for (let attempt = 0; ; attempt++) {
        const response = await fetch("https://oidc.vercel.com/~token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "User-Agent": `@vercel/oidc@${import_version.version}`
          },
          body: JSON.stringify({
            token: options.token,
            aud: options.audience,
            ...options.jti ? { jti: options.jti } : void 0
          })
        });
        if (response.status === 429 && attempt < RATE_LIMIT_RETRIES) {
          await response.body?.cancel().catch(() => {
          });
          const delay = RETRY_DELAY_MS + Math.random() * RETRY_JITTER_MS;
          await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        }
        if (!response.ok) {
          throw new Error(
            `Failed to exchange token: ${await readErrorMessage(response)}`
          );
        }
        let data;
        try {
          data = await response.json();
        } catch (_error) {
          throw new Error("Failed to exchange token: response was not valid JSON");
        }
        if (!data || typeof data !== "object" || !("token" in data) || typeof data.token !== "string") {
          throw new Error(
            "Failed to exchange token: response did not contain a token"
          );
        }
        const expiry = "expiry" in data && typeof data.expiry === "number" ? data.expiry : void 0;
        return { token: data.token, expiry };
      }
    }
    async function readErrorMessage(response) {
      try {
        const data = await response.json();
        if (data && typeof data === "object" && "error" in data && typeof data.error === "string") {
          return data.error;
        }
      } catch (_error) {
      }
      return response.statusText || `HTTP ${response.status}`;
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/get-context.js
var require_get_context2 = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/get-context.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var get_context_exports = {};
    __export2(get_context_exports, {
      SYMBOL_FOR_REQ_CONTEXT: () => SYMBOL_FOR_REQ_CONTEXT,
      getContext: () => getContext2
    });
    module2.exports = __toCommonJS2(get_context_exports);
    var SYMBOL_FOR_REQ_CONTEXT = /* @__PURE__ */ Symbol.for("@vercel/request-context");
    function getContext2() {
      const fromSymbol = globalThis;
      return fromSymbol[SYMBOL_FOR_REQ_CONTEXT]?.get?.() ?? {};
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/get-vercel-oidc-token-sync.js
var require_get_vercel_oidc_token_sync = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/get-vercel-oidc-token-sync.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var get_vercel_oidc_token_sync_exports = {};
    __export2(get_vercel_oidc_token_sync_exports, {
      getVercelOidcTokenSync: () => getVercelOidcTokenSync2
    });
    module2.exports = __toCommonJS2(get_vercel_oidc_token_sync_exports);
    var import_get_context = require_get_context2();
    function getVercelOidcTokenSync2() {
      const token = (0, import_get_context.getContext)().headers?.["x-vercel-oidc-token"] ?? process.env.VERCEL_OIDC_TOKEN;
      if (!token) {
        throw new Error(
          `The 'x-vercel-oidc-token' header is missing from the request.`
        );
      }
      return token;
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/token-error.js
var require_token_error = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/token-error.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var token_error_exports = {};
    __export2(token_error_exports, {
      VercelOidcTokenError: () => VercelOidcTokenError
    });
    module2.exports = __toCommonJS2(token_error_exports);
    var VercelOidcTokenError = class extends Error {
      constructor(message, cause) {
        super(message);
        this.name = "VercelOidcTokenError";
        this.cause = cause;
      }
      toString() {
        if (this.cause) {
          return `${this.name}: ${this.message}: ${this.cause}`;
        }
        return `${this.name}: ${this.message}`;
      }
    };
  }
});

// functions/node_modules/@vercel/cli-exec/dist/errors.js
var require_errors = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/errors.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var errors_exports = {};
    __export2(errors_exports, {
      VercelCliError: () => VercelCliError2,
      assertValidCwd: () => assertValidCwd,
      getCliNotFoundMessage: () => getCliNotFoundMessage,
      toVercelCliError: () => toVercelCliError
    });
    module2.exports = __toCommonJS2(errors_exports);
    var import_promises = require("node:fs/promises");
    var VercelCliError2 = class extends Error {
      constructor(options) {
        super(options.message);
        this.name = "VercelCliError";
        this.code = options.code;
        this.invocation = options.invocation;
        this.stdout = options.stdout;
        this.stderr = options.stderr;
        this.exitCode = options.exitCode;
        if (options.cause !== void 0) {
          this.cause = options.cause;
        }
      }
    };
    function getCliNotFoundMessage(diagnostics) {
      const details = [];
      const { localBinSearch } = diagnostics;
      if (localBinSearch.stopReason === "project-root-marker") {
        details.push(
          `Local bin lookup stopped at ${JSON.stringify(localBinSearch.stoppedAt)} (${JSON.stringify(localBinSearch.markerPath)}).`
        );
      } else if (localBinSearch.stopReason === "filesystem-root") {
        details.push(
          `No project root marker was found from ${JSON.stringify(localBinSearch.searchRoot)}; local bin lookup reached the filesystem root.`
        );
      }
      for (const skippedNodeModules of localBinSearch.skippedNodeModules) {
        details.push(
          `Skipped ${JSON.stringify(skippedNodeModules.directory)}: ${skippedNodeModules.reason}.`
        );
      }
      for (const skippedLocalBin of diagnostics.skippedLocalBins) {
        details.push(
          `Skipped ${JSON.stringify(skippedLocalBin.candidate)}: ${skippedLocalBin.reason}.`
        );
      }
      if (details.length === 0) {
        return "Unable to find a usable Vercel CLI installation.";
      }
      return ["Unable to find a usable Vercel CLI installation.", ...details].join(
        "\n"
      );
    }
    async function assertValidCwd(cwd) {
      try {
        if (!(await (0, import_promises.stat)(cwd)).isDirectory()) {
          throw new Error("not a directory");
        }
      } catch {
        throw new VercelCliError2({
          code: "VERCEL_CLI_INVALID_CWD",
          message: `Working directory ${JSON.stringify(cwd)} does not exist or is not a directory.`
        });
      }
    }
    function toVercelCliError(invocation, error) {
      if (typeof error === "object" && error !== null) {
        const execaError = error;
        if (execaError.code === "ENOENT") {
          return new VercelCliError2({
            code: "VERCEL_CLI_NOT_FOUND",
            message: `Unable to find Vercel CLI command ${JSON.stringify(invocation.command)}.`,
            invocation,
            cause: error
          });
        }
        if (execaError.code === "EACCES" || execaError.code === "EPERM") {
          return new VercelCliError2({
            code: "VERCEL_CLI_PERMISSION_DENIED",
            message: `Permission denied while executing Vercel CLI command ${JSON.stringify(invocation.command)}.`,
            invocation,
            cause: error
          });
        }
        if (execaError.timedOut) {
          return new VercelCliError2({
            code: "VERCEL_CLI_TIMED_OUT",
            message: `Timed out while executing Vercel CLI command ${JSON.stringify(invocation.command)}.`,
            invocation,
            stdout: execaError.stdout,
            stderr: execaError.stderr,
            cause: error
          });
        }
        if (execaError.isCanceled) {
          return new VercelCliError2({
            code: "VERCEL_CLI_CANCELED",
            message: `Canceled while executing Vercel CLI command ${JSON.stringify(invocation.command)}.`,
            invocation,
            stdout: execaError.stdout,
            stderr: execaError.stderr,
            cause: error
          });
        }
        if (execaError.signal) {
          return new VercelCliError2({
            code: "VERCEL_CLI_SIGNALED",
            message: `Vercel CLI command ${JSON.stringify(invocation.command)} exited due to signal ${execaError.signal}.`,
            invocation,
            stdout: execaError.stdout,
            stderr: execaError.stderr,
            cause: error
          });
        }
        if (typeof execaError.exitCode === "number") {
          return new VercelCliError2({
            code: "VERCEL_CLI_ERRORED",
            message: execaError.shortMessage ?? execaError.message ?? `Vercel CLI command ${JSON.stringify(invocation.command)} exited with code ${execaError.exitCode}.`,
            invocation,
            stdout: execaError.stdout,
            stderr: execaError.stderr,
            exitCode: execaError.exitCode,
            cause: error
          });
        }
      }
      return new VercelCliError2({
        code: "VERCEL_CLI_EXEC_FAILED",
        message: `Could not execute Vercel CLI command ${JSON.stringify(invocation.command)}.`,
        invocation,
        cause: error
      });
    }
  }
});

// functions/node_modules/isexe/windows.js
var require_windows = __commonJS({
  "functions/node_modules/isexe/windows.js"(exports2, module2) {
    module2.exports = isexe;
    isexe.sync = sync;
    var fs = require("fs");
    function checkPathExt(path, options) {
      var pathext = options.pathExt !== void 0 ? options.pathExt : process.env.PATHEXT;
      if (!pathext) {
        return true;
      }
      pathext = pathext.split(";");
      if (pathext.indexOf("") !== -1) {
        return true;
      }
      for (var i = 0; i < pathext.length; i++) {
        var p = pathext[i].toLowerCase();
        if (p && path.substr(-p.length).toLowerCase() === p) {
          return true;
        }
      }
      return false;
    }
    function checkStat(stat, path, options) {
      if (!stat.isSymbolicLink() && !stat.isFile()) {
        return false;
      }
      return checkPathExt(path, options);
    }
    function isexe(path, options, cb) {
      fs.stat(path, function(er, stat) {
        cb(er, er ? false : checkStat(stat, path, options));
      });
    }
    function sync(path, options) {
      return checkStat(fs.statSync(path), path, options);
    }
  }
});

// functions/node_modules/isexe/mode.js
var require_mode = __commonJS({
  "functions/node_modules/isexe/mode.js"(exports2, module2) {
    module2.exports = isexe;
    isexe.sync = sync;
    var fs = require("fs");
    function isexe(path, options, cb) {
      fs.stat(path, function(er, stat) {
        cb(er, er ? false : checkStat(stat, options));
      });
    }
    function sync(path, options) {
      return checkStat(fs.statSync(path), options);
    }
    function checkStat(stat, options) {
      return stat.isFile() && checkMode(stat, options);
    }
    function checkMode(stat, options) {
      var mod = stat.mode;
      var uid = stat.uid;
      var gid = stat.gid;
      var myUid = options.uid !== void 0 ? options.uid : process.getuid && process.getuid();
      var myGid = options.gid !== void 0 ? options.gid : process.getgid && process.getgid();
      var u = parseInt("100", 8);
      var g = parseInt("010", 8);
      var o = parseInt("001", 8);
      var ug = u | g;
      var ret = mod & o || mod & g && gid === myGid || mod & u && uid === myUid || mod & ug && myUid === 0;
      return ret;
    }
  }
});

// functions/node_modules/isexe/index.js
var require_isexe = __commonJS({
  "functions/node_modules/isexe/index.js"(exports2, module2) {
    var fs = require("fs");
    var core;
    if (process.platform === "win32" || global.TESTING_WINDOWS) {
      core = require_windows();
    } else {
      core = require_mode();
    }
    module2.exports = isexe;
    isexe.sync = sync;
    function isexe(path, options, cb) {
      if (typeof options === "function") {
        cb = options;
        options = {};
      }
      if (!cb) {
        if (typeof Promise !== "function") {
          throw new TypeError("callback not provided");
        }
        return new Promise(function(resolve, reject) {
          isexe(path, options || {}, function(er, is) {
            if (er) {
              reject(er);
            } else {
              resolve(is);
            }
          });
        });
      }
      core(path, options || {}, function(er, is) {
        if (er) {
          if (er.code === "EACCES" || options && options.ignoreErrors) {
            er = null;
            is = false;
          }
        }
        cb(er, is);
      });
    }
    function sync(path, options) {
      try {
        return core.sync(path, options || {});
      } catch (er) {
        if (options && options.ignoreErrors || er.code === "EACCES") {
          return false;
        } else {
          throw er;
        }
      }
    }
  }
});

// functions/node_modules/which/which.js
var require_which = __commonJS({
  "functions/node_modules/which/which.js"(exports2, module2) {
    var isWindows = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys";
    var path = require("path");
    var COLON = isWindows ? ";" : ":";
    var isexe = require_isexe();
    var getNotFoundError = (cmd) => Object.assign(new Error(`not found: ${cmd}`), { code: "ENOENT" });
    var getPathInfo = (cmd, opt) => {
      const colon = opt.colon || COLON;
      const pathEnv = cmd.match(/\//) || isWindows && cmd.match(/\\/) ? [""] : [
        // windows always checks the cwd first
        ...isWindows ? [process.cwd()] : [],
        ...(opt.path || process.env.PATH || /* istanbul ignore next: very unusual */
        "").split(colon)
      ];
      const pathExtExe = isWindows ? opt.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "";
      const pathExt = isWindows ? pathExtExe.split(colon) : [""];
      if (isWindows) {
        if (cmd.indexOf(".") !== -1 && pathExt[0] !== "")
          pathExt.unshift("");
      }
      return {
        pathEnv,
        pathExt,
        pathExtExe
      };
    };
    var which = (cmd, opt, cb) => {
      if (typeof opt === "function") {
        cb = opt;
        opt = {};
      }
      if (!opt)
        opt = {};
      const { pathEnv, pathExt, pathExtExe } = getPathInfo(cmd, opt);
      const found = [];
      const step = (i) => new Promise((resolve, reject) => {
        if (i === pathEnv.length)
          return opt.all && found.length ? resolve(found) : reject(getNotFoundError(cmd));
        const ppRaw = pathEnv[i];
        const pathPart = /^".*"$/.test(ppRaw) ? ppRaw.slice(1, -1) : ppRaw;
        const pCmd = path.join(pathPart, cmd);
        const p = !pathPart && /^\.[\\\/]/.test(cmd) ? cmd.slice(0, 2) + pCmd : pCmd;
        resolve(subStep(p, i, 0));
      });
      const subStep = (p, i, ii) => new Promise((resolve, reject) => {
        if (ii === pathExt.length)
          return resolve(step(i + 1));
        const ext = pathExt[ii];
        isexe(p + ext, { pathExt: pathExtExe }, (er, is) => {
          if (!er && is) {
            if (opt.all)
              found.push(p + ext);
            else
              return resolve(p + ext);
          }
          return resolve(subStep(p, i, ii + 1));
        });
      });
      return cb ? step(0).then((res) => cb(null, res), cb) : step(0);
    };
    var whichSync = (cmd, opt) => {
      opt = opt || {};
      const { pathEnv, pathExt, pathExtExe } = getPathInfo(cmd, opt);
      const found = [];
      for (let i = 0; i < pathEnv.length; i++) {
        const ppRaw = pathEnv[i];
        const pathPart = /^".*"$/.test(ppRaw) ? ppRaw.slice(1, -1) : ppRaw;
        const pCmd = path.join(pathPart, cmd);
        const p = !pathPart && /^\.[\\\/]/.test(cmd) ? cmd.slice(0, 2) + pCmd : pCmd;
        for (let j = 0; j < pathExt.length; j++) {
          const cur = p + pathExt[j];
          try {
            const is = isexe.sync(cur, { pathExt: pathExtExe });
            if (is) {
              if (opt.all)
                found.push(cur);
              else
                return cur;
            }
          } catch (ex) {
          }
        }
      }
      if (opt.all && found.length)
        return found;
      if (opt.nothrow)
        return null;
      throw getNotFoundError(cmd);
    };
    module2.exports = which;
    which.sync = whichSync;
  }
});

// functions/node_modules/path-key/index.js
var require_path_key = __commonJS({
  "functions/node_modules/path-key/index.js"(exports2, module2) {
    "use strict";
    var pathKey = (options = {}) => {
      const environment = options.env || process.env;
      const platform = options.platform || process.platform;
      if (platform !== "win32") {
        return "PATH";
      }
      return Object.keys(environment).reverse().find((key) => key.toUpperCase() === "PATH") || "Path";
    };
    module2.exports = pathKey;
    module2.exports.default = pathKey;
  }
});

// functions/node_modules/cross-spawn/lib/util/resolveCommand.js
var require_resolveCommand = __commonJS({
  "functions/node_modules/cross-spawn/lib/util/resolveCommand.js"(exports2, module2) {
    "use strict";
    var path = require("path");
    var which = require_which();
    var getPathKey = require_path_key();
    function getPathExt(env) {
      const key = Object.keys(env).find((name) => name.toUpperCase() === "PATHEXT");
      return key ? env[key] : void 0;
    }
    function resolveCommandAttempt(parsed, withoutPathExt) {
      const env = parsed.options.env || process.env;
      const cwd = process.cwd();
      const hasCustomCwd = parsed.options.cwd != null;
      const shouldSwitchCwd = hasCustomCwd && process.chdir !== void 0 && !process.chdir.disabled;
      if (shouldSwitchCwd) {
        try {
          process.chdir(parsed.options.cwd);
        } catch (err) {
        }
      }
      let resolved;
      try {
        resolved = which.sync(parsed.command, {
          path: env[getPathKey({ env })],
          pathExt: withoutPathExt ? path.delimiter : getPathExt(env)
        });
      } catch (e) {
      } finally {
        if (shouldSwitchCwd) {
          process.chdir(cwd);
        }
      }
      if (resolved) {
        resolved = path.resolve(hasCustomCwd ? parsed.options.cwd : "", resolved);
      }
      return resolved;
    }
    function resolveCommand(parsed) {
      return resolveCommandAttempt(parsed) || resolveCommandAttempt(parsed, true);
    }
    module2.exports = resolveCommand;
  }
});

// functions/node_modules/cross-spawn/lib/util/escape.js
var require_escape = __commonJS({
  "functions/node_modules/cross-spawn/lib/util/escape.js"(exports2, module2) {
    "use strict";
    var metaCharsRegExp = /([()\][!^"`<>&|;, *?])/g;
    var lineBreakRegExp = /[\r\n]/;
    function assertNoLineBreaks(arg) {
      if (lineBreakRegExp.test(arg)) {
        throw new TypeError("The command and its arguments cannot contain line breaks when executed through cmd.exe");
      }
    }
    function escapePercent(arg) {
      return arg.replace(/%/g, "%%cd:~,%");
    }
    function quoteArgument(arg, escapedQuote) {
      let quoted = '"';
      let backslashes = 0;
      for (const char of arg) {
        if (char === "\\") {
          backslashes += 1;
          continue;
        }
        if (char === '"') {
          quoted += "\\".repeat(backslashes * 2) + escapedQuote;
        } else {
          quoted += "\\".repeat(backslashes) + char;
        }
        backslashes = 0;
      }
      return `${quoted}${"\\".repeat(backslashes * 2)}"`;
    }
    function escapeCommand(arg) {
      assertNoLineBreaks(arg);
      return `"${escapePercent(arg)}"`;
    }
    function escapeArgument(arg) {
      arg = `${arg}`;
      assertNoLineBreaks(arg);
      arg = quoteArgument(arg, '\\"');
      arg = escapePercent(arg.replace(metaCharsRegExp, "^$1"));
      return arg;
    }
    function escapeBatchCommand(arg) {
      assertNoLineBreaks(arg);
      return `"${escapePercent(arg)}"`;
    }
    function escapeBatchArgument(arg) {
      arg = `${arg}`;
      assertNoLineBreaks(arg);
      return escapePercent(quoteArgument(arg, '""'));
    }
    module2.exports.command = escapeCommand;
    module2.exports.argument = escapeArgument;
    module2.exports.batchCommand = escapeBatchCommand;
    module2.exports.batchArgument = escapeBatchArgument;
  }
});

// functions/node_modules/shebang-regex/index.js
var require_shebang_regex = __commonJS({
  "functions/node_modules/shebang-regex/index.js"(exports2, module2) {
    "use strict";
    module2.exports = /^#!(.*)/;
  }
});

// functions/node_modules/shebang-command/index.js
var require_shebang_command = __commonJS({
  "functions/node_modules/shebang-command/index.js"(exports2, module2) {
    "use strict";
    var shebangRegex = require_shebang_regex();
    module2.exports = (string = "") => {
      const match = string.match(shebangRegex);
      if (!match) {
        return null;
      }
      const [path, argument] = match[0].replace(/#! ?/, "").split(" ");
      const binary = path.split("/").pop();
      if (binary === "env") {
        return argument;
      }
      return argument ? `${binary} ${argument}` : binary;
    };
  }
});

// functions/node_modules/cross-spawn/lib/util/readShebang.js
var require_readShebang = __commonJS({
  "functions/node_modules/cross-spawn/lib/util/readShebang.js"(exports2, module2) {
    "use strict";
    var fs = require("fs");
    var shebangCommand = require_shebang_command();
    function readShebang(command) {
      const size = 150;
      const buffer = Buffer.alloc(size);
      let fd;
      try {
        fd = fs.openSync(command, "r");
        fs.readSync(fd, buffer, 0, size, 0);
      } catch (e) {
      } finally {
        if (fd !== void 0) {
          try {
            fs.closeSync(fd);
          } catch (e) {
          }
        }
      }
      return shebangCommand(buffer.toString());
    }
    module2.exports = readShebang;
  }
});

// functions/node_modules/cross-spawn/lib/parse.js
var require_parse = __commonJS({
  "functions/node_modules/cross-spawn/lib/parse.js"(exports2, module2) {
    "use strict";
    var path = require("path");
    var resolveCommand = require_resolveCommand();
    var escape = require_escape();
    var readShebang = require_readShebang();
    var isWin = process.platform === "win32";
    var isExecutableRegExp = /\.(?:com|exe)$/i;
    var isBatchFileRegExp = /\.(?:bat|cmd)$/i;
    var trailingDotsAndSpacesRegExp = /[.\s]+$/;
    function detectShebang(parsed) {
      parsed.file = resolveCommand(parsed);
      const shebang = parsed.file && readShebang(parsed.file);
      if (shebang) {
        parsed.args.unshift(parsed.file);
        parsed.command = shebang;
        return resolveCommand(parsed);
      }
      return parsed.file;
    }
    function isBatchFile(parsed, commandFile) {
      if (commandFile) {
        return isBatchFileRegExp.test(commandFile.replace(trailingDotsAndSpacesRegExp, ""));
      }
      const command = parsed.command.replace(trailingDotsAndSpacesRegExp, "");
      const file = command !== parsed.command ? resolveCommand(Object.assign({}, parsed, { command })) : null;
      return isBatchFileRegExp.test(file || command);
    }
    function parseNonShell(parsed) {
      if (!isWin) {
        return parsed;
      }
      parsed.command = parsed.command.replace(/"/g, "");
      const commandFile = detectShebang(parsed);
      const needsShell = !isExecutableRegExp.test(commandFile);
      if (parsed.options.forceShell || needsShell) {
        parsed.command = path.normalize(parsed.command);
        if (isBatchFile(parsed, commandFile)) {
          parsed.command = escape.batchCommand(commandFile ? path.normalize(commandFile) : parsed.command);
          parsed.args = parsed.args.map((arg) => escape.batchArgument(arg));
        } else {
          parsed.command = escape.command(parsed.command);
          parsed.args = parsed.args.map((arg) => escape.argument(arg));
        }
        const shellCommand = [parsed.command].concat(parsed.args).join(" ");
        parsed.args = ["/d", "/e:on", "/v:off", "/s", "/c", `"${shellCommand}"`];
        parsed.command = process.env.comspec || "cmd.exe";
        parsed.options.windowsVerbatimArguments = true;
      }
      return parsed;
    }
    function parse(command, args, options) {
      if (args && !Array.isArray(args)) {
        options = args;
        args = null;
      }
      args = args ? args.slice(0) : [];
      options = Object.assign({}, options);
      const parsed = {
        command,
        args,
        options,
        file: void 0,
        original: {
          command,
          args
        }
      };
      return options.shell ? parsed : parseNonShell(parsed);
    }
    module2.exports = parse;
  }
});

// functions/node_modules/cross-spawn/lib/enoent.js
var require_enoent = __commonJS({
  "functions/node_modules/cross-spawn/lib/enoent.js"(exports2, module2) {
    "use strict";
    var isWin = process.platform === "win32";
    function notFoundError(original, syscall) {
      return Object.assign(new Error(`${syscall} ${original.command} ENOENT`), {
        code: "ENOENT",
        errno: "ENOENT",
        syscall: `${syscall} ${original.command}`,
        path: original.command,
        spawnargs: original.args
      });
    }
    function hookChildProcess(cp, parsed) {
      if (!isWin) {
        return;
      }
      const originalEmit = cp.emit;
      cp.emit = function(name, arg1) {
        if (name === "exit") {
          const err = verifyENOENT(arg1, parsed);
          if (err) {
            return originalEmit.call(cp, "error", err);
          }
        }
        return originalEmit.apply(cp, arguments);
      };
    }
    function verifyENOENT(status, parsed) {
      if (isWin && status === 1 && !parsed.file) {
        return notFoundError(parsed.original, "spawn");
      }
      return null;
    }
    function verifyENOENTSync(status, parsed) {
      if (isWin && status === 1 && !parsed.file) {
        return notFoundError(parsed.original, "spawnSync");
      }
      return null;
    }
    module2.exports = {
      hookChildProcess,
      verifyENOENT,
      verifyENOENTSync,
      notFoundError
    };
  }
});

// functions/node_modules/cross-spawn/index.js
var require_cross_spawn = __commonJS({
  "functions/node_modules/cross-spawn/index.js"(exports2, module2) {
    "use strict";
    var cp = require("child_process");
    var parse = require_parse();
    var enoent = require_enoent();
    function spawn(command, args, options) {
      const parsed = parse(command, args, options);
      const spawned = cp.spawn(parsed.command, parsed.args, parsed.options);
      enoent.hookChildProcess(spawned, parsed);
      return spawned;
    }
    function spawnSync(command, args, options) {
      const parsed = parse(command, args, options);
      const result = cp.spawnSync(parsed.command, parsed.args, parsed.options);
      result.error = result.error || enoent.verifyENOENTSync(result.status, parsed);
      return result;
    }
    module2.exports = spawn;
    module2.exports.spawn = spawn;
    module2.exports.sync = spawnSync;
    module2.exports._parse = parse;
    module2.exports._enoent = enoent;
  }
});

// functions/node_modules/strip-final-newline/index.js
var require_strip_final_newline = __commonJS({
  "functions/node_modules/strip-final-newline/index.js"(exports2, module2) {
    "use strict";
    module2.exports = (input) => {
      const LF = typeof input === "string" ? "\n" : "\n".charCodeAt();
      const CR = typeof input === "string" ? "\r" : "\r".charCodeAt();
      if (input[input.length - 1] === LF) {
        input = input.slice(0, input.length - 1);
      }
      if (input[input.length - 1] === CR) {
        input = input.slice(0, input.length - 1);
      }
      return input;
    };
  }
});

// functions/node_modules/npm-run-path/index.js
var require_npm_run_path = __commonJS({
  "functions/node_modules/npm-run-path/index.js"(exports2, module2) {
    "use strict";
    var path = require("path");
    var pathKey = require_path_key();
    var npmRunPath = (options) => {
      options = {
        cwd: process.cwd(),
        path: process.env[pathKey()],
        execPath: process.execPath,
        ...options
      };
      let previous;
      let cwdPath = path.resolve(options.cwd);
      const result = [];
      while (previous !== cwdPath) {
        result.push(path.join(cwdPath, "node_modules/.bin"));
        previous = cwdPath;
        cwdPath = path.resolve(cwdPath, "..");
      }
      const execPathDir = path.resolve(options.cwd, options.execPath, "..");
      result.push(execPathDir);
      return result.concat(options.path).join(path.delimiter);
    };
    module2.exports = npmRunPath;
    module2.exports.default = npmRunPath;
    module2.exports.env = (options) => {
      options = {
        env: process.env,
        ...options
      };
      const env = { ...options.env };
      const path2 = pathKey({ env });
      options.path = env[path2];
      env[path2] = module2.exports(options);
      return env;
    };
  }
});

// functions/node_modules/mimic-fn/index.js
var require_mimic_fn = __commonJS({
  "functions/node_modules/mimic-fn/index.js"(exports2, module2) {
    "use strict";
    var mimicFn = (to, from) => {
      for (const prop of Reflect.ownKeys(from)) {
        Object.defineProperty(to, prop, Object.getOwnPropertyDescriptor(from, prop));
      }
      return to;
    };
    module2.exports = mimicFn;
    module2.exports.default = mimicFn;
  }
});

// functions/node_modules/onetime/index.js
var require_onetime = __commonJS({
  "functions/node_modules/onetime/index.js"(exports2, module2) {
    "use strict";
    var mimicFn = require_mimic_fn();
    var calledFunctions = /* @__PURE__ */ new WeakMap();
    var onetime = (function_, options = {}) => {
      if (typeof function_ !== "function") {
        throw new TypeError("Expected a function");
      }
      let returnValue;
      let callCount = 0;
      const functionName = function_.displayName || function_.name || "<anonymous>";
      const onetime2 = function(...arguments_) {
        calledFunctions.set(onetime2, ++callCount);
        if (callCount === 1) {
          returnValue = function_.apply(this, arguments_);
          function_ = null;
        } else if (options.throw === true) {
          throw new Error(`Function \`${functionName}\` can only be called once`);
        }
        return returnValue;
      };
      mimicFn(onetime2, function_);
      calledFunctions.set(onetime2, callCount);
      return onetime2;
    };
    module2.exports = onetime;
    module2.exports.default = onetime;
    module2.exports.callCount = (function_) => {
      if (!calledFunctions.has(function_)) {
        throw new Error(`The given function \`${function_.name}\` is not wrapped by the \`onetime\` package`);
      }
      return calledFunctions.get(function_);
    };
  }
});

// functions/node_modules/human-signals/build/src/core.js
var require_core = __commonJS({
  "functions/node_modules/human-signals/build/src/core.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SIGNALS = void 0;
    var SIGNALS = [
      {
        name: "SIGHUP",
        number: 1,
        action: "terminate",
        description: "Terminal closed",
        standard: "posix"
      },
      {
        name: "SIGINT",
        number: 2,
        action: "terminate",
        description: "User interruption with CTRL-C",
        standard: "ansi"
      },
      {
        name: "SIGQUIT",
        number: 3,
        action: "core",
        description: "User interruption with CTRL-\\",
        standard: "posix"
      },
      {
        name: "SIGILL",
        number: 4,
        action: "core",
        description: "Invalid machine instruction",
        standard: "ansi"
      },
      {
        name: "SIGTRAP",
        number: 5,
        action: "core",
        description: "Debugger breakpoint",
        standard: "posix"
      },
      {
        name: "SIGABRT",
        number: 6,
        action: "core",
        description: "Aborted",
        standard: "ansi"
      },
      {
        name: "SIGIOT",
        number: 6,
        action: "core",
        description: "Aborted",
        standard: "bsd"
      },
      {
        name: "SIGBUS",
        number: 7,
        action: "core",
        description: "Bus error due to misaligned, non-existing address or paging error",
        standard: "bsd"
      },
      {
        name: "SIGEMT",
        number: 7,
        action: "terminate",
        description: "Command should be emulated but is not implemented",
        standard: "other"
      },
      {
        name: "SIGFPE",
        number: 8,
        action: "core",
        description: "Floating point arithmetic error",
        standard: "ansi"
      },
      {
        name: "SIGKILL",
        number: 9,
        action: "terminate",
        description: "Forced termination",
        standard: "posix",
        forced: true
      },
      {
        name: "SIGUSR1",
        number: 10,
        action: "terminate",
        description: "Application-specific signal",
        standard: "posix"
      },
      {
        name: "SIGSEGV",
        number: 11,
        action: "core",
        description: "Segmentation fault",
        standard: "ansi"
      },
      {
        name: "SIGUSR2",
        number: 12,
        action: "terminate",
        description: "Application-specific signal",
        standard: "posix"
      },
      {
        name: "SIGPIPE",
        number: 13,
        action: "terminate",
        description: "Broken pipe or socket",
        standard: "posix"
      },
      {
        name: "SIGALRM",
        number: 14,
        action: "terminate",
        description: "Timeout or timer",
        standard: "posix"
      },
      {
        name: "SIGTERM",
        number: 15,
        action: "terminate",
        description: "Termination",
        standard: "ansi"
      },
      {
        name: "SIGSTKFLT",
        number: 16,
        action: "terminate",
        description: "Stack is empty or overflowed",
        standard: "other"
      },
      {
        name: "SIGCHLD",
        number: 17,
        action: "ignore",
        description: "Child process terminated, paused or unpaused",
        standard: "posix"
      },
      {
        name: "SIGCLD",
        number: 17,
        action: "ignore",
        description: "Child process terminated, paused or unpaused",
        standard: "other"
      },
      {
        name: "SIGCONT",
        number: 18,
        action: "unpause",
        description: "Unpaused",
        standard: "posix",
        forced: true
      },
      {
        name: "SIGSTOP",
        number: 19,
        action: "pause",
        description: "Paused",
        standard: "posix",
        forced: true
      },
      {
        name: "SIGTSTP",
        number: 20,
        action: "pause",
        description: 'Paused using CTRL-Z or "suspend"',
        standard: "posix"
      },
      {
        name: "SIGTTIN",
        number: 21,
        action: "pause",
        description: "Background process cannot read terminal input",
        standard: "posix"
      },
      {
        name: "SIGBREAK",
        number: 21,
        action: "terminate",
        description: "User interruption with CTRL-BREAK",
        standard: "other"
      },
      {
        name: "SIGTTOU",
        number: 22,
        action: "pause",
        description: "Background process cannot write to terminal output",
        standard: "posix"
      },
      {
        name: "SIGURG",
        number: 23,
        action: "ignore",
        description: "Socket received out-of-band data",
        standard: "bsd"
      },
      {
        name: "SIGXCPU",
        number: 24,
        action: "core",
        description: "Process timed out",
        standard: "bsd"
      },
      {
        name: "SIGXFSZ",
        number: 25,
        action: "core",
        description: "File too big",
        standard: "bsd"
      },
      {
        name: "SIGVTALRM",
        number: 26,
        action: "terminate",
        description: "Timeout or timer",
        standard: "bsd"
      },
      {
        name: "SIGPROF",
        number: 27,
        action: "terminate",
        description: "Timeout or timer",
        standard: "bsd"
      },
      {
        name: "SIGWINCH",
        number: 28,
        action: "ignore",
        description: "Terminal window size changed",
        standard: "bsd"
      },
      {
        name: "SIGIO",
        number: 29,
        action: "terminate",
        description: "I/O is available",
        standard: "other"
      },
      {
        name: "SIGPOLL",
        number: 29,
        action: "terminate",
        description: "Watched event",
        standard: "other"
      },
      {
        name: "SIGINFO",
        number: 29,
        action: "ignore",
        description: "Request for process information",
        standard: "other"
      },
      {
        name: "SIGPWR",
        number: 30,
        action: "terminate",
        description: "Device running out of power",
        standard: "systemv"
      },
      {
        name: "SIGSYS",
        number: 31,
        action: "core",
        description: "Invalid system call",
        standard: "other"
      },
      {
        name: "SIGUNUSED",
        number: 31,
        action: "terminate",
        description: "Invalid system call",
        standard: "other"
      }
    ];
    exports2.SIGNALS = SIGNALS;
  }
});

// functions/node_modules/human-signals/build/src/realtime.js
var require_realtime = __commonJS({
  "functions/node_modules/human-signals/build/src/realtime.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SIGRTMAX = exports2.getRealtimeSignals = void 0;
    var getRealtimeSignals = function() {
      const length = SIGRTMAX - SIGRTMIN + 1;
      return Array.from({ length }, getRealtimeSignal);
    };
    exports2.getRealtimeSignals = getRealtimeSignals;
    var getRealtimeSignal = function(value, index) {
      return {
        name: `SIGRT${index + 1}`,
        number: SIGRTMIN + index,
        action: "terminate",
        description: "Application-specific signal (realtime)",
        standard: "posix"
      };
    };
    var SIGRTMIN = 34;
    var SIGRTMAX = 64;
    exports2.SIGRTMAX = SIGRTMAX;
  }
});

// functions/node_modules/human-signals/build/src/signals.js
var require_signals = __commonJS({
  "functions/node_modules/human-signals/build/src/signals.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getSignals = void 0;
    var _os = require("os");
    var _core = require_core();
    var _realtime = require_realtime();
    var getSignals = function() {
      const realtimeSignals = (0, _realtime.getRealtimeSignals)();
      const signals = [..._core.SIGNALS, ...realtimeSignals].map(normalizeSignal);
      return signals;
    };
    exports2.getSignals = getSignals;
    var normalizeSignal = function({
      name,
      number: defaultNumber,
      description,
      action,
      forced = false,
      standard
    }) {
      const {
        signals: { [name]: constantSignal }
      } = _os.constants;
      const supported = constantSignal !== void 0;
      const number = supported ? constantSignal : defaultNumber;
      return { name, number, description, supported, action, forced, standard };
    };
  }
});

// functions/node_modules/human-signals/build/src/main.js
var require_main = __commonJS({
  "functions/node_modules/human-signals/build/src/main.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.signalsByNumber = exports2.signalsByName = void 0;
    var _os = require("os");
    var _signals = require_signals();
    var _realtime = require_realtime();
    var getSignalsByName = function() {
      const signals = (0, _signals.getSignals)();
      return signals.reduce(getSignalByName, {});
    };
    var getSignalByName = function(signalByNameMemo, { name, number, description, supported, action, forced, standard }) {
      return {
        ...signalByNameMemo,
        [name]: { name, number, description, supported, action, forced, standard }
      };
    };
    var signalsByName = getSignalsByName();
    exports2.signalsByName = signalsByName;
    var getSignalsByNumber = function() {
      const signals = (0, _signals.getSignals)();
      const length = _realtime.SIGRTMAX + 1;
      const signalsA = Array.from({ length }, (value, number) => getSignalByNumber(number, signals));
      return Object.assign({}, ...signalsA);
    };
    var getSignalByNumber = function(number, signals) {
      const signal = findSignalByNumber(number, signals);
      if (signal === void 0) {
        return {};
      }
      const { name, description, supported, action, forced, standard } = signal;
      return {
        [number]: {
          name,
          number,
          description,
          supported,
          action,
          forced,
          standard
        }
      };
    };
    var findSignalByNumber = function(number, signals) {
      const signal = signals.find(({ name }) => _os.constants.signals[name] === number);
      if (signal !== void 0) {
        return signal;
      }
      return signals.find((signalA) => signalA.number === number);
    };
    var signalsByNumber = getSignalsByNumber();
    exports2.signalsByNumber = signalsByNumber;
  }
});

// functions/node_modules/execa/lib/error.js
var require_error = __commonJS({
  "functions/node_modules/execa/lib/error.js"(exports2, module2) {
    "use strict";
    var { signalsByName } = require_main();
    var getErrorPrefix = ({ timedOut, timeout, errorCode, signal, signalDescription, exitCode, isCanceled }) => {
      if (timedOut) {
        return `timed out after ${timeout} milliseconds`;
      }
      if (isCanceled) {
        return "was canceled";
      }
      if (errorCode !== void 0) {
        return `failed with ${errorCode}`;
      }
      if (signal !== void 0) {
        return `was killed with ${signal} (${signalDescription})`;
      }
      if (exitCode !== void 0) {
        return `failed with exit code ${exitCode}`;
      }
      return "failed";
    };
    var makeError = ({
      stdout,
      stderr,
      all,
      error,
      signal,
      exitCode,
      command,
      escapedCommand,
      timedOut,
      isCanceled,
      killed,
      parsed: { options: { timeout } }
    }) => {
      exitCode = exitCode === null ? void 0 : exitCode;
      signal = signal === null ? void 0 : signal;
      const signalDescription = signal === void 0 ? void 0 : signalsByName[signal].description;
      const errorCode = error && error.code;
      const prefix = getErrorPrefix({ timedOut, timeout, errorCode, signal, signalDescription, exitCode, isCanceled });
      const execaMessage = `Command ${prefix}: ${command}`;
      const isError = Object.prototype.toString.call(error) === "[object Error]";
      const shortMessage = isError ? `${execaMessage}
${error.message}` : execaMessage;
      const message = [shortMessage, stderr, stdout].filter(Boolean).join("\n");
      if (isError) {
        error.originalMessage = error.message;
        error.message = message;
      } else {
        error = new Error(message);
      }
      error.shortMessage = shortMessage;
      error.command = command;
      error.escapedCommand = escapedCommand;
      error.exitCode = exitCode;
      error.signal = signal;
      error.signalDescription = signalDescription;
      error.stdout = stdout;
      error.stderr = stderr;
      if (all !== void 0) {
        error.all = all;
      }
      if ("bufferedData" in error) {
        delete error.bufferedData;
      }
      error.failed = true;
      error.timedOut = Boolean(timedOut);
      error.isCanceled = isCanceled;
      error.killed = killed && !timedOut;
      return error;
    };
    module2.exports = makeError;
  }
});

// functions/node_modules/execa/lib/stdio.js
var require_stdio = __commonJS({
  "functions/node_modules/execa/lib/stdio.js"(exports2, module2) {
    "use strict";
    var aliases = ["stdin", "stdout", "stderr"];
    var hasAlias = (options) => aliases.some((alias) => options[alias] !== void 0);
    var normalizeStdio = (options) => {
      if (!options) {
        return;
      }
      const { stdio } = options;
      if (stdio === void 0) {
        return aliases.map((alias) => options[alias]);
      }
      if (hasAlias(options)) {
        throw new Error(`It's not possible to provide \`stdio\` in combination with one of ${aliases.map((alias) => `\`${alias}\``).join(", ")}`);
      }
      if (typeof stdio === "string") {
        return stdio;
      }
      if (!Array.isArray(stdio)) {
        throw new TypeError(`Expected \`stdio\` to be of type \`string\` or \`Array\`, got \`${typeof stdio}\``);
      }
      const length = Math.max(stdio.length, aliases.length);
      return Array.from({ length }, (value, index) => stdio[index]);
    };
    module2.exports = normalizeStdio;
    module2.exports.node = (options) => {
      const stdio = normalizeStdio(options);
      if (stdio === "ipc") {
        return "ipc";
      }
      if (stdio === void 0 || typeof stdio === "string") {
        return [stdio, stdio, stdio, "ipc"];
      }
      if (stdio.includes("ipc")) {
        return stdio;
      }
      return [...stdio, "ipc"];
    };
  }
});

// functions/node_modules/signal-exit/signals.js
var require_signals2 = __commonJS({
  "functions/node_modules/signal-exit/signals.js"(exports2, module2) {
    module2.exports = [
      "SIGABRT",
      "SIGALRM",
      "SIGHUP",
      "SIGINT",
      "SIGTERM"
    ];
    if (process.platform !== "win32") {
      module2.exports.push(
        "SIGVTALRM",
        "SIGXCPU",
        "SIGXFSZ",
        "SIGUSR2",
        "SIGTRAP",
        "SIGSYS",
        "SIGQUIT",
        "SIGIOT"
        // should detect profiler and enable/disable accordingly.
        // see #21
        // 'SIGPROF'
      );
    }
    if (process.platform === "linux") {
      module2.exports.push(
        "SIGIO",
        "SIGPOLL",
        "SIGPWR",
        "SIGSTKFLT",
        "SIGUNUSED"
      );
    }
  }
});

// functions/node_modules/signal-exit/index.js
var require_signal_exit = __commonJS({
  "functions/node_modules/signal-exit/index.js"(exports2, module2) {
    var process2 = global.process;
    var processOk = function(process3) {
      return process3 && typeof process3 === "object" && typeof process3.removeListener === "function" && typeof process3.emit === "function" && typeof process3.reallyExit === "function" && typeof process3.listeners === "function" && typeof process3.kill === "function" && typeof process3.pid === "number" && typeof process3.on === "function";
    };
    if (!processOk(process2)) {
      module2.exports = function() {
        return function() {
        };
      };
    } else {
      assert = require("assert");
      signals = require_signals2();
      isWin = /^win/i.test(process2.platform);
      EE = require("events");
      if (typeof EE !== "function") {
        EE = EE.EventEmitter;
      }
      if (process2.__signal_exit_emitter__) {
        emitter = process2.__signal_exit_emitter__;
      } else {
        emitter = process2.__signal_exit_emitter__ = new EE();
        emitter.count = 0;
        emitter.emitted = {};
      }
      if (!emitter.infinite) {
        emitter.setMaxListeners(Infinity);
        emitter.infinite = true;
      }
      module2.exports = function(cb, opts) {
        if (!processOk(global.process)) {
          return function() {
          };
        }
        assert.equal(typeof cb, "function", "a callback must be provided for exit handler");
        if (loaded === false) {
          load();
        }
        var ev = "exit";
        if (opts && opts.alwaysLast) {
          ev = "afterexit";
        }
        var remove = function() {
          emitter.removeListener(ev, cb);
          if (emitter.listeners("exit").length === 0 && emitter.listeners("afterexit").length === 0) {
            unload();
          }
        };
        emitter.on(ev, cb);
        return remove;
      };
      unload = function unload2() {
        if (!loaded || !processOk(global.process)) {
          return;
        }
        loaded = false;
        signals.forEach(function(sig) {
          try {
            process2.removeListener(sig, sigListeners[sig]);
          } catch (er) {
          }
        });
        process2.emit = originalProcessEmit;
        process2.reallyExit = originalProcessReallyExit;
        emitter.count -= 1;
      };
      module2.exports.unload = unload;
      emit = function emit2(event, code, signal) {
        if (emitter.emitted[event]) {
          return;
        }
        emitter.emitted[event] = true;
        emitter.emit(event, code, signal);
      };
      sigListeners = {};
      signals.forEach(function(sig) {
        sigListeners[sig] = function listener() {
          if (!processOk(global.process)) {
            return;
          }
          var listeners = process2.listeners(sig);
          if (listeners.length === emitter.count) {
            unload();
            emit("exit", null, sig);
            emit("afterexit", null, sig);
            if (isWin && sig === "SIGHUP") {
              sig = "SIGINT";
            }
            process2.kill(process2.pid, sig);
          }
        };
      });
      module2.exports.signals = function() {
        return signals;
      };
      loaded = false;
      load = function load2() {
        if (loaded || !processOk(global.process)) {
          return;
        }
        loaded = true;
        emitter.count += 1;
        signals = signals.filter(function(sig) {
          try {
            process2.on(sig, sigListeners[sig]);
            return true;
          } catch (er) {
            return false;
          }
        });
        process2.emit = processEmit;
        process2.reallyExit = processReallyExit;
      };
      module2.exports.load = load;
      originalProcessReallyExit = process2.reallyExit;
      processReallyExit = function processReallyExit2(code) {
        if (!processOk(global.process)) {
          return;
        }
        process2.exitCode = code || /* istanbul ignore next */
        0;
        emit("exit", process2.exitCode, null);
        emit("afterexit", process2.exitCode, null);
        originalProcessReallyExit.call(process2, process2.exitCode);
      };
      originalProcessEmit = process2.emit;
      processEmit = function processEmit2(ev, arg) {
        if (ev === "exit" && processOk(global.process)) {
          if (arg !== void 0) {
            process2.exitCode = arg;
          }
          var ret = originalProcessEmit.apply(this, arguments);
          emit("exit", process2.exitCode, null);
          emit("afterexit", process2.exitCode, null);
          return ret;
        } else {
          return originalProcessEmit.apply(this, arguments);
        }
      };
    }
    var assert;
    var signals;
    var isWin;
    var EE;
    var emitter;
    var unload;
    var emit;
    var sigListeners;
    var loaded;
    var load;
    var originalProcessReallyExit;
    var processReallyExit;
    var originalProcessEmit;
    var processEmit;
  }
});

// functions/node_modules/execa/lib/kill.js
var require_kill = __commonJS({
  "functions/node_modules/execa/lib/kill.js"(exports2, module2) {
    "use strict";
    var os = require("os");
    var onExit = require_signal_exit();
    var DEFAULT_FORCE_KILL_TIMEOUT = 1e3 * 5;
    var spawnedKill = (kill, signal = "SIGTERM", options = {}) => {
      const killResult = kill(signal);
      setKillTimeout(kill, signal, options, killResult);
      return killResult;
    };
    var setKillTimeout = (kill, signal, options, killResult) => {
      if (!shouldForceKill(signal, options, killResult)) {
        return;
      }
      const timeout = getForceKillAfterTimeout(options);
      const t = setTimeout(() => {
        kill("SIGKILL");
      }, timeout);
      if (t.unref) {
        t.unref();
      }
    };
    var shouldForceKill = (signal, { forceKillAfterTimeout }, killResult) => {
      return isSigterm(signal) && forceKillAfterTimeout !== false && killResult;
    };
    var isSigterm = (signal) => {
      return signal === os.constants.signals.SIGTERM || typeof signal === "string" && signal.toUpperCase() === "SIGTERM";
    };
    var getForceKillAfterTimeout = ({ forceKillAfterTimeout = true }) => {
      if (forceKillAfterTimeout === true) {
        return DEFAULT_FORCE_KILL_TIMEOUT;
      }
      if (!Number.isFinite(forceKillAfterTimeout) || forceKillAfterTimeout < 0) {
        throw new TypeError(`Expected the \`forceKillAfterTimeout\` option to be a non-negative integer, got \`${forceKillAfterTimeout}\` (${typeof forceKillAfterTimeout})`);
      }
      return forceKillAfterTimeout;
    };
    var spawnedCancel = (spawned, context) => {
      const killResult = spawned.kill();
      if (killResult) {
        context.isCanceled = true;
      }
    };
    var timeoutKill = (spawned, signal, reject) => {
      spawned.kill(signal);
      reject(Object.assign(new Error("Timed out"), { timedOut: true, signal }));
    };
    var setupTimeout = (spawned, { timeout, killSignal = "SIGTERM" }, spawnedPromise) => {
      if (timeout === 0 || timeout === void 0) {
        return spawnedPromise;
      }
      let timeoutId;
      const timeoutPromise = new Promise((resolve, reject) => {
        timeoutId = setTimeout(() => {
          timeoutKill(spawned, killSignal, reject);
        }, timeout);
      });
      const safeSpawnedPromise = spawnedPromise.finally(() => {
        clearTimeout(timeoutId);
      });
      return Promise.race([timeoutPromise, safeSpawnedPromise]);
    };
    var validateTimeout = ({ timeout }) => {
      if (timeout !== void 0 && (!Number.isFinite(timeout) || timeout < 0)) {
        throw new TypeError(`Expected the \`timeout\` option to be a non-negative integer, got \`${timeout}\` (${typeof timeout})`);
      }
    };
    var setExitHandler = async (spawned, { cleanup, detached }, timedPromise) => {
      if (!cleanup || detached) {
        return timedPromise;
      }
      const removeExitHandler = onExit(() => {
        spawned.kill();
      });
      return timedPromise.finally(() => {
        removeExitHandler();
      });
    };
    module2.exports = {
      spawnedKill,
      spawnedCancel,
      setupTimeout,
      validateTimeout,
      setExitHandler
    };
  }
});

// functions/node_modules/is-stream/index.js
var require_is_stream = __commonJS({
  "functions/node_modules/is-stream/index.js"(exports2, module2) {
    "use strict";
    var isStream = (stream) => stream !== null && typeof stream === "object" && typeof stream.pipe === "function";
    isStream.writable = (stream) => isStream(stream) && stream.writable !== false && typeof stream._write === "function" && typeof stream._writableState === "object";
    isStream.readable = (stream) => isStream(stream) && stream.readable !== false && typeof stream._read === "function" && typeof stream._readableState === "object";
    isStream.duplex = (stream) => isStream.writable(stream) && isStream.readable(stream);
    isStream.transform = (stream) => isStream.duplex(stream) && typeof stream._transform === "function";
    module2.exports = isStream;
  }
});

// functions/node_modules/get-stream/buffer-stream.js
var require_buffer_stream = __commonJS({
  "functions/node_modules/get-stream/buffer-stream.js"(exports2, module2) {
    "use strict";
    var { PassThrough: PassThroughStream } = require("stream");
    module2.exports = (options) => {
      options = { ...options };
      const { array } = options;
      let { encoding } = options;
      const isBuffer = encoding === "buffer";
      let objectMode = false;
      if (array) {
        objectMode = !(encoding || isBuffer);
      } else {
        encoding = encoding || "utf8";
      }
      if (isBuffer) {
        encoding = null;
      }
      const stream = new PassThroughStream({ objectMode });
      if (encoding) {
        stream.setEncoding(encoding);
      }
      let length = 0;
      const chunks = [];
      stream.on("data", (chunk) => {
        chunks.push(chunk);
        if (objectMode) {
          length = chunks.length;
        } else {
          length += chunk.length;
        }
      });
      stream.getBufferedValue = () => {
        if (array) {
          return chunks;
        }
        return isBuffer ? Buffer.concat(chunks, length) : chunks.join("");
      };
      stream.getBufferedLength = () => length;
      return stream;
    };
  }
});

// functions/node_modules/get-stream/index.js
var require_get_stream = __commonJS({
  "functions/node_modules/get-stream/index.js"(exports2, module2) {
    "use strict";
    var { constants: BufferConstants } = require("buffer");
    var stream = require("stream");
    var { promisify } = require("util");
    var bufferStream = require_buffer_stream();
    var streamPipelinePromisified = promisify(stream.pipeline);
    var MaxBufferError = class extends Error {
      constructor() {
        super("maxBuffer exceeded");
        this.name = "MaxBufferError";
      }
    };
    async function getStream(inputStream, options) {
      if (!inputStream) {
        throw new Error("Expected a stream");
      }
      options = {
        maxBuffer: Infinity,
        ...options
      };
      const { maxBuffer } = options;
      const stream2 = bufferStream(options);
      await new Promise((resolve, reject) => {
        const rejectPromise = (error) => {
          if (error && stream2.getBufferedLength() <= BufferConstants.MAX_LENGTH) {
            error.bufferedData = stream2.getBufferedValue();
          }
          reject(error);
        };
        (async () => {
          try {
            await streamPipelinePromisified(inputStream, stream2);
            resolve();
          } catch (error) {
            rejectPromise(error);
          }
        })();
        stream2.on("data", () => {
          if (stream2.getBufferedLength() > maxBuffer) {
            rejectPromise(new MaxBufferError());
          }
        });
      });
      return stream2.getBufferedValue();
    }
    module2.exports = getStream;
    module2.exports.buffer = (stream2, options) => getStream(stream2, { ...options, encoding: "buffer" });
    module2.exports.array = (stream2, options) => getStream(stream2, { ...options, array: true });
    module2.exports.MaxBufferError = MaxBufferError;
  }
});

// functions/node_modules/merge-stream/index.js
var require_merge_stream = __commonJS({
  "functions/node_modules/merge-stream/index.js"(exports2, module2) {
    "use strict";
    var { PassThrough } = require("stream");
    module2.exports = function() {
      var sources = [];
      var output = new PassThrough({ objectMode: true });
      output.setMaxListeners(0);
      output.add = add;
      output.isEmpty = isEmpty;
      output.on("unpipe", remove);
      Array.prototype.slice.call(arguments).forEach(add);
      return output;
      function add(source) {
        if (Array.isArray(source)) {
          source.forEach(add);
          return this;
        }
        sources.push(source);
        source.once("end", remove.bind(null, source));
        source.once("error", output.emit.bind(output, "error"));
        source.pipe(output, { end: false });
        return this;
      }
      function isEmpty() {
        return sources.length == 0;
      }
      function remove(source) {
        sources = sources.filter(function(it) {
          return it !== source;
        });
        if (!sources.length && output.readable) {
          output.end();
        }
      }
    };
  }
});

// functions/node_modules/execa/lib/stream.js
var require_stream = __commonJS({
  "functions/node_modules/execa/lib/stream.js"(exports2, module2) {
    "use strict";
    var isStream = require_is_stream();
    var getStream = require_get_stream();
    var mergeStream = require_merge_stream();
    var handleInput = (spawned, input) => {
      if (input === void 0 || spawned.stdin === void 0) {
        return;
      }
      if (isStream(input)) {
        input.pipe(spawned.stdin);
      } else {
        spawned.stdin.end(input);
      }
    };
    var makeAllStream = (spawned, { all }) => {
      if (!all || !spawned.stdout && !spawned.stderr) {
        return;
      }
      const mixed = mergeStream();
      if (spawned.stdout) {
        mixed.add(spawned.stdout);
      }
      if (spawned.stderr) {
        mixed.add(spawned.stderr);
      }
      return mixed;
    };
    var getBufferedData = async (stream, streamPromise) => {
      if (!stream) {
        return;
      }
      stream.destroy();
      try {
        return await streamPromise;
      } catch (error) {
        return error.bufferedData;
      }
    };
    var getStreamPromise = (stream, { encoding, buffer, maxBuffer }) => {
      if (!stream || !buffer) {
        return;
      }
      if (encoding) {
        return getStream(stream, { encoding, maxBuffer });
      }
      return getStream.buffer(stream, { maxBuffer });
    };
    var getSpawnedResult = async ({ stdout, stderr, all }, { encoding, buffer, maxBuffer }, processDone) => {
      const stdoutPromise = getStreamPromise(stdout, { encoding, buffer, maxBuffer });
      const stderrPromise = getStreamPromise(stderr, { encoding, buffer, maxBuffer });
      const allPromise = getStreamPromise(all, { encoding, buffer, maxBuffer: maxBuffer * 2 });
      try {
        return await Promise.all([processDone, stdoutPromise, stderrPromise, allPromise]);
      } catch (error) {
        return Promise.all([
          { error, signal: error.signal, timedOut: error.timedOut },
          getBufferedData(stdout, stdoutPromise),
          getBufferedData(stderr, stderrPromise),
          getBufferedData(all, allPromise)
        ]);
      }
    };
    var validateInputSync = ({ input }) => {
      if (isStream(input)) {
        throw new TypeError("The `input` option cannot be a stream in sync mode");
      }
    };
    module2.exports = {
      handleInput,
      makeAllStream,
      getSpawnedResult,
      validateInputSync
    };
  }
});

// functions/node_modules/execa/lib/promise.js
var require_promise = __commonJS({
  "functions/node_modules/execa/lib/promise.js"(exports2, module2) {
    "use strict";
    var nativePromisePrototype = (async () => {
    })().constructor.prototype;
    var descriptors = ["then", "catch", "finally"].map((property) => [
      property,
      Reflect.getOwnPropertyDescriptor(nativePromisePrototype, property)
    ]);
    var mergePromise = (spawned, promise) => {
      for (const [property, descriptor] of descriptors) {
        const value = typeof promise === "function" ? (...args) => Reflect.apply(descriptor.value, promise(), args) : descriptor.value.bind(promise);
        Reflect.defineProperty(spawned, property, { ...descriptor, value });
      }
      return spawned;
    };
    var getSpawnedPromise = (spawned) => {
      return new Promise((resolve, reject) => {
        spawned.on("exit", (exitCode, signal) => {
          resolve({ exitCode, signal });
        });
        spawned.on("error", (error) => {
          reject(error);
        });
        if (spawned.stdin) {
          spawned.stdin.on("error", (error) => {
            reject(error);
          });
        }
      });
    };
    module2.exports = {
      mergePromise,
      getSpawnedPromise
    };
  }
});

// functions/node_modules/execa/lib/command.js
var require_command = __commonJS({
  "functions/node_modules/execa/lib/command.js"(exports2, module2) {
    "use strict";
    var normalizeArgs = (file, args = []) => {
      if (!Array.isArray(args)) {
        return [file];
      }
      return [file, ...args];
    };
    var NO_ESCAPE_REGEXP = /^[\w.-]+$/;
    var DOUBLE_QUOTES_REGEXP = /"/g;
    var escapeArg = (arg) => {
      if (typeof arg !== "string" || NO_ESCAPE_REGEXP.test(arg)) {
        return arg;
      }
      return `"${arg.replace(DOUBLE_QUOTES_REGEXP, '\\"')}"`;
    };
    var joinCommand = (file, args) => {
      return normalizeArgs(file, args).join(" ");
    };
    var getEscapedCommand = (file, args) => {
      return normalizeArgs(file, args).map((arg) => escapeArg(arg)).join(" ");
    };
    var SPACES_REGEXP = / +/g;
    var parseCommand = (command) => {
      const tokens = [];
      for (const token of command.trim().split(SPACES_REGEXP)) {
        const previousToken = tokens[tokens.length - 1];
        if (previousToken && previousToken.endsWith("\\")) {
          tokens[tokens.length - 1] = `${previousToken.slice(0, -1)} ${token}`;
        } else {
          tokens.push(token);
        }
      }
      return tokens;
    };
    module2.exports = {
      joinCommand,
      getEscapedCommand,
      parseCommand
    };
  }
});

// functions/node_modules/execa/index.js
var require_execa = __commonJS({
  "functions/node_modules/execa/index.js"(exports2, module2) {
    "use strict";
    var path = require("path");
    var childProcess = require("child_process");
    var crossSpawn = require_cross_spawn();
    var stripFinalNewline = require_strip_final_newline();
    var npmRunPath = require_npm_run_path();
    var onetime = require_onetime();
    var makeError = require_error();
    var normalizeStdio = require_stdio();
    var { spawnedKill, spawnedCancel, setupTimeout, validateTimeout, setExitHandler } = require_kill();
    var { handleInput, getSpawnedResult, makeAllStream, validateInputSync } = require_stream();
    var { mergePromise, getSpawnedPromise } = require_promise();
    var { joinCommand, parseCommand, getEscapedCommand } = require_command();
    var DEFAULT_MAX_BUFFER = 1e3 * 1e3 * 100;
    var getEnv3 = ({ env: envOption, extendEnv, preferLocal, localDir, execPath }) => {
      const env = extendEnv ? { ...process.env, ...envOption } : envOption;
      if (preferLocal) {
        return npmRunPath.env({ env, cwd: localDir, execPath });
      }
      return env;
    };
    var handleArguments = (file, args, options = {}) => {
      const parsed = crossSpawn._parse(file, args, options);
      file = parsed.command;
      args = parsed.args;
      options = parsed.options;
      options = {
        maxBuffer: DEFAULT_MAX_BUFFER,
        buffer: true,
        stripFinalNewline: true,
        extendEnv: true,
        preferLocal: false,
        localDir: options.cwd || process.cwd(),
        execPath: process.execPath,
        encoding: "utf8",
        reject: true,
        cleanup: true,
        all: false,
        windowsHide: true,
        ...options
      };
      options.env = getEnv3(options);
      options.stdio = normalizeStdio(options);
      if (process.platform === "win32" && path.basename(file, ".exe") === "cmd") {
        args.unshift("/q");
      }
      return { file, args, options, parsed };
    };
    var handleOutput = (options, value, error) => {
      if (typeof value !== "string" && !Buffer.isBuffer(value)) {
        return error === void 0 ? void 0 : "";
      }
      if (options.stripFinalNewline) {
        return stripFinalNewline(value);
      }
      return value;
    };
    var execa = (file, args, options) => {
      const parsed = handleArguments(file, args, options);
      const command = joinCommand(file, args);
      const escapedCommand = getEscapedCommand(file, args);
      validateTimeout(parsed.options);
      let spawned;
      try {
        spawned = childProcess.spawn(parsed.file, parsed.args, parsed.options);
      } catch (error) {
        const dummySpawned = new childProcess.ChildProcess();
        const errorPromise = Promise.reject(makeError({
          error,
          stdout: "",
          stderr: "",
          all: "",
          command,
          escapedCommand,
          parsed,
          timedOut: false,
          isCanceled: false,
          killed: false
        }));
        return mergePromise(dummySpawned, errorPromise);
      }
      const spawnedPromise = getSpawnedPromise(spawned);
      const timedPromise = setupTimeout(spawned, parsed.options, spawnedPromise);
      const processDone = setExitHandler(spawned, parsed.options, timedPromise);
      const context = { isCanceled: false };
      spawned.kill = spawnedKill.bind(null, spawned.kill.bind(spawned));
      spawned.cancel = spawnedCancel.bind(null, spawned, context);
      const handlePromise = async () => {
        const [{ error, exitCode, signal, timedOut }, stdoutResult, stderrResult, allResult] = await getSpawnedResult(spawned, parsed.options, processDone);
        const stdout = handleOutput(parsed.options, stdoutResult);
        const stderr = handleOutput(parsed.options, stderrResult);
        const all = handleOutput(parsed.options, allResult);
        if (error || exitCode !== 0 || signal !== null) {
          const returnedError = makeError({
            error,
            exitCode,
            signal,
            stdout,
            stderr,
            all,
            command,
            escapedCommand,
            parsed,
            timedOut,
            isCanceled: context.isCanceled,
            killed: spawned.killed
          });
          if (!parsed.options.reject) {
            return returnedError;
          }
          throw returnedError;
        }
        return {
          command,
          escapedCommand,
          exitCode: 0,
          stdout,
          stderr,
          all,
          failed: false,
          timedOut: false,
          isCanceled: false,
          killed: false
        };
      };
      const handlePromiseOnce = onetime(handlePromise);
      handleInput(spawned, parsed.options.input);
      spawned.all = makeAllStream(spawned, parsed.options);
      return mergePromise(spawned, handlePromiseOnce);
    };
    module2.exports = execa;
    module2.exports.sync = (file, args, options) => {
      const parsed = handleArguments(file, args, options);
      const command = joinCommand(file, args);
      const escapedCommand = getEscapedCommand(file, args);
      validateInputSync(parsed.options);
      let result;
      try {
        result = childProcess.spawnSync(parsed.file, parsed.args, parsed.options);
      } catch (error) {
        throw makeError({
          error,
          stdout: "",
          stderr: "",
          all: "",
          command,
          escapedCommand,
          parsed,
          timedOut: false,
          isCanceled: false,
          killed: false
        });
      }
      const stdout = handleOutput(parsed.options, result.stdout, result.error);
      const stderr = handleOutput(parsed.options, result.stderr, result.error);
      if (result.error || result.status !== 0 || result.signal !== null) {
        const error = makeError({
          stdout,
          stderr,
          error: result.error,
          signal: result.signal,
          exitCode: result.status,
          command,
          escapedCommand,
          parsed,
          timedOut: result.error && result.error.code === "ETIMEDOUT",
          isCanceled: false,
          killed: result.signal !== null
        });
        if (!parsed.options.reject) {
          return error;
        }
        throw error;
      }
      return {
        command,
        escapedCommand,
        exitCode: 0,
        stdout,
        stderr,
        failed: false,
        timedOut: false,
        isCanceled: false,
        killed: false
      };
    };
    module2.exports.command = (command, options) => {
      const [file, ...args] = parseCommand(command);
      return execa(file, args, options);
    };
    module2.exports.commandSync = (command, options) => {
      const [file, ...args] = parseCommand(command);
      return execa.sync(file, args, options);
    };
    module2.exports.node = (scriptPath, args, options = {}) => {
      if (args && !Array.isArray(args) && typeof args === "object") {
        options = args;
        args = [];
      }
      const stdio = normalizeStdio.node(options);
      const defaultExecArgv = process.execArgv.filter((arg) => !arg.startsWith("--inspect"));
      const {
        nodePath = process.execPath,
        nodeOptions = defaultExecArgv
      } = options;
      return execa(
        nodePath,
        [
          ...nodeOptions,
          scriptPath,
          ...Array.isArray(args) ? args : []
        ],
        {
          ...options,
          stdin: void 0,
          stdout: void 0,
          stderr: void 0,
          stdio,
          shell: false
        }
      );
    };
  }
});

// functions/node_modules/@vercel/cli-exec/dist/envpath.js
var require_envpath = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/envpath.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var envpath_exports = {};
    __export2(envpath_exports, {
      getEnvPath: () => getEnvPath,
      prependPathEntries: () => prependPathEntries,
      setEnvPath: () => setEnvPath,
      splitPath: () => splitPath
    });
    module2.exports = __toCommonJS2(envpath_exports);
    var import_node_path = __toESM2(require("node:path"));
    function prependPathEntries(pathValue, directories) {
      const pathParts = pathValue.split(import_node_path.default.delimiter).filter(Boolean);
      const prepended = [];
      for (const directory of directories) {
        if (!pathParts.includes(directory) && !prepended.includes(directory)) {
          prepended.push(directory);
        }
      }
      if (prepended.length === 0) {
        return pathValue;
      }
      return pathValue === "" || pathValue === import_node_path.default.delimiter ? `${prepended.join(import_node_path.default.delimiter)}${pathValue}` : [...prepended, pathValue].join(import_node_path.default.delimiter);
    }
    function splitPath(pathValue) {
      return pathValue.split(import_node_path.default.delimiter).filter(Boolean);
    }
    function getEnvPath(env = process.env) {
      if (process.platform !== "win32") {
        return env.PATH ?? "";
      }
      const pathKeys = Object.keys(env).filter((key) => key.toLowerCase() === "path");
      for (let index = pathKeys.length - 1; index >= 0; index--) {
        const value = env[pathKeys[index]];
        if (value !== void 0) {
          return value;
        }
      }
      return "";
    }
    function setEnvPath(env = process.env, pathValue) {
      if (process.platform !== "win32") {
        return {
          ...env,
          PATH: pathValue
        };
      }
      const normalizedEnv = { ...env };
      for (const key of Object.keys(normalizedEnv)) {
        if (key !== "PATH" && key.toLowerCase() === "path") {
          delete normalizedEnv[key];
        }
      }
      normalizedEnv.PATH = pathValue;
      return normalizedEnv;
    }
  }
});

// functions/node_modules/@vercel/cli-exec/dist/errutils.js
var require_errutils = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/errutils.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var errutils_exports = {};
    __export2(errutils_exports, {
      getErrorMessage: () => getErrorMessage,
      isMissingPathError: () => isMissingPathError
    });
    module2.exports = __toCommonJS2(errutils_exports);
    function getErrorMessage(error) {
      if (error instanceof Error) {
        return error.message;
      }
      return String(error);
    }
    function isMissingPathError(error) {
      return typeof error === "object" && error !== null && "code" in error && (error.code === "ENOENT" || error.code === "ENOTDIR");
    }
  }
});

// functions/node_modules/@vercel/cli-exec/dist/fsutils.js
var require_fsutils = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/fsutils.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var fsutils_exports = {};
    __export2(fsutils_exports, {
      getCanonicalPath: () => getCanonicalPath,
      getCommandBase: () => getCommandBase,
      getDirectoriesBetween: () => getDirectoriesBetween,
      isNodeScript: () => isNodeScript,
      isSubpath: () => isSubpath,
      statIfExists: () => statIfExists
    });
    module2.exports = __toCommonJS2(fsutils_exports);
    var import_promises = require("node:fs/promises");
    var import_node_path = __toESM2(require("node:path"));
    var import_errutils = require_errutils();
    async function getCanonicalPath(filePath) {
      try {
        return await (0, import_promises.realpath)(filePath);
      } catch {
        return filePath;
      }
    }
    function getDirectoriesBetween(parent, child) {
      const directories = [];
      let current = import_node_path.default.resolve(child);
      const resolvedParent = import_node_path.default.resolve(parent);
      while (true) {
        directories.push(current);
        if (current === resolvedParent) {
          return directories.reverse();
        }
        const next2 = import_node_path.default.dirname(current);
        if (next2 === current) {
          return [];
        }
        current = next2;
      }
    }
    async function statIfExists(filePath) {
      try {
        return { stats: await (0, import_promises.stat)(filePath) };
      } catch (error) {
        if ((0, import_errutils.isMissingPathError)(error)) {
          return { missing: true };
        }
        return { reason: `could not inspect: ${(0, import_errutils.getErrorMessage)(error)}` };
      }
    }
    function isNodeScript(filePath) {
      return [".js", ".cjs", ".mjs"].includes(import_node_path.default.extname(filePath));
    }
    function isSubpath(parent, child) {
      const relativePath = import_node_path.default.relative(parent, child);
      return relativePath === "" || relativePath !== "" && !relativePath.startsWith("..") && !import_node_path.default.isAbsolute(relativePath);
    }
    function getCommandBase(command) {
      const extension = import_node_path.default.extname(command).toLowerCase();
      if (process.platform === "win32" && [".cmd", ".exe"].includes(extension)) {
        return import_node_path.default.basename(command, extension);
      }
      return import_node_path.default.basename(command);
    }
  }
});

// functions/node_modules/@vercel/cli-exec/dist/safety.js
var require_safety = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/safety.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var safety_exports = {};
    __export2(safety_exports, {
      getSkippedNodeModulesReason: () => getSkippedNodeModulesReason,
      getUnsafeDirectoryReason: () => getUnsafeDirectoryReason,
      getUnsafePackageBinReason: () => getUnsafePackageBinReason,
      getUnsafePackageDirectoryReason: () => getUnsafePackageDirectoryReason,
      getUnsafePackageFileReason: () => getUnsafePackageFileReason,
      getUnsafeStatsReason: () => getUnsafeStatsReason
    });
    module2.exports = __toCommonJS2(safety_exports);
    var import_promises = require("node:fs/promises");
    var import_node_path = __toESM2(require("node:path"));
    var import_errutils = require_errutils();
    var import_fsutils = require_fsutils();
    async function getSkippedNodeModulesReason(nodeModulesDirectory, parentDirectories) {
      const parentDirectory = import_node_path.default.dirname(nodeModulesDirectory);
      parentDirectories ?? (parentDirectories = [parentDirectory]);
      for (const directory of parentDirectories) {
        let unsafeParentReason;
        try {
          unsafeParentReason = await getUnsafeDirectoryReason(directory);
        } catch (error) {
          unsafeParentReason = `could not inspect: ${(0, import_errutils.getErrorMessage)(error)}`;
        }
        if (unsafeParentReason) {
          return `${directory} is ${unsafeParentReason}`;
        }
      }
      const result = await (0, import_fsutils.statIfExists)(nodeModulesDirectory);
      if ("missing" in result) {
        return null;
      }
      if ("reason" in result) {
        return result.reason;
      }
      if (!result.stats.isDirectory()) {
        return "not a directory";
      }
      const unsafeNodeModulesReason = getUnsafeStatsReason(result.stats);
      if (unsafeNodeModulesReason) {
        return unsafeNodeModulesReason;
      }
      return await getSkippedLocalBinDirectoryReason(
        import_node_path.default.join(nodeModulesDirectory, ".bin")
      );
    }
    async function getSkippedLocalBinDirectoryReason(localBinDirectory) {
      const result = await (0, import_fsutils.statIfExists)(localBinDirectory);
      if ("missing" in result) {
        return null;
      }
      if ("reason" in result) {
        return `${localBinDirectory} ${result.reason}`;
      }
      if (!result.stats.isDirectory()) {
        return `${localBinDirectory} is not a directory`;
      }
      const unsafeLocalBinReason = getUnsafeStatsReason(result.stats);
      return unsafeLocalBinReason ? `${localBinDirectory} is ${unsafeLocalBinReason}` : null;
    }
    async function getUnsafePackageBinReason(nodeModulesDirectory, packageDirectory, binPath) {
      const unsafePackageDirectoryReason = await getUnsafePackageDirectoryReason(
        nodeModulesDirectory,
        packageDirectory
      );
      if (unsafePackageDirectoryReason) {
        return unsafePackageDirectoryReason;
      }
      return await getUnsafePackageFileReason(packageDirectory, binPath);
    }
    async function getUnsafePackageDirectoryReason(nodeModulesDirectory, packageDirectory) {
      const directoriesToCheck = (0, import_fsutils.getDirectoriesBetween)(
        nodeModulesDirectory,
        packageDirectory
      );
      if (directoriesToCheck.length === 0) {
        return `${packageDirectory} resolves outside local node_modules`;
      }
      for (const directory of directoriesToCheck) {
        const reason = await getUnsafeDirectoryReason(directory);
        if (reason) {
          return `${directory} is ${reason}`;
        }
      }
      return null;
    }
    async function getUnsafePackageFileReason(packageDirectory, filePath) {
      const directoriesToCheck = (0, import_fsutils.getDirectoriesBetween)(
        packageDirectory,
        import_node_path.default.dirname(filePath)
      );
      if (directoriesToCheck.length === 0) {
        return `${filePath} resolves outside package`;
      }
      for (const directory of directoriesToCheck) {
        const reason2 = await getUnsafeDirectoryReason(directory);
        if (reason2) {
          return `${directory} is ${reason2}`;
        }
      }
      const reason = await getUnsafeFileReason(filePath);
      return reason ? `${filePath} is ${reason}` : null;
    }
    async function getUnsafeDirectoryReason(directory) {
      const stats = await (0, import_promises.stat)(directory);
      if (!stats.isDirectory()) {
        return "not a directory";
      }
      return getUnsafeStatsReason(stats);
    }
    async function getUnsafeFileReason(filePath) {
      const stats = await (0, import_promises.stat)(filePath);
      if (!stats.isFile()) {
        return "not a file";
      }
      return getUnsafeStatsReason(stats);
    }
    function getUnsafeStatsReason(stats) {
      const getuid = process.geteuid ?? process.getuid;
      if (typeof getuid !== "function") {
        return null;
      }
      const uid = getuid();
      if ((stats.mode & 18) !== 0) {
        if ((stats.mode & 2) !== 0) {
          return "world-writable";
        }
        return "group-writable";
      }
      if (stats.uid !== uid) {
        return `owned by uid ${stats.uid}, current uid is ${uid}`;
      }
      return null;
    }
  }
});

// functions/node_modules/@vercel/cli-exec/dist/lookup.js
var require_lookup = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/lookup.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var lookup_exports = {};
    __export2(lookup_exports, {
      clearCachedCliInvocation: () => clearCachedCliInvocation,
      clearVercelCliLookupCache: () => clearVercelCliLookupCache2,
      findVercelCli: () => findVercelCli2,
      getLocalBinSearch: () => getLocalBinSearch,
      resolveCachedCliInvocation: () => resolveCachedCliInvocation,
      stripCheckoutPathEntries: () => stripCheckoutPathEntries,
      toVercelCliInvocation: () => toVercelCliInvocation
    });
    module2.exports = __toCommonJS2(lookup_exports);
    var import_promises = require("node:fs/promises");
    var import_node_path = __toESM2(require("node:path"));
    var import_envpath = require_envpath();
    var import_errutils = require_errutils();
    var import_fsutils = require_fsutils();
    var import_safety = require_safety();
    var cliInvocationCache = /* @__PURE__ */ new Map();
    async function findVercelCli2(options = {}) {
      const cwd = import_node_path.default.resolve(options.cwd ?? process.cwd());
      const pathValue = options.path ?? (0, import_envpath.getEnvPath)(process.env);
      const localBin = options.localBin !== false;
      const resolution = await resolveCachedCliInvocation(cwd, pathValue, localBin);
      return resolution.found ? toVercelCliInvocation(resolution) : null;
    }
    function resolveCachedCliInvocation(cwd, pathValue, localBin = true) {
      const cacheKey = getCliInvocationCacheKey(cwd, pathValue, localBin);
      if (cliInvocationCache.has(cacheKey)) {
        return cliInvocationCache.get(cacheKey);
      }
      const resolution = resolveCliInvocation(cwd, pathValue, localBin).catch(
        (error) => {
          cliInvocationCache.delete(cacheKey);
          throw error;
        }
      );
      cliInvocationCache.set(cacheKey, resolution);
      return resolution;
    }
    function toVercelCliInvocation(resolution) {
      return {
        command: resolution.command,
        commandArgs: resolution.commandArgs,
        source: resolution.source
      };
    }
    function clearVercelCliLookupCache2() {
      cliInvocationCache.clear();
    }
    function clearCachedCliInvocation(cwd, pathValue, localBin = true) {
      cliInvocationCache.delete(getCliInvocationCacheKey(cwd, pathValue, localBin));
    }
    async function resolveCliInvocation(cwd, pathValue, localBin) {
      const localBinSearch = await getLocalBinSearch(cwd);
      const trustedLocalBins = localBin ? localBinSearch : { directories: [], diagnostics: localBinSearch.diagnostics };
      const diagnostics = {
        localBinSearch: localBinSearch.diagnostics,
        skippedLocalBins: []
      };
      let resolvedPath = (0, import_envpath.prependPathEntries)(
        pathValue,
        trustedLocalBins.directories
      );
      if (!localBin) {
        const stripped = await stripCheckoutPathEntries(
          cwd,
          pathValue,
          localBinSearch.diagnostics
        );
        resolvedPath = stripped.pathValue;
        for (const skipped of stripped.skippedEntries) {
          recordSkippedLocalBin(diagnostics, skipped.directory, skipped.reason);
        }
      }
      for (const command of getVercelCommandNames()) {
        const resolvedCommand = await findCommandInPath(
          command,
          resolvedPath,
          cwd,
          trustedLocalBins,
          diagnostics
        );
        if (!resolvedCommand) {
          continue;
        }
        if ((0, import_fsutils.isNodeScript)(resolvedCommand.realPath)) {
          return {
            found: true,
            command: process.execPath,
            commandArgs: [resolvedCommand.realPath],
            source: resolvedCommand.source,
            diagnostics
          };
        }
        return {
          found: true,
          command: resolvedCommand.realPath,
          commandArgs: [],
          source: resolvedCommand.source,
          diagnostics
        };
      }
      return { found: false, diagnostics };
    }
    async function findCommandInPath(command, pathValue, cwd, localBinSearch, diagnostics) {
      for (const directory of (0, import_envpath.splitPath)(pathValue)) {
        const candidate = getPathCommandCandidate(directory, command, cwd);
        try {
          const canAccess = await canAccessCommandCandidate(
            candidate,
            localBinSearch,
            diagnostics
          );
          if (canAccess) {
            const resolvedCommand = await resolveCommandCandidate(
              command,
              candidate,
              localBinSearch,
              diagnostics
            );
            if (resolvedCommand) {
              return resolvedCommand;
            }
          }
        } catch {
        }
      }
      return null;
    }
    function getPathCommandCandidate(directory, command, cwd) {
      const candidateDirectory = import_node_path.default.isAbsolute(directory) ? directory : import_node_path.default.resolve(cwd, directory);
      return import_node_path.default.join(candidateDirectory, command);
    }
    async function canAccessCommandCandidate(candidate, localBinSearch, diagnostics) {
      try {
        await (0, import_promises.access)(
          candidate,
          process.platform === "win32" ? import_promises.constants.F_OK : import_promises.constants.F_OK | import_promises.constants.X_OK
        );
        return true;
      } catch (error) {
        if (!(0, import_errutils.isMissingPathError)(error)) {
          await recordInaccessibleLocalBinCandidate(
            candidate,
            error,
            localBinSearch,
            diagnostics
          );
        }
        return false;
      }
    }
    async function recordInaccessibleLocalBinCandidate(candidate, error, localBinSearch, diagnostics) {
      const localBinCandidate = await classifyPathLocalBinCandidate(
        candidate,
        localBinSearch.directories
      );
      if (!localBinCandidate) {
        return;
      }
      recordSkippedLocalBin(
        diagnostics,
        candidate,
        "reason" in localBinCandidate ? localBinCandidate.reason : `local bin is not accessible: ${(0, import_errutils.getErrorMessage)(error)}`
      );
    }
    async function resolveCommandCandidate(command, candidate, localBinSearch, diagnostics) {
      if (!(await (0, import_promises.stat)(candidate)).isFile()) {
        return null;
      }
      const realPath = await (0, import_promises.realpath)(candidate);
      const localBinCandidate = await classifyPathLocalBinCandidate(
        candidate,
        localBinSearch.directories
      );
      if (!localBinCandidate) {
        return { realPath, source: "path" };
      }
      if ("reason" in localBinCandidate) {
        recordSkippedLocalBin(diagnostics, candidate, localBinCandidate.reason);
        return null;
      }
      const localPackageBinResult = await getLocalVercelPackageBin(
        command,
        localBinCandidate.directory
      );
      if ("reason" in localPackageBinResult) {
        recordSkippedLocalBin(diagnostics, candidate, localPackageBinResult.reason);
        return null;
      }
      return { realPath: localPackageBinResult.binPath, source: "local-bin" };
    }
    function recordSkippedLocalBin(diagnostics, candidate, reason) {
      diagnostics.skippedLocalBins.push({ candidate, reason });
    }
    function getVercelCommandNames() {
      const commandBases = ["vercel"];
      if (process.platform !== "win32") {
        return commandBases;
      }
      const extensions = [".cmd", ".exe", ""];
      return commandBases.flatMap(
        (command) => extensions.map((extension) => `${command}${extension}`)
      );
    }
    async function getLocalBinSearch(cwd) {
      const searchRoot = await (0, import_fsutils.getCanonicalPath)(import_node_path.default.resolve(cwd));
      const ancestorSearch = await getAncestorDirectorySearch(searchRoot);
      const skippedNodeModules = [];
      const directories = [];
      for (const directory of ancestorSearch.directories) {
        const nodeModulesDirectory = import_node_path.default.join(directory, "node_modules");
        const parentDirectories = ancestorSearch.stopReason === "project-root-marker" ? (0, import_fsutils.getDirectoriesBetween)(ancestorSearch.stoppedAt, directory) : (0, import_fsutils.getDirectoriesBetween)(directory, searchRoot);
        const skippedReason = await (0, import_safety.getSkippedNodeModulesReason)(
          nodeModulesDirectory,
          parentDirectories
        );
        if (skippedReason) {
          skippedNodeModules.push({
            directory: nodeModulesDirectory,
            reason: skippedReason
          });
          continue;
        }
        directories.push(import_node_path.default.join(nodeModulesDirectory, ".bin"));
      }
      return {
        directories,
        diagnostics: {
          searchRoot,
          stoppedAt: ancestorSearch.stoppedAt,
          stopReason: ancestorSearch.stopReason,
          markerPath: ancestorSearch.markerPath,
          skippedNodeModules
        }
      };
    }
    async function stripCheckoutPathEntries(cwd, pathValue, diagnostics) {
      const checkoutRoot = diagnostics.stopReason === "project-root-marker" ? diagnostics.stoppedAt : diagnostics.searchRoot;
      const entries = [];
      const skippedEntries = [];
      for (const entry of (0, import_envpath.splitPath)(pathValue)) {
        const directory = import_node_path.default.resolve(cwd, entry);
        const canonicalDirectory = await (0, import_fsutils.getCanonicalPath)(directory);
        const reason = getSkippedPathEntryReason(
          entry,
          directory,
          canonicalDirectory,
          checkoutRoot
        );
        if (reason) {
          skippedEntries.push({ directory, reason });
        } else {
          entries.push(entry);
        }
      }
      return { pathValue: entries.join(import_node_path.default.delimiter), skippedEntries };
    }
    function getSkippedPathEntryReason(entry, directory, canonicalDirectory, checkoutRoot) {
      if ((0, import_fsutils.isSubpath)(checkoutRoot, canonicalDirectory)) {
        return "PATH entry is inside the project";
      }
      if (isNodeModulesBin(directory) || isNodeModulesBin(canonicalDirectory)) {
        return "PATH entry is a node_modules/.bin directory";
      }
      if (!import_node_path.default.isAbsolute(entry)) {
        return "PATH entry is relative";
      }
      return null;
    }
    function isNodeModulesBin(directory) {
      return import_node_path.default.basename(directory) === ".bin" && import_node_path.default.basename(import_node_path.default.dirname(directory)) === "node_modules";
    }
    async function getAncestorDirectorySearch(cwd) {
      const directories = [];
      let current = import_node_path.default.resolve(cwd);
      while (true) {
        directories.push(current);
        const marker = await getProjectRootMarker(current);
        if (marker) {
          return {
            directories,
            stoppedAt: current,
            stopReason: "project-root-marker",
            markerPath: marker.path
          };
        }
        const parent = import_node_path.default.dirname(current);
        if (parent === current) {
          return {
            directories,
            stoppedAt: current,
            stopReason: "filesystem-root"
          };
        }
        current = parent;
      }
    }
    async function getProjectRootMarker(directory) {
      const gitPath = import_node_path.default.join(directory, ".git");
      try {
        await (0, import_promises.stat)(gitPath);
        return { path: gitPath };
      } catch {
      }
      return null;
    }
    async function getLocalBinDirectory(filePath, localBinDirectories) {
      const resolvedFilePath = import_node_path.default.resolve(filePath);
      let canonicalFilePath = resolvedFilePath;
      try {
        canonicalFilePath = import_node_path.default.join(
          await (0, import_promises.realpath)(import_node_path.default.dirname(resolvedFilePath)),
          import_node_path.default.basename(resolvedFilePath)
        );
      } catch {
      }
      for (let localBinDirectory of localBinDirectories) {
        try {
          localBinDirectory = await (0, import_promises.realpath)(localBinDirectory);
        } catch {
        }
        if (canonicalFilePath.startsWith(`${localBinDirectory}${import_node_path.default.sep}`)) {
          return localBinDirectory;
        }
      }
      return null;
    }
    async function getNodeModulesBinDirectory(filePath) {
      const candidateDirectory = import_node_path.default.resolve(import_node_path.default.dirname(filePath));
      const directories = [candidateDirectory];
      try {
        const canonicalDirectory = await (0, import_promises.realpath)(candidateDirectory);
        if (!directories.includes(canonicalDirectory)) {
          directories.push(canonicalDirectory);
        }
      } catch {
      }
      for (const directory of directories) {
        if (import_node_path.default.basename(directory) === ".bin" && import_node_path.default.basename(import_node_path.default.dirname(directory)) === "node_modules") {
          return directory;
        }
      }
      return null;
    }
    async function classifyPathLocalBinCandidate(filePath, localBinDirectories) {
      const localBinDirectory = await getLocalBinDirectory(
        filePath,
        localBinDirectories
      );
      if (localBinDirectory) {
        return { directory: localBinDirectory };
      }
      const nodeModulesBinDirectory = await getNodeModulesBinDirectory(filePath);
      if (!nodeModulesBinDirectory) {
        return null;
      }
      const nodeModulesDirectory = import_node_path.default.dirname(nodeModulesBinDirectory);
      const skippedReason = await (0, import_safety.getSkippedNodeModulesReason)(nodeModulesDirectory);
      if (skippedReason) {
        return { reason: `local node_modules is ${skippedReason}` };
      }
      return { reason: "local bin is outside project lookup boundary" };
    }
    async function getLocalVercelPackageBin(command, localBinDirectory) {
      const commandBase = (0, import_fsutils.getCommandBase)(command);
      const nodeModulesDirectory = import_node_path.default.dirname(localBinDirectory);
      if (commandBase !== "vercel" || import_node_path.default.basename(nodeModulesDirectory) !== "node_modules") {
        return { reason: "not a local vercel bin" };
      }
      try {
        const localPackage = await getLocalVercelPackage(nodeModulesDirectory);
        if ("reason" in localPackage) {
          return localPackage;
        }
        const packageJsonResult = await readLocalVercelPackageJson(
          localPackage.realPackageDirectory
        );
        if ("reason" in packageJsonResult) {
          return packageJsonResult;
        }
        localPackage.packageJson = packageJsonResult.packageJson;
        return await getDeclaredLocalVercelPackageBin(localPackage, commandBase);
      } catch (error) {
        return {
          reason: `could not validate local vercel package: ${(0, import_errutils.getErrorMessage)(error)}`
        };
      }
    }
    async function getLocalVercelPackage(nodeModulesDirectory) {
      const packageDirectory = import_node_path.default.join(nodeModulesDirectory, "vercel");
      const realNodeModulesDirectory = await (0, import_promises.realpath)(nodeModulesDirectory);
      const realPackageDirectory = await (0, import_promises.realpath)(packageDirectory);
      if (!(0, import_fsutils.isSubpath)(realNodeModulesDirectory, realPackageDirectory)) {
        return {
          reason: "local vercel package resolves outside local node_modules"
        };
      }
      const unsafePackageDirectoryReason = await (0, import_safety.getUnsafePackageDirectoryReason)(
        realNodeModulesDirectory,
        realPackageDirectory
      );
      if (unsafePackageDirectoryReason) {
        return {
          reason: `local vercel package is unsafe: ${unsafePackageDirectoryReason}`
        };
      }
      return {
        realNodeModulesDirectory,
        realPackageDirectory,
        packageJson: {}
      };
    }
    async function readLocalVercelPackageJson(realPackageDirectory) {
      const packageJsonPath = import_node_path.default.join(realPackageDirectory, "package.json");
      const realPackageJsonPath = await (0, import_promises.realpath)(packageJsonPath);
      if (!(0, import_fsutils.isSubpath)(realPackageDirectory, realPackageJsonPath)) {
        return { reason: "local vercel package.json resolves outside package" };
      }
      const unsafePackageJsonReason = await (0, import_safety.getUnsafePackageFileReason)(
        realPackageDirectory,
        realPackageJsonPath
      );
      if (unsafePackageJsonReason) {
        return {
          reason: `local vercel package.json is unsafe: ${unsafePackageJsonReason}`
        };
      }
      const packageJson = JSON.parse(
        await (0, import_promises.readFile)(realPackageJsonPath, "utf8")
      );
      if (packageJson.name !== "vercel") {
        return {
          reason: 'local vercel package.json does not have name "vercel"'
        };
      }
      return { packageJson };
    }
    async function getDeclaredLocalVercelPackageBin(localPackage, commandBase) {
      const { packageJson, realNodeModulesDirectory, realPackageDirectory } = localPackage;
      const binTarget = getPackageBinTarget(packageJson, commandBase);
      if (!binTarget) {
        return { reason: "local vercel package does not declare bin.vercel" };
      }
      const declaredBinPath = import_node_path.default.resolve(realPackageDirectory, binTarget);
      const realDeclaredBinPath = await (0, import_promises.realpath)(declaredBinPath);
      if (!(0, import_fsutils.isSubpath)(realPackageDirectory, realDeclaredBinPath)) {
        return { reason: "local vercel package bin resolves outside package" };
      }
      const unsafePackageBinReason = await (0, import_safety.getUnsafePackageBinReason)(
        realNodeModulesDirectory,
        realPackageDirectory,
        realDeclaredBinPath
      );
      if (unsafePackageBinReason) {
        return {
          reason: `local vercel package bin is unsafe: ${unsafePackageBinReason}`
        };
      }
      if (process.platform !== "win32" && !(0, import_fsutils.isNodeScript)(realDeclaredBinPath)) {
        try {
          await (0, import_promises.access)(realDeclaredBinPath, import_promises.constants.F_OK | import_promises.constants.X_OK);
        } catch (error) {
          return {
            reason: `local vercel package bin is not executable: ${(0, import_errutils.getErrorMessage)(error)}`
          };
        }
      }
      return { binPath: realDeclaredBinPath };
    }
    function getPackageBinTarget(packageJson, command) {
      const bin = packageJson.bin;
      if (typeof bin === "string") {
        return command === "vercel" ? bin : null;
      }
      if (bin && typeof bin === "object") {
        const target = bin[command];
        if (typeof target === "string") {
          return target;
        }
      }
      return null;
    }
    function getCliInvocationCacheKey(cwd, pathValue, localBin) {
      return `${cwd}\0${pathValue}\0${localBin ? "local-bin" : "path-only"}`;
    }
  }
});

// functions/node_modules/@vercel/cli-exec/dist/exec.js
var require_exec = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/exec.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var exec_exports = {};
    __export2(exec_exports, {
      execVercelCli: () => execVercelCli2
    });
    module2.exports = __toCommonJS2(exec_exports);
    var import_node_path = __toESM2(require("node:path"));
    var import_execa = __toESM2(require_execa());
    var import_envpath = require_envpath();
    var import_errors = require_errors();
    var import_lookup = require_lookup();
    async function execVercelCli2(args, options = {}) {
      const cwd = import_node_path.default.resolve(options.cwd ?? process.cwd());
      await (0, import_errors.assertValidCwd)(cwd);
      const env = mergeExecEnv(options.env);
      const pathValue = (0, import_envpath.getEnvPath)(env);
      const localBin = options.localBin !== false;
      try {
        return await execResolvedVercelCli(
          args,
          options,
          cwd,
          env,
          pathValue,
          localBin
        );
      } catch (error) {
        if (error instanceof import_errors.VercelCliError && error.code === "VERCEL_CLI_NOT_FOUND") {
          (0, import_lookup.clearCachedCliInvocation)(cwd, pathValue, localBin);
          return await execResolvedVercelCli(
            args,
            options,
            cwd,
            env,
            pathValue,
            localBin
          );
        }
        throw error;
      }
    }
    async function execResolvedVercelCli(args, options, cwd, env, pathValue, localBin) {
      const invocation = await resolveInvocationOrThrow(cwd, pathValue, localBin);
      try {
        const execaOptions = {
          input: options.input,
          stdio: options.stdio,
          stdin: options.stdin,
          stdout: options.stdout,
          stderr: options.stderr,
          timeout: options.timeout,
          cwd,
          env: await buildChildEnvPath(cwd, env, localBin),
          windowsHide: true
        };
        if (options.signal) {
          execaOptions.signal = options.signal;
        }
        const { stdout, stderr } = await (0, import_execa.default)(
          invocation.command,
          [...invocation.commandArgs, ...args],
          execaOptions
        );
        return { stdout, stderr, invocation };
      } catch (error) {
        throw (0, import_errors.toVercelCliError)(invocation, error);
      }
    }
    async function resolveInvocationOrThrow(cwd, pathValue, localBin) {
      const resolution = await (0, import_lookup.resolveCachedCliInvocation)(cwd, pathValue, localBin);
      if (!resolution.found) {
        throw new import_errors.VercelCliError({
          code: "VERCEL_CLI_NOT_FOUND",
          message: (0, import_errors.getCliNotFoundMessage)(resolution.diagnostics)
        });
      }
      return (0, import_lookup.toVercelCliInvocation)(resolution);
    }
    function mergeExecEnv(env) {
      if (!env) {
        return process.env;
      }
      return { ...process.env, ...env };
    }
    async function buildChildEnvPath(cwd, env = process.env, localBin = true) {
      const localPath = await buildChildPathValue(cwd, (0, import_envpath.getEnvPath)(env), localBin);
      return (0, import_envpath.setEnvPath)(
        env,
        (0, import_envpath.prependPathEntries)(localPath, [import_node_path.default.dirname(process.execPath)])
      );
    }
    async function buildChildPathValue(cwd, pathValue = "", localBin = true) {
      const localBinSearch = await (0, import_lookup.getLocalBinSearch)(cwd);
      if (localBin) {
        return (0, import_envpath.prependPathEntries)(pathValue, localBinSearch.directories);
      }
      const stripped = await (0, import_lookup.stripCheckoutPathEntries)(
        cwd,
        pathValue,
        localBinSearch.diagnostics
      );
      return stripped.pathValue;
    }
  }
});

// functions/node_modules/@vercel/cli-exec/dist/index.js
var require_dist = __commonJS({
  "functions/node_modules/@vercel/cli-exec/dist/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var src_exports = {};
    __export2(src_exports, {
      VercelCliError: () => import_errors.VercelCliError,
      clearVercelCliLookupCache: () => import_lookup.clearVercelCliLookupCache,
      execVercelCli: () => import_exec.execVercelCli,
      findVercelCli: () => import_lookup.findVercelCli
    });
    module2.exports = __toCommonJS2(src_exports);
    var import_errors = require_errors();
    var import_exec = require_exec();
    var import_lookup = require_lookup();
  }
});

// functions/node_modules/os-paths/src/lib/index.js
var require_lib = __commonJS({
  "functions/node_modules/os-paths/src/lib/index.js"(exports2, module2) {
    "use strict";
    var os = require("os");
    var paths = require("path");
    var isWinOS = /^win/i.test(process.platform);
    function normalize_path(path) {
      return paths.normalize(paths.join(path, "."));
    }
    var base = () => {
      const { env } = process;
      const object = {};
      object.home = () => normalize_path(os.homedir ? os.homedir() : env.HOME);
      object.temp = () => normalize_path(os.tmpdir ? os.tmpdir() : env.TMPDIR || env.TEMP || env.TMP);
      return object;
    };
    var windows = () => {
      const { env } = process;
      const object = {};
      object.home = () => normalize_path(
        os.homedir ? os.homedir() : env.USERPROFILE || paths.join(env.HOMEDRIVE, env.HOMEPATH) || env.HOME
      );
      object.temp = () => normalize_path(
        os.tmpdir ? os.tmpdir() : env.TEMP || env.TMP || paths.join(env.LOCALAPPDATA || env.SystemRoot || env.windir, "Temp")
      );
      return object;
    };
    var _OSPaths = class __OSPaths {
      constructor() {
        const OSPaths = function() {
          return new __OSPaths();
        };
        this._fn = OSPaths;
        const extension = isWinOS ? windows() : base();
        Object.keys(extension).forEach((key) => {
          this._fn[key] = extension[key];
        });
        return this._fn;
      }
    };
    module2.exports = new _OSPaths();
  }
});

// functions/node_modules/xdg-portable/src/lib/index.js
var require_lib2 = __commonJS({
  "functions/node_modules/xdg-portable/src/lib/index.js"(exports2, module2) {
    "use strict";
    var path = require("path");
    var osPaths = require_lib();
    var linux = () => {
      const object = {};
      object.cache = () => process.env.XDG_CACHE_HOME || path.join(osPaths.home() || osPaths.temp(), ".cache");
      object.config = () => process.env.XDG_CONFIG_HOME || path.join(osPaths.home() || osPaths.temp(), ".config");
      object.data = () => process.env.XDG_DATA_HOME || path.join(osPaths.home() || osPaths.temp(), ".local", "share");
      object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
      object.state = () => process.env.XDG_STATE_HOME || path.join(osPaths.home() || osPaths.temp(), ".local", "state");
      return object;
    };
    var macos = () => {
      const object = {};
      object.cache = () => process.env.XDG_CACHE_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Caches");
      object.config = () => process.env.XDG_CONFIG_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Preferences");
      object.data = () => process.env.XDG_DATA_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Application Support");
      object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
      object.state = () => process.env.XDG_STATE_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "State");
      return object;
    };
    var windows = () => {
      const object = {};
      object.cache = () => {
        const localAppData = process.env.LOCALAPPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Local");
        return process.env.XDG_CACHE_HOME || path.join(localAppData, "xdg.cache");
      };
      object.config = () => {
        const appData = process.env.APPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Roaming");
        return process.env.XDG_CONFIG_HOME || path.join(appData, "xdg.config");
      };
      object.data = () => {
        const appData = process.env.APPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Roaming");
        return process.env.XDG_DATA_HOME || path.join(appData, "xdg.data");
      };
      object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
      object.state = () => {
        const localAppData = process.env.LOCALAPPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Local");
        return process.env.XDG_STATE_HOME || path.join(localAppData, "xdg.state");
      };
      return object;
    };
    var _XDGPortable = () => {
      const XDGPortable = function() {
        return _XDGPortable();
      };
      let extension = {};
      if (/^darwin$/i.test(process.platform)) {
        extension = macos();
      } else if (/^win/i.test(process.platform)) {
        extension = windows();
      } else {
        extension = linux();
      }
      extension.configDirs = () => {
        const dirs = [];
        dirs.push(extension.config());
        if (process.env.XDG_CONFIG_DIRS) {
          dirs.push(...process.env.XDG_CONFIG_DIRS.split(path.delimiter));
        }
        return dirs;
      };
      extension.dataDirs = () => {
        const dirs = [];
        dirs.push(extension.data());
        if (process.env.XDG_DATA_DIRS) {
          dirs.push(...process.env.XDG_DATA_DIRS.split(path.delimiter));
        }
        return dirs;
      };
      Object.keys(extension).forEach((key) => {
        XDGPortable[key] = extension[key];
      });
      return XDGPortable;
    };
    module2.exports = _XDGPortable();
  }
});

// functions/node_modules/xdg-app-paths/index.js
var require_xdg_app_paths = __commonJS({
  "functions/node_modules/xdg-app-paths/index.js"(exports2, module2) {
    "use strict";
    var path = require("path");
    var os = require("os");
    var xdg = require_lib2();
    var isWinOS = /^win/i.test(process.platform);
    function _normalizeOptions(options, isolated) {
      options = options || {};
      if (typeof options !== "object") {
        options = { isolated: options };
      }
      options.isolated = options.isolated === void 0 || options.isolated === null ? isolated : options.isolated;
      if (typeof options.isolated !== "boolean") {
        throw new TypeError(`Expected boolean for "isolated" argument, got ${typeof options.isolated}`);
      }
      return options;
    }
    var base = (name, isolated) => {
      const object = {};
      object.cache = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return path.join(xdg.cache(), options.isolated ? name : "");
      };
      object.config = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return path.join(xdg.config(), options.isolated ? name : "");
      };
      object.data = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return path.join(xdg.data(), options.isolated ? name : "");
      };
      object.runtime = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return xdg.runtime() ? path.join(xdg.runtime(), options.isolated ? name : "") : void 0;
      };
      object.state = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return path.join(xdg.state(), options.isolated ? name : "");
      };
      object.configDirs = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return xdg.configDirs().map((s) => path.join(s, options.isolated ? name : ""));
      };
      object.dataDirs = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return xdg.dataDirs().map((s) => path.join(s, options.isolated ? name : ""));
      };
      return object;
    };
    var windows = (name, isolated) => {
      const { env } = process;
      const homedir = os.homedir();
      const tmpdir = os.tmpdir();
      const appData = env.APPDATA || path.join(homedir || tmpdir, "AppData", "Roaming");
      const localAppData = env.LOCALAPPDATA || path.join(homedir || tmpdir, "AppData", "Local");
      const object = {};
      object.cache = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return !options.isolated || env.XDG_CACHE_HOME ? path.join(xdg.cache(), options.isolated ? name : "") : path.join(localAppData, options.isolated ? name : "", "Cache");
      };
      object.config = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        const config = !options.isolated || env.XDG_CONFIG_HOME ? path.join(xdg.config(), options.isolated ? name : "") : path.join(appData, options.isolated ? name : "", "Config");
        return config;
      };
      object.data = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        const data = !options.isolated || env.XDG_DATA_HOME ? path.join(xdg.data(), options.isolated ? name : "") : path.join(appData, options.isolated ? name : "", "Data");
        return data;
      };
      object.runtime = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return xdg.runtime() ? path.join(xdg.runtime(), options.isolated ? name : "") : void 0;
      };
      object.state = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        return !options.isolated || env.XDG_STATE_HOME ? path.join(xdg.state(), options.isolated ? name : "") : path.join(localAppData, options.isolated ? name : "", "State");
      };
      object.configDirs = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        const dirs = [object.config(options)];
        if (env.XDG_CONFIG_DIRS) {
          dirs.push(...env.XDG_CONFIG_DIRS.split(path.delimiter).map((s) => path.join(s, options.isolated ? name : "")));
        }
        return dirs;
      };
      object.dataDirs = (options = { isolated: null }) => {
        options = _normalizeOptions(options, isolated);
        const dirs = [object.data(options)];
        if (env.XDG_DATA_DIRS) {
          dirs.push(...env.XDG_DATA_DIRS.split(path.delimiter).map((s) => path.join(s, options.isolated ? name : "")));
        }
        return dirs;
      };
      return object;
    };
    var _XDGAppPaths = class __XDGAppPaths {
      constructor(options = { name: null, suffix: null, isolated: true }) {
        const XDGAppPaths = function(options2 = { name: null, suffix: null, isolated: true }) {
          return new __XDGAppPaths(options2);
        };
        this._fn = XDGAppPaths;
        options = options || {};
        if (typeof options !== "object") {
          options = { name: options };
        }
        let name = options.name || "";
        if (typeof name !== "string") {
          throw new TypeError(`Expected string for "name" argument, got ${typeof name}`);
        }
        const suffix = options.suffix || "";
        if (typeof suffix !== "string") {
          throw new TypeError(`Expected string for "suffix" argument, got ${typeof suffix}`);
        }
        const isolated = options.isolated === void 0 || options.isolated === null ? true : options.isolated;
        if (typeof isolated !== "boolean") {
          throw new TypeError(`Expected boolean for "isolated" argument, got ${typeof isolated}`);
        }
        if (!name) {
          name = path.parse(process.pkg ? process.execPath : require.main ? require.main.filename : process.argv[0]).name;
        }
        if (suffix) {
          name += suffix;
        }
        this._fn.$name = () => name;
        this._fn.$isolated = () => isolated;
        const extension = isWinOS ? windows(name, isolated) : base(name, isolated);
        Object.keys(extension).forEach((key) => {
          this._fn[key] = extension[key];
        });
        return this._fn;
      }
    };
    module2.exports = new _XDGAppPaths();
  }
});

// functions/node_modules/@vercel/cli-config/dist/paths.js
var require_paths = __commonJS({
  "functions/node_modules/@vercel/cli-config/dist/paths.js"(exports2) {
    "use strict";
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getDataPath = getDataPath;
    exports2.getCachePath = getCachePath;
    exports2.getGlobalPathConfig = getGlobalPathConfig;
    exports2.getConfigFilePath = getConfigFilePath;
    exports2.getAuthConfigFilePath = getAuthConfigFilePath;
    exports2.getDpopAuthConfigFilePath = getDpopAuthConfigFilePath;
    exports2.readGlobalConfigFlag = readGlobalConfigFlag;
    var node_fs_1 = __importDefault(require("node:fs"));
    var node_path_1 = __importDefault(require("node:path"));
    var node_os_1 = require("node:os");
    function isReadableDirectory(targetPath) {
      try {
        return node_fs_1.default.lstatSync(targetPath).isDirectory();
      } catch (_) {
        return false;
      }
    }
    function getAppPaths(appName) {
      const XDGAppPaths = require_xdg_app_paths();
      return XDGAppPaths(appName);
    }
    function getDataDirectories(appName) {
      return getAppPaths(appName).dataDirs();
    }
    function getDataPath() {
      return getDataDirectories("com.vercel.cli")[0];
    }
    function getCachePath() {
      const xdgCacheHome = process.env.XDG_CACHE_HOME;
      if (xdgCacheHome)
        return node_path_1.default.join(xdgCacheHome, "com.vercel.cli");
      return getAppPaths("com.vercel.cli").cache();
    }
    function getLegacyWindowsDataDirectory() {
      if (process.platform !== "win32" || process.env.XDG_DATA_HOME) {
        return void 0;
      }
      const appData = process.env.APPDATA || node_path_1.default.join((0, node_os_1.homedir)(), "AppData", "Roaming");
      return node_path_1.default.join(appData, "xdg.data", "com.vercel.cli");
    }
    function getGlobalPathConfig() {
      const vercelDirectories = getDataDirectories("com.vercel.cli");
      const legacyWindowsDirectory = getLegacyWindowsDataDirectory();
      const possibleConfigPaths = [
        ...vercelDirectories,
        // latest vercel directory
        // config and auth written through xdg-app-paths 5.5 on Windows
        ...legacyWindowsDirectory ? [legacyWindowsDirectory] : [],
        node_path_1.default.join((0, node_os_1.homedir)(), ".now"),
        // legacy config in user's home directory
        ...getDataDirectories("now")
        // legacy XDG directory
      ];
      return possibleConfigPaths.find((configPath) => isReadableDirectory(configPath)) || vercelDirectories[0];
    }
    function getConfigFilePath(configDir) {
      return node_path_1.default.join(configDir, "config.json");
    }
    function getAuthConfigFilePath(configDir) {
      return node_path_1.default.join(configDir, "auth.json");
    }
    function getDpopAuthConfigFilePath(configDir) {
      return node_path_1.default.join(configDir, "credentials.json");
    }
    function readGlobalConfigFlag(configPath, key) {
      try {
        const content = node_fs_1.default.readFileSync(configPath, "utf8").replace(/^\uFEFF/, "");
        const parsed = JSON.parse(content);
        if (parsed && typeof parsed === "object") {
          return parsed[key];
        }
      } catch {
      }
      return void 0;
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/cli-files.js
var require_cli_files = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/cli-files.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var cli_files_exports = {};
    __export2(cli_files_exports, {
      CRED_STORAGE_VALUES: () => CRED_STORAGE_VALUES,
      getConfigFilePath: () => getConfigFilePath,
      getGlobalPathConfig: () => getGlobalPathConfig,
      getLikelyEffectiveCredStorage: () => getLikelyEffectiveCredStorage,
      readGlobalConfigFile: () => readGlobalConfigFile,
      tryReadAuthConfig: () => tryReadAuthConfig,
      writeAuthConfig: () => writeAuthConfig
    });
    module2.exports = __toCommonJS2(cli_files_exports);
    var import_node_fs = __toESM2(require("node:fs"));
    var import_node_path = __toESM2(require("node:path"));
    var cliConfigPaths = require_paths();
    var CRED_STORAGE_VALUES = [
      "auto",
      "file",
      "keyring"
    ];
    var DEFAULT_CRED_STORAGE = "file";
    var TOKEN_STORAGE_ENV = "VERCEL_TOKEN_STORAGE";
    function getGlobalPathConfig() {
      return cliConfigPaths.getGlobalPathConfig();
    }
    function getConfigFilePath(configDir) {
      return cliConfigPaths.getConfigFilePath(configDir);
    }
    var BYTE_ORDER_MARK = String.fromCharCode(65279);
    function readJsonFile(filePath) {
      const content = import_node_fs.default.readFileSync(filePath, "utf8");
      return JSON.parse(
        content.startsWith(BYTE_ORDER_MARK) ? content.slice(1) : content
      );
    }
    function isRecord(value) {
      return typeof value === "object" && value !== null && !Array.isArray(value);
    }
    function isOptionalString(value) {
      return typeof value === "undefined" || typeof value === "string";
    }
    function hasValidTokenFields(value) {
      return isOptionalString(value.token) && isOptionalString(value.refreshToken) && (typeof value.expiresAt === "undefined" || // JSON can hold a number too large for a double, which reads as Infinity.
      typeof value.expiresAt === "number" && Number.isFinite(value.expiresAt));
    }
    function isErrnoException(error) {
      return typeof error === "object" && error !== null && "code" in error;
    }
    function tryReadAuthConfig(configDir) {
      try {
        const value = readJsonFile(cliConfigPaths.getAuthConfigFilePath(configDir));
        return isRecord(value) && hasValidTokenFields(value) ? value : null;
      } catch {
        return null;
      }
    }
    function writeAuthConfig(configDir, authConfig) {
      if (!hasValidTokenFields({ ...authConfig })) {
        throw new TypeError("The login to save has a field of the wrong type.");
      }
      const content = {
        token: authConfig.token,
        refreshToken: authConfig.refreshToken,
        expiresAt: authConfig.expiresAt
      };
      const filePath = cliConfigPaths.getAuthConfigFilePath(configDir);
      const tempFilePath = import_node_path.default.join(
        configDir,
        `.${import_node_path.default.basename(filePath)}.${process.pid}.${Date.now()}.tmp`
      );
      import_node_fs.default.mkdirSync(configDir, { recursive: true });
      try {
        import_node_fs.default.writeFileSync(tempFilePath, `${JSON.stringify(content, null, 2)}
`, {
          encoding: "utf8",
          mode: 384
        });
        import_node_fs.default.renameSync(tempFilePath, filePath);
      } catch (error) {
        try {
          import_node_fs.default.rmSync(tempFilePath, { force: true });
        } catch {
        }
        throw error;
      }
    }
    function readGlobalConfigFile(configPath) {
      const value = readJsonFile(configPath);
      if (!isRecord(value)) {
        throw new TypeError("Expected the CLI config file to hold a JSON object.");
      }
      if (typeof value.dpopLogin !== "undefined" && typeof value.dpopLogin !== "boolean") {
        throw new TypeError(
          `Invalid value for \`dpopLogin\`: ${JSON.stringify(value.dpopLogin)}. Expected a boolean.`
        );
      }
      return value;
    }
    function parseCredStorage(value, source) {
      if (typeof value === "undefined") {
        return void 0;
      }
      if (CRED_STORAGE_VALUES.includes(value)) {
        return value;
      }
      throw new Error(
        `Invalid value for \`${source}\`: ${JSON.stringify(value)}. Expected one of: ${CRED_STORAGE_VALUES.map((storage) => JSON.stringify(storage)).join(", ")}.`
      );
    }
    function hasUsableTokenData(authConfig) {
      return Boolean(authConfig?.token || authConfig?.refreshToken);
    }
    function getLikelyEffectiveCredStorage(configDir) {
      let credStorage = parseCredStorage(
        process.env[TOKEN_STORAGE_ENV],
        TOKEN_STORAGE_ENV
      );
      if (typeof process.env[TOKEN_STORAGE_ENV] === "undefined") {
        try {
          credStorage = parseCredStorage(
            readGlobalConfigFile(getConfigFilePath(configDir)).credStorage,
            "credStorage"
          );
        } catch (error) {
          if (!(isErrnoException(error) && error.code === "ENOENT")) {
            throw error;
          }
        }
      }
      if (credStorage === "keyring") {
        return "keyring";
      }
      if (credStorage !== "auto") {
        return DEFAULT_CRED_STORAGE;
      }
      return hasUsableTokenData(tryReadAuthConfig(configDir)) ? "file" : "keyring";
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/token-io.js
var require_token_io = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/token-io.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var token_io_exports = {};
    __export2(token_io_exports, {
      findRootDir: () => findRootDir,
      getUserDataDir: () => getUserDataDir
    });
    module2.exports = __toCommonJS2(token_io_exports);
    var import_path = __toESM2(require("path"));
    var import_fs = __toESM2(require("fs"));
    var import_os = __toESM2(require("os"));
    var import_token_error = require_token_error();
    function findRootDir() {
      try {
        let dir = process.cwd();
        while (dir !== import_path.default.dirname(dir)) {
          const pkgPath = import_path.default.join(dir, ".vercel");
          if (import_fs.default.existsSync(pkgPath)) {
            return dir;
          }
          dir = import_path.default.dirname(dir);
        }
      } catch (_e) {
        throw new import_token_error.VercelOidcTokenError(
          "Token refresh only supported in node server environments"
        );
      }
      return null;
    }
    function getUserDataDir() {
      if (process.env.XDG_DATA_HOME) {
        return process.env.XDG_DATA_HOME;
      }
      switch (import_os.default.platform()) {
        case "darwin":
          return import_path.default.join(import_os.default.homedir(), "Library/Application Support");
        case "linux":
          return import_path.default.join(import_os.default.homedir(), ".local/share");
        case "win32":
          if (process.env.LOCALAPPDATA) {
            return process.env.LOCALAPPDATA;
          }
          return null;
        default:
          return null;
      }
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/oauth.js
var require_oauth = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/oauth.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var oauth_exports = {};
    __export2(oauth_exports, {
      processTokenResponse: () => processTokenResponse,
      refreshTokenRequest: () => refreshTokenRequest
    });
    module2.exports = __toCommonJS2(oauth_exports);
    var import_os = require("os");
    var VERCEL_ISSUER = "https://vercel.com";
    var VERCEL_CLI_CLIENT_ID = "cl_HYyOPBNtFMfHhaUn9L4QPfTZz6TP47bp";
    var userAgent = `@vercel/oidc node-${process.version} ${(0, import_os.platform)()} (${(0, import_os.arch)()}) ${(0, import_os.hostname)()}`;
    var _tokenEndpoint = null;
    async function getTokenEndpoint() {
      if (_tokenEndpoint) {
        return _tokenEndpoint;
      }
      const discoveryUrl = `${VERCEL_ISSUER}/.well-known/openid-configuration`;
      const response = await fetch(discoveryUrl, {
        headers: { "user-agent": userAgent }
      });
      if (!response.ok) {
        throw new Error("Failed to discover OAuth endpoints");
      }
      const metadata = await response.json();
      if (!metadata || typeof metadata.token_endpoint !== "string") {
        throw new Error("Invalid OAuth discovery response");
      }
      const endpoint = metadata.token_endpoint;
      _tokenEndpoint = endpoint;
      return endpoint;
    }
    async function refreshTokenRequest(options) {
      const tokenEndpoint = await getTokenEndpoint();
      return await fetch(tokenEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "user-agent": userAgent
        },
        body: new URLSearchParams({
          client_id: VERCEL_CLI_CLIENT_ID,
          grant_type: "refresh_token",
          ...options
        })
      });
    }
    async function processTokenResponse(response) {
      const json = await response.json();
      if (!response.ok) {
        const errorMsg = typeof json === "object" && json && "error" in json ? String(json.error) : "Token refresh failed";
        return [new Error(errorMsg)];
      }
      if (typeof json !== "object" || json === null) {
        return [new Error("Invalid token response")];
      }
      if (typeof json.access_token !== "string") {
        return [new Error("Missing access_token in response")];
      }
      if (json.token_type !== "Bearer") {
        return [new Error("Invalid token_type in response")];
      }
      if (typeof json.expires_in !== "number") {
        return [new Error("Missing expires_in in response")];
      }
      return [null, json];
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/auth-errors.js
var require_auth_errors = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/auth-errors.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var auth_errors_exports = {};
    __export2(auth_errors_exports, {
      AccessTokenMissingError: () => AccessTokenMissingError2,
      RefreshAccessTokenFailedError: () => RefreshAccessTokenFailedError2,
      VercelAppTokenError: () => VercelAppTokenError2
    });
    module2.exports = __toCommonJS2(auth_errors_exports);
    var AccessTokenMissingError2 = class extends Error {
      constructor() {
        super(
          "No authentication found. Please log in with the Vercel CLI (vercel login)."
        );
        this.name = "AccessTokenMissingError";
      }
    };
    var RefreshAccessTokenFailedError2 = class extends Error {
      constructor(cause) {
        super("Failed to refresh authentication token.");
        this.name = "RefreshAccessTokenFailedError";
        if (cause !== void 0) {
          this.cause = cause;
        }
      }
    };
    var VercelAppTokenError2 = class extends Error {
      constructor(message, options = {}) {
        super(message);
        this.name = "VercelAppTokenError";
        this.code = options.code;
        this.status = options.status;
        this.retryAfterMs = options.retryAfterMs;
      }
    };
  }
});

// functions/node_modules/@vercel/oidc/dist/token-util.js
var require_token_util = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/token-util.js"(exports2, module2) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var token_util_exports = {};
    __export2(token_util_exports, {
      assertVercelOidcTokenResponse: () => assertVercelOidcTokenResponse,
      findProjectInfo: () => findProjectInfo,
      getTokenPayload: () => getTokenPayload,
      getVercelOidcToken: () => getVercelOidcToken3,
      getVercelOidcTokenFromCli: () => getVercelOidcTokenFromCli,
      getVercelToken: () => getVercelToken2,
      isExpired: () => isExpired,
      loadToken: () => loadToken,
      saveToken: () => saveToken
    });
    module2.exports = __toCommonJS2(token_util_exports);
    var path = __toESM2(require("path"));
    var fs = __toESM2(require("fs"));
    var import_cli_exec = require_dist();
    var import_cli_files = require_cli_files();
    var import_token_error = require_token_error();
    var import_token_io = require_token_io();
    var import_oauth = require_oauth();
    var import_auth_errors = require_auth_errors();
    async function getVercelToken2(options) {
      const configDir = (0, import_cli_files.getGlobalPathConfig)();
      const authConfig = (0, import_cli_files.tryReadAuthConfig)(configDir);
      if (!authConfig || !authConfig.token && !authConfig.refreshToken) {
        throw new import_auth_errors.AccessTokenMissingError();
      }
      if (isValidAccessToken(authConfig, options?.expirationBufferMs)) {
        return authConfig.token;
      }
      if (!authConfig.refreshToken) {
        (0, import_cli_files.writeAuthConfig)(configDir, {});
        throw new import_auth_errors.RefreshAccessTokenFailedError("No refresh token available");
      }
      try {
        const tokenResponse = await (0, import_oauth.refreshTokenRequest)({
          refresh_token: authConfig.refreshToken
        });
        const [tokensError, tokens] = await (0, import_oauth.processTokenResponse)(tokenResponse);
        if (tokensError || !tokens) {
          (0, import_cli_files.writeAuthConfig)(configDir, {});
          throw new import_auth_errors.RefreshAccessTokenFailedError(tokensError);
        }
        const updatedConfig = {
          token: tokens.access_token,
          expiresAt: Math.floor(Date.now() / 1e3) + tokens.expires_in,
          refreshToken: tokens.refresh_token || authConfig.refreshToken
        };
        (0, import_cli_files.writeAuthConfig)(configDir, updatedConfig);
        return updatedConfig.token;
      } catch (error) {
        (0, import_cli_files.writeAuthConfig)(configDir, {});
        if (error instanceof import_auth_errors.AccessTokenMissingError || error instanceof import_auth_errors.RefreshAccessTokenFailedError) {
          throw error;
        }
        throw new import_auth_errors.RefreshAccessTokenFailedError(error);
      }
    }
    function isValidAccessToken(authConfig, expirationBufferMs = 0) {
      if (!authConfig.token)
        return false;
      if (typeof authConfig.expiresAt !== "number")
        return true;
      const nowInSeconds = Math.floor(Date.now() / 1e3);
      const bufferInSeconds = expirationBufferMs / 1e3;
      return authConfig.expiresAt >= nowInSeconds + bufferInSeconds;
    }
    var CLI_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
    function assertCliId(value, kind) {
      if (!CLI_ID_PATTERN.test(value)) {
        throw new import_token_error.VercelOidcTokenError(
          `Failed to refresh OIDC token: ${JSON.stringify(value)} is not a valid ${kind} ID or name. Try re-linking your project with \`vc link\``
        );
      }
    }
    async function getVercelOidcTokenFromCli(projectId, teamId) {
      assertCliId(projectId, "project");
      if (teamId) {
        assertCliId(teamId, "team");
      }
      const args = ["project", "token", projectId, "--format=json"];
      if (teamId) {
        args.push("--scope", teamId);
      }
      try {
        const { stdout } = await (0, import_cli_exec.execVercelCli)(args, { localBin: false });
        let parsedOutput;
        if (typeof stdout !== "string") {
          throw new import_token_error.VercelOidcTokenError(
            "Failed to refresh OIDC token: `vercel project token` did not return stdout"
          );
        }
        try {
          parsedOutput = JSON.parse(stdout);
        } catch {
          throw new import_token_error.VercelOidcTokenError(
            "Failed to refresh OIDC token: `vercel project token` returned invalid JSON: " + stdout
          );
        }
        assertVercelOidcTokenResponse(parsedOutput);
        return parsedOutput;
      } catch (error) {
        if (error instanceof import_token_error.VercelOidcTokenError) {
          throw error;
        }
        let message = error instanceof Error ? error.message : "";
        const stderr = error instanceof import_cli_exec.VercelCliError ? error.stderr?.trim() : void 0;
        if (stderr && !message.includes(stderr)) {
          message = `${message}
${stderr}`.trim();
        }
        throw new import_token_error.VercelOidcTokenError(
          message ? `Failed to refresh OIDC token with the Vercel CLI: ${message}` : "Failed to refresh OIDC token with the Vercel CLI",
          error
        );
      }
    }
    async function getVercelOidcToken3(authToken, projectId, teamId) {
      const url = `https://api.vercel.com/v1/projects/${projectId}/token?source=vercel-oidc-refresh${teamId ? `&teamId=${teamId}` : ""}`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      if (!res.ok) {
        throw new import_token_error.VercelOidcTokenError(
          `Failed to refresh OIDC token: ${res.statusText}`
        );
      }
      const tokenRes = await res.json();
      assertVercelOidcTokenResponse(tokenRes);
      return tokenRes;
    }
    function assertVercelOidcTokenResponse(res) {
      if (!res || typeof res !== "object") {
        throw new TypeError("Vercel OIDC token is malformed. Expected an object.");
      }
      if (!("token" in res) || typeof res.token !== "string") {
        throw new TypeError(
          "Vercel OIDC token is malformed. Expected a string-valued token property."
        );
      }
    }
    function findProjectInfo() {
      const dir = (0, import_token_io.findRootDir)();
      if (!dir) {
        throw new import_token_error.VercelOidcTokenError(
          "Unable to find project root directory. Have you linked your project with `vc link?`"
        );
      }
      const prjPath = path.join(dir, ".vercel", "project.json");
      if (!fs.existsSync(prjPath)) {
        throw new import_token_error.VercelOidcTokenError(
          "project.json not found, have you linked your project with `vc link?`"
        );
      }
      const prj = JSON.parse(fs.readFileSync(prjPath, "utf8"));
      if (typeof prj.projectId !== "string" && typeof prj.orgId !== "string") {
        throw new TypeError(
          "Expected a string-valued projectId property. Try running `vc link` to re-link your project."
        );
      }
      return { projectId: prj.projectId, teamId: prj.orgId };
    }
    function getTokenCachePath(dir, projectId) {
      assertCliId(projectId, "project");
      return path.join(dir, "com.vercel.token", `${projectId}.json`);
    }
    function saveToken(token, projectId) {
      const dir = (0, import_token_io.getUserDataDir)();
      if (!dir) {
        throw new import_token_error.VercelOidcTokenError(
          "Unable to find user data directory. Please reach out to Vercel support."
        );
      }
      const tokenPath = getTokenCachePath(dir, projectId);
      const tokenJson = JSON.stringify(token);
      fs.mkdirSync(path.dirname(tokenPath), { mode: 504, recursive: true });
      fs.writeFileSync(tokenPath, tokenJson);
      fs.chmodSync(tokenPath, 432);
      return;
    }
    function loadToken(projectId) {
      const dir = (0, import_token_io.getUserDataDir)();
      if (!dir) {
        throw new import_token_error.VercelOidcTokenError(
          "Unable to find user data directory. Please reach out to Vercel support."
        );
      }
      const tokenPath = getTokenCachePath(dir, projectId);
      if (!fs.existsSync(tokenPath)) {
        return null;
      }
      const token = JSON.parse(fs.readFileSync(tokenPath, "utf8"));
      assertVercelOidcTokenResponse(token);
      return token;
    }
    function getTokenPayload(token) {
      const tokenParts = token.split(".");
      if (tokenParts.length !== 3) {
        throw new import_token_error.VercelOidcTokenError("Invalid token.");
      }
      const base64 = tokenParts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64.padEnd(
        base64.length + (4 - base64.length % 4) % 4,
        "="
      );
      return JSON.parse(Buffer.from(padded, "base64").toString("utf8"));
    }
    function isExpired(token, bufferMs = 0) {
      return token.exp * 1e3 < Date.now() + bufferMs;
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/token.js
var require_token = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/token.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var token_exports = {};
    __export2(token_exports, {
      refreshToken: () => refreshToken
    });
    module2.exports = __toCommonJS2(token_exports);
    var import_cli_files = require_cli_files();
    var import_cli_exec = require_dist();
    var import_token_error = require_token_error();
    var import_token_util = require_token_util();
    async function refreshToken(options) {
      let projectId = options?.project;
      let teamId = options?.team;
      if (!projectId && !teamId) {
        const projectInfo = (0, import_token_util.findProjectInfo)();
        projectId = projectInfo.projectId;
        teamId = projectInfo.teamId;
      } else if (!projectId || !teamId) {
        const projectInfo = (0, import_token_util.findProjectInfo)();
        projectId = projectId ?? projectInfo.projectId;
        teamId = teamId ?? projectInfo.teamId;
      }
      if (!projectId) {
        throw new import_token_error.VercelOidcTokenError(
          "Failed to refresh OIDC token: No project specified. Try re-linking your project with `vc link`"
        );
      }
      let maybeToken = (0, import_token_util.loadToken)(projectId);
      if (!maybeToken || (0, import_token_util.isExpired)((0, import_token_util.getTokenPayload)(maybeToken.token), options?.expirationBufferMs)) {
        try {
          maybeToken = await (0, import_token_util.getVercelOidcTokenFromCli)(projectId, teamId);
        } catch (error) {
          if (!isCliCompatibilityFailure(error) || requiresCliLogin()) {
            throw error;
          }
          const authToken = await (0, import_token_util.getVercelToken)({
            expirationBufferMs: options?.expirationBufferMs
          });
          maybeToken = await (0, import_token_util.getVercelOidcToken)(authToken, projectId, teamId);
        }
        if (!maybeToken) {
          throw new import_token_error.VercelOidcTokenError("Failed to refresh OIDC token");
        }
        (0, import_token_util.saveToken)(maybeToken, projectId);
      }
      process.env.VERCEL_OIDC_TOKEN = maybeToken.token;
      return;
    }
    function isCliCompatibilityFailure(error) {
      return error instanceof import_token_error.VercelOidcTokenError && error.cause instanceof import_cli_exec.VercelCliError && (error.cause.code === "VERCEL_CLI_NOT_FOUND" || error.cause.code === "VERCEL_CLI_ERRORED");
    }
    function requiresCliLogin() {
      const configDir = (0, import_cli_files.getGlobalPathConfig)();
      if (process.env.__VERCEL_FF_DPOP === "1" || (0, import_cli_files.getLikelyEffectiveCredStorage)(configDir) === "keyring") {
        return true;
      }
      if (process.env.__VERCEL_FF_DPOP === "0") {
        return false;
      }
      try {
        return (0, import_cli_files.readGlobalConfigFile)((0, import_cli_files.getConfigFilePath)(configDir)).dpopLogin === true;
      } catch (error) {
        if (error.code === "ENOENT") {
          return false;
        }
        throw error;
      }
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/get-vercel-oidc-token-with-refresh.js
var require_get_vercel_oidc_token_with_refresh = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/get-vercel-oidc-token-with-refresh.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var get_vercel_oidc_token_with_refresh_exports = {};
    __export2(get_vercel_oidc_token_with_refresh_exports, {
      getVercelOidcToken: () => getVercelOidcToken3
    });
    module2.exports = __toCommonJS2(get_vercel_oidc_token_with_refresh_exports);
    var import_promises = require("node:fs/promises");
    var import_exchange_vercel_oidc_token = require_exchange_vercel_oidc_token();
    var import_get_context = require_get_context2();
    var import_get_vercel_oidc_token_sync = require_get_vercel_oidc_token_sync();
    var import_token_error = require_token_error();
    async function getVercelOidcToken3(options) {
      let token = "";
      let err;
      const tokenFromFile = (0, import_get_context.getContext)().headers?.["x-vercel-oidc-token"] ? null : await tryOidcTokenFromFile();
      try {
        token = tokenFromFile ?? (0, import_get_vercel_oidc_token_sync.getVercelOidcTokenSync)();
      } catch (error) {
        err = error;
      }
      try {
        const [{ getTokenPayload, isExpired }, { refreshToken }] = await Promise.all([
          await Promise.resolve().then(() => __toESM(require_token_util())),
          await Promise.resolve().then(() => __toESM(require_token()))
        ]);
        if (!token || isExpired(getTokenPayload(token), options?.expirationBufferMs)) {
          await refreshToken(options);
          token = (0, import_get_vercel_oidc_token_sync.getVercelOidcTokenSync)();
        }
      } catch (error) {
        let message = err instanceof Error ? err.message : "";
        if (error instanceof Error) {
          message = `${message}
${error.message}`;
        }
        if (message) {
          throw new import_token_error.VercelOidcTokenError(message);
        }
        throw error;
      }
      if (options?.audience) {
        token = await (0, import_exchange_vercel_oidc_token.exchangePlatformVercelOidcToken)({
          token,
          audience: options.audience,
          jti: options.jti,
          skipCache: options.skipCache,
          signal: options.signal,
          expirationBufferMs: options.expirationBufferMs
        });
      }
      return token;
    }
    async function tryOidcTokenFromFile() {
      const tokenFile = process.env.VERCEL_OIDC_TOKEN_FILE;
      if (!tokenFile) {
        return null;
      }
      const token = (await (0, import_promises.readFile)(tokenFile, "utf8")).trim();
      if (!token) {
        throw new import_token_error.VercelOidcTokenError(
          `The Vercel OIDC token file is empty: ${tokenFile}`
        );
      }
      return token;
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/create-vercel-app-token-provider.js
var require_create_vercel_app_token_provider = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/create-vercel-app-token-provider.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var create_vercel_app_token_provider_exports = {};
    __export2(create_vercel_app_token_provider_exports, {
      createVercelAppAuthHeaders: () => createVercelAppAuthHeaders2,
      createVercelAppTokenProvider: () => createVercelAppTokenProvider2
    });
    module2.exports = __toCommonJS2(create_vercel_app_token_provider_exports);
    var import_auth_errors = require_auth_errors();
    var import_until_aborted = require_until_aborted();
    var import_version = require_version();
    var TOKEN_ENDPOINT = "https://api.vercel.com/login/oauth/token";
    var OIDC_BEARER_ASSERTION_TYPE = "urn:vercel:params:oauth:client-assertion-type:oidc-bearer";
    var DEFAULT_EXPIRATION_BUFFER_MS = 6e4;
    var REQUEST_TIMEOUT_MS = 3e4;
    var RETRY_DELAY_MS = 5e3;
    var MAX_RETRY_DELAY_MS = 3e4;
    var MAX_RETRY_AFTER_MS = 3e5;
    function createVercelAppTokenProvider2(options) {
      const { clientId, teamId } = options;
      if (!clientId) {
        throw new TypeError("`clientId` is required.");
      }
      if (options.oidcToken === void 0 === (options.clientSecret === void 0)) {
        throw new TypeError("Pass exactly one of `oidcToken` or `clientSecret`.");
      }
      if (options.clientSecret !== void 0 && !options.clientSecret) {
        throw new TypeError("`clientSecret` must not be empty.");
      }
      if (options.oidcToken === "") {
        throw new TypeError("`oidcToken` must not be empty.");
      }
      const bufferMs = options.expirationBufferMs ?? DEFAULT_EXPIRATION_BUFFER_MS;
      if (!(bufferMs >= 0)) {
        throw new TypeError("`expirationBufferMs` must be 0 or more.");
      }
      let cached;
      let pending;
      let failure;
      let failures = 0;
      async function getNewToken() {
        try {
          const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
          const auth = options.clientSecret !== void 0 ? { clientSecret: options.clientSecret } : {
            oidcToken: await (0, import_until_aborted.untilAborted)(
              readOidcToken(options.oidcToken),
              signal
            )
          };
          const requestedAt = Date.now();
          const { accessToken, expiresIn } = await requestVercelAppToken({
            clientId,
            teamId: teamId || ("oidcToken" in auth ? getOwnerId(auth.oidcToken) : void 0),
            auth,
            signal
          });
          const lifetimeMs = expiresIn * 1e3;
          const expiresAt = requestedAt + lifetimeMs;
          const refreshMs = Math.min(bufferMs, lifetimeMs / 2);
          cached = {
            token: accessToken,
            expiresAt,
            refreshAt: expiresAt - refreshMs,
            waitAt: expiresAt - refreshMs / 2
          };
          failure = void 0;
          failures = 0;
          return accessToken;
        } catch (error) {
          failures += 1;
          failure = {
            error,
            retryAt: Date.now() + getRetryDelayMs(failures, error)
          };
          if (cached !== void 0 && Date.now() < cached.expiresAt) {
            return cached.token;
          }
          throw error;
        }
      }
      return () => {
        const now = Date.now();
        if (cached !== void 0 && now < cached.refreshAt) {
          return Promise.resolve(cached.token);
        }
        const validToken = cached !== void 0 && now < cached.expiresAt ? cached.token : void 0;
        if (pending === void 0 && failure !== void 0 && now < failure.retryAt) {
          return validToken !== void 0 ? Promise.resolve(validToken) : Promise.reject(failure.error);
        }
        if (pending === void 0) {
          pending = getNewToken().finally(() => {
            pending = void 0;
          });
          pending.catch(() => {
          });
        }
        if (cached === void 0 || now >= cached.expiresAt) {
          return pending;
        }
        if (now < cached.waitAt) {
          return Promise.resolve(cached.token);
        }
        return waitAtMost(pending, (cached.expiresAt - now) / 2, cached.token);
      };
    }
    function createVercelAppAuthHeaders2(options) {
      const getVercelAppToken = createVercelAppTokenProvider2(options);
      return async () => ({
        authorization: `Bearer ${await getVercelAppToken()}`
      });
    }
    function getRetryDelayMs(failures, error) {
      const backoffMs = Math.min(RETRY_DELAY_MS * 2 ** (failures - 1), MAX_RETRY_DELAY_MS) * (0.5 + Math.random());
      const retryAfterMs = error instanceof import_auth_errors.VercelAppTokenError && error.retryAfterMs !== void 0 ? Math.min(error.retryAfterMs, MAX_RETRY_AFTER_MS) : 0;
      return Math.max(backoffMs, retryAfterMs);
    }
    function parseRetryAfterMs(value) {
      if (value === null || !value.trim()) {
        return void 0;
      }
      const seconds = Number(value);
      if (Number.isFinite(seconds)) {
        return Math.max(0, seconds * 1e3);
      }
      const date = Date.parse(value);
      return Number.isNaN(date) ? void 0 : Math.max(0, date - Date.now());
    }
    var VERCEL_OIDC_ISSUER = "https://oidc.vercel.com";
    function getOwnerId(oidcToken) {
      const payload = oidcToken.split(".")[1];
      if (!payload) {
        return void 0;
      }
      try {
        const claims = asRecord(
          JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")))
        );
        const iss = asString(claims?.iss);
        if (iss !== VERCEL_OIDC_ISSUER && !iss?.startsWith(`${VERCEL_OIDC_ISSUER}/`)) {
          return void 0;
        }
        const ownerId = asString(claims?.owner_id);
        return ownerId?.startsWith("team_") ? ownerId : void 0;
      } catch {
        return void 0;
      }
    }
    function waitAtMost(promise, ms, fallback) {
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => resolve(fallback), ms);
        promise.then(
          (value) => {
            clearTimeout(timer);
            resolve(value);
          },
          (error) => {
            clearTimeout(timer);
            reject(error);
          }
        );
      });
    }
    async function readOidcToken(oidcToken) {
      const token = typeof oidcToken === "function" ? await oidcToken() : oidcToken;
      if (typeof token !== "string" || !token.trim()) {
        throw new import_auth_errors.VercelAppTokenError("The OIDC token is empty.");
      }
      return token.trim();
    }
    async function requestVercelAppToken({
      clientId,
      teamId,
      auth,
      signal
    }) {
      const form = new URLSearchParams({
        grant_type: "client_credentials",
        client_id: clientId
      });
      if ("clientSecret" in auth) {
        form.set("client_secret", auth.clientSecret);
      } else {
        form.set("client_assertion_type", OIDC_BEARER_ASSERTION_TYPE);
        form.set("client_assertion", auth.oidcToken);
      }
      if (teamId) {
        form.set("team_id", teamId);
      }
      const response = await fetch(TOKEN_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
          "User-Agent": `@vercel/oidc@${import_version.version}`
        },
        body: form,
        signal
      });
      let data;
      try {
        data = await response.json();
      } catch (error) {
        if (response.ok && !(error instanceof SyntaxError)) {
          throw error;
        }
        data = void 0;
      }
      if (!response.ok) {
        throw createErrorFromResponse(response, data);
      }
      if (!data || typeof data !== "object") {
        throw new import_auth_errors.VercelAppTokenError(
          "Failed to get a Vercel App token: response was not a JSON object",
          { status: response.status }
        );
      }
      const body = data;
      if (typeof body.access_token !== "string" || !body.access_token) {
        throw new import_auth_errors.VercelAppTokenError(
          "Failed to get a Vercel App token: response did not contain an access token",
          { status: response.status }
        );
      }
      if (typeof body.token_type !== "string" || body.token_type.toLowerCase() !== "bearer") {
        throw new import_auth_errors.VercelAppTokenError(
          "Failed to get a Vercel App token: response did not contain a Bearer token",
          { status: response.status }
        );
      }
      const expiresIn = typeof body.expires_in === "number" && Number.isFinite(body.expires_in) && body.expires_in > 0 ? body.expires_in : 0;
      return { accessToken: body.access_token, expiresIn };
    }
    function createErrorFromResponse(response, data) {
      const body = asRecord(data);
      const apiError = asRecord(body?.error);
      const code = asString(body?.error) ?? asString(apiError?.code);
      const description = asString(body?.error_description) ?? asString(apiError?.message);
      const reason = [code, description].filter(Boolean).join(": ") || response.statusText || "unknown error";
      return new import_auth_errors.VercelAppTokenError(
        `Failed to get a Vercel App token (HTTP ${response.status}): ${reason}`,
        {
          code,
          status: response.status,
          retryAfterMs: parseRetryAfterMs(response.headers.get("retry-after"))
        }
      );
    }
    function asRecord(value) {
      return value && typeof value === "object" ? value : void 0;
    }
    function asString(value) {
      return typeof value === "string" ? value : void 0;
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/oidc-token-file.js
var require_oidc_token_file = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/oidc-token-file.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var oidc_token_file_exports = {};
    __export2(oidc_token_file_exports, {
      oidcTokenFromFile: () => oidcTokenFromFile2
    });
    module2.exports = __toCommonJS2(oidc_token_file_exports);
    var import_promises = require("node:fs/promises");
    var import_auth_errors = require_auth_errors();
    function oidcTokenFromFile2(filePath) {
      if (!filePath) {
        throw new TypeError("`filePath` is required.");
      }
      let pendingRead;
      return () => {
        pendingRead ?? (pendingRead = readTokenFile(filePath).finally(() => {
          pendingRead = void 0;
        }));
        return pendingRead;
      };
    }
    async function readTokenFile(filePath) {
      const token = (await (0, import_promises.readFile)(filePath, "utf8")).trim();
      if (!token) {
        throw new import_auth_errors.VercelAppTokenError(`The OIDC token file is empty: ${filePath}`);
      }
      return token;
    }
  }
});

// functions/node_modules/@vercel/oidc/dist/index.js
var require_dist2 = __commonJS({
  "functions/node_modules/@vercel/oidc/dist/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var src_exports = {};
    __export2(src_exports, {
      AccessTokenMissingError: () => import_auth_errors.AccessTokenMissingError,
      RefreshAccessTokenFailedError: () => import_auth_errors.RefreshAccessTokenFailedError,
      VercelAppTokenError: () => import_auth_errors.VercelAppTokenError,
      createVercelAppAuthHeaders: () => import_create_vercel_app_token_provider.createVercelAppAuthHeaders,
      createVercelAppTokenProvider: () => import_create_vercel_app_token_provider.createVercelAppTokenProvider,
      exchangeVercelOidcToken: () => import_exchange_vercel_oidc_token.exchangeVercelOidcToken,
      getContext: () => import_get_context.getContext,
      getVercelOidcToken: () => import_get_vercel_oidc_token_with_refresh.getVercelOidcToken,
      getVercelOidcTokenSync: () => import_get_vercel_oidc_token_sync.getVercelOidcTokenSync,
      getVercelToken: () => import_token_util.getVercelToken,
      oidcTokenFromFile: () => import_oidc_token_file.oidcTokenFromFile
    });
    module2.exports = __toCommonJS2(src_exports);
    var import_get_vercel_oidc_token_with_refresh = require_get_vercel_oidc_token_with_refresh();
    var import_get_vercel_oidc_token_sync = require_get_vercel_oidc_token_sync();
    var import_get_context = require_get_context2();
    var import_auth_errors = require_auth_errors();
    var import_exchange_vercel_oidc_token = require_exchange_vercel_oidc_token();
    var import_token_util = require_token_util();
    var import_create_vercel_app_token_provider = require_create_vercel_app_token_provider();
    var import_oidc_token_file = require_oidc_token_file();
  }
});

// functions/node_modules/@vercel/functions/affinity.js
var require_affinity = __commonJS({
  "functions/node_modules/@vercel/functions/affinity.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var affinity_exports = {};
    __export2(affinity_exports, {
      unstable_getAffinityHeaders: () => unstable_getAffinityHeaders2,
      unstable_getAffinityId: () => unstable_getAffinityId2
    });
    module2.exports = __toCommonJS2(affinity_exports);
    var import_oidc2 = require_dist2();
    var import_get_context = require_get_context();
    var AFFINITY_ID_HEADER = "x-vercel-affinity-id";
    function unstable_getAffinityId2() {
      return (0, import_get_context.getContext)().headers?.[AFFINITY_ID_HEADER];
    }
    async function unstable_getAffinityHeaders2(options) {
      const { affinityId, oidc } = options;
      if (typeof affinityId !== "string" || affinityId.length === 0 || affinityId.length > 256 || /[^\x21-\x7e]/.test(affinityId)) {
        throw new TypeError(
          "affinityId must contain 1 to 256 visible ASCII characters, without spaces"
        );
      }
      const headers = { [AFFINITY_ID_HEADER]: affinityId };
      if (oidc === true) {
        headers["x-vercel-trusted-oidc-idp-token"] = await (0, import_oidc2.getVercelOidcToken)();
      }
      return headers;
    }
  }
});

// functions/node_modules/@vercel/functions/index.js
var require_functions = __commonJS({
  "functions/node_modules/@vercel/functions/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var src_exports = {};
    __export2(src_exports, {
      addCacheTag: () => import_addcachetag.addCacheTag,
      attachDatabasePool: () => import_db_connections.attachDatabasePool,
      dangerouslyDeleteBySrcImage: () => import_purge.dangerouslyDeleteBySrcImage,
      dangerouslyDeleteByTag: () => import_purge.dangerouslyDeleteByTag,
      experimental_attachDatabasePool: () => import_db_connections.experimental_attachDatabasePool,
      experimental_upgradeWebSocket: () => import_websocket.experimental_upgradeWebSocket,
      geolocation: () => import_headers.geolocation,
      getCache: () => import_cache.getCache,
      getDeadline: () => import_deadline.getDeadline,
      getEnv: () => import_get_env.getEnv,
      invalidateBySrcImage: () => import_purge.invalidateBySrcImage,
      invalidateByTag: () => import_purge.invalidateByTag,
      ipAddress: () => import_headers.ipAddress,
      metric: () => import_metric.metric,
      next: () => import_middleware.next,
      rewrite: () => import_middleware.rewrite,
      unstable_getAffinityHeaders: () => import_affinity.unstable_getAffinityHeaders,
      unstable_getAffinityId: () => import_affinity.unstable_getAffinityId,
      upgradeWebSocket: () => import_websocket.upgradeWebSocket,
      waitUntil: () => import_wait_until.waitUntil
    });
    module2.exports = __toCommonJS2(src_exports);
    var import_headers = require_headers();
    var import_get_env = require_get_env();
    var import_deadline = require_deadline();
    var import_wait_until = require_wait_until();
    var import_metric = require_metric();
    var import_middleware = require_middleware();
    var import_cache = require_cache();
    var import_db_connections = require_db_connections();
    var import_purge = require_purge();
    var import_addcachetag = require_addcachetag();
    var import_websocket = require_websocket();
    var import_affinity = require_affinity();
  }
});

// functions/node_modules/@vercel/functions/oidc/aws-credentials-provider.js
var require_aws_credentials_provider = __commonJS({
  "functions/node_modules/@vercel/functions/oidc/aws-credentials-provider.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var aws_credentials_provider_exports = {};
    __export2(aws_credentials_provider_exports, {
      awsCredentialsProvider: () => awsCredentialsProvider2
    });
    module2.exports = __toCommonJS2(aws_credentials_provider_exports);
    var import_oidc2 = require_dist2();
    async function loadAwsCredentialProviderWebIdentity() {
      try {
        return await import("@aws-sdk/credential-provider-web-identity");
      } catch (_err) {
        throw new Error(
          "package '@aws-sdk/credential-provider-web-identity' not found"
        );
      }
    }
    function awsCredentialsProvider2(init) {
      return async () => {
        const { fromWebToken } = await loadAwsCredentialProviderWebIdentity();
        return fromWebToken({
          ...init,
          webIdentityToken: (0, import_oidc2.getVercelOidcTokenSync)()
        })();
      };
    }
  }
});

// functions/node_modules/@vercel/functions/oidc/index.js
var require_oidc = __commonJS({
  "functions/node_modules/@vercel/functions/oidc/index.js"(exports2, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var oidc_exports = {};
    __export2(oidc_exports, {
      awsCredentialsProvider: () => import_aws_credentials_provider.awsCredentialsProvider,
      getVercelOidcToken: () => import_oidc2.getVercelOidcToken,
      getVercelOidcTokenSync: () => import_oidc2.getVercelOidcTokenSync
    });
    module2.exports = __toCommonJS2(oidc_exports);
    var import_aws_credentials_provider = require_aws_credentials_provider();
    var import_oidc2 = require_dist2();
  }
});

// functions/pls-script.ts
var pls_script_exports = {};
__export(pls_script_exports, {
  default: () => pls_script_default
});
module.exports = __toCommonJS(pls_script_exports);
var import_functions = __toESM(require_functions());
var import_oidc = __toESM(require_oidc());
var runtimeCacheDuration = 86400 * 7;
var clientCacheDuration = 32400;
var pls_script_default = {
  async fetch(request) {
    const upstreamUrl = process.env.PLAUSIBLE_SCRIPT;
    if (!upstreamUrl) {
      return new Response("", {
        status: 200,
        headers: {
          "cache-control": "no-cache"
        }
      });
    }
    let scriptContent;
    let headers;
    let cache;
    const { VERCEL, VERCEL_DEPLOYMENT_ID } = (0, import_functions.getEnv)();
    if (VERCEL == "1") {
      cache = (0, import_functions.getCache)({
        namespace: VERCEL_DEPLOYMENT_ID
      });
      const cached = await cache.get(upstreamUrl);
      if (cached) {
        scriptContent = cached.content;
        headers = new Headers(cached.headers);
      }
    }
    if (!scriptContent || !headers) {
      try {
        const requestHeaders = new Headers();
        const token = await (0, import_oidc.getVercelOidcToken)({
          audience: process.env.PLAUSIBLE_OIDC_TOKEN_AUDIENCE ?? void 0
        });
        if (token) {
          requestHeaders.set("authorization", "Bearer " + token);
        }
        const upstreamResponse = await fetch(upstreamUrl, {
          headers: requestHeaders
        });
        if (!upstreamResponse.ok) {
          const text = await upstreamResponse.text();
          throw new Error(`Failed to fetch script with status code ${upstreamResponse.status}: ${text}`);
        }
        scriptContent = await upstreamResponse.text();
        const preserveHeaders = [
          "access-control-allow-origin",
          "content-type",
          "cross-origin-resource-policy",
          "last-modified"
        ];
        const responseHeaders = {};
        for (const key of upstreamResponse.headers.keys()) {
          if (preserveHeaders.includes(key)) {
            responseHeaders[key] = upstreamResponse.headers.get(key);
          }
        }
        headers = new Headers(responseHeaders);
        if (cache) {
          cache.set(upstreamUrl, { content: scriptContent, headers: responseHeaders }, {
            ttl: runtimeCacheDuration,
            tags: ["plausible"]
          });
        }
      } catch (error) {
        console.error("Error proxying script: " + error);
        return new Response("Error proxying script", { status: 500 });
      }
    }
    const num = Math.floor(Math.random() * 1e5);
    if (Math.random() < 0.5) {
      scriptContent += `
;'` + num + `'`;
    } else {
      scriptContent = `'` + num + `';
` + scriptContent;
    }
    headers.set("Cache-Control", `public, max-age=${clientCacheDuration}`);
    return new Response(scriptContent, {
      status: 200,
      headers
    });
  }
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvZnVuY3Rpb25zL2hlYWRlcnMuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvZnVuY3Rpb25zL2dldC1lbnYuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvZnVuY3Rpb25zL2dldC1jb250ZXh0LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy9kZWFkbGluZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9mdW5jdGlvbnMvd2FpdC11bnRpbC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9mdW5jdGlvbnMvbWV0cmljLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy9taWRkbGV3YXJlLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy9jYWNoZS9pbi1tZW1vcnktY2FjaGUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvZnVuY3Rpb25zL2NhY2hlL2J1aWxkLWNsaWVudC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9mdW5jdGlvbnMvY2FjaGUva2V5LWhhc2guanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvZnVuY3Rpb25zL2NhY2hlL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy9kYi1jb25uZWN0aW9ucy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9mdW5jdGlvbnMvcHVyZ2UvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvZnVuY3Rpb25zL2FkZGNhY2hldGFnL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy93ZWJzb2NrZXQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L3VudGlsLWFib3J0ZWQuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L3ZlcnNpb24uanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2V4Y2hhbmdlLXZlcmNlbC1vaWRjLXRva2VuLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL29pZGMvZGlzdC9nZXQtY29udGV4dC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvZ2V0LXZlcmNlbC1vaWRjLXRva2VuLXN5bmMuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L3Rva2VuLWVycm9yLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9lcnJvcnMudHMiLCAiLi4vbm9kZV9tb2R1bGVzL2lzZXhlL3dpbmRvd3MuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2lzZXhlL21vZGUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2lzZXhlL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy93aGljaC93aGljaC5qcyIsICIuLi9ub2RlX21vZHVsZXMvcGF0aC1rZXkvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Nyb3NzLXNwYXduL2xpYi91dGlsL3Jlc29sdmVDb21tYW5kLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9jcm9zcy1zcGF3bi9saWIvdXRpbC9lc2NhcGUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NoZWJhbmctcmVnZXgvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NoZWJhbmctY29tbWFuZC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY3Jvc3Mtc3Bhd24vbGliL3V0aWwvcmVhZFNoZWJhbmcuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Nyb3NzLXNwYXduL2xpYi9wYXJzZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvY3Jvc3Mtc3Bhd24vbGliL2Vub2VudC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY3Jvc3Mtc3Bhd24vaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3N0cmlwLWZpbmFsLW5ld2xpbmUvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL25wbS1ydW4tcGF0aC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvbWltaWMtZm4vaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL29uZXRpbWUvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2h1bWFuLXNpZ25hbHMvc3JjL2NvcmUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2h1bWFuLXNpZ25hbHMvc3JjL3JlYWx0aW1lLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9odW1hbi1zaWduYWxzL3NyYy9zaWduYWxzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9odW1hbi1zaWduYWxzL3NyYy9tYWluLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9leGVjYS9saWIvZXJyb3IuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2V4ZWNhL2xpYi9zdGRpby5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lnbmFsLWV4aXQvc2lnbmFscy5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lnbmFsLWV4aXQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2V4ZWNhL2xpYi9raWxsLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9pcy1zdHJlYW0vaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2dldC1zdHJlYW0vYnVmZmVyLXN0cmVhbS5qcyIsICIuLi9ub2RlX21vZHVsZXMvZ2V0LXN0cmVhbS9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvbWVyZ2Utc3RyZWFtL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9leGVjYS9saWIvc3RyZWFtLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9leGVjYS9saWIvcHJvbWlzZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXhlY2EvbGliL2NvbW1hbmQuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2V4ZWNhL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9lbnZwYXRoLnRzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9lcnJ1dGlscy50cyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9jbGktZXhlYy9zcmMvZnN1dGlscy50cyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9jbGktZXhlYy9zcmMvc2FmZXR5LnRzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9sb29rdXAudHMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvY2xpLWV4ZWMvc3JjL2V4ZWMudHMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvY2xpLWV4ZWMvc3JjL2luZGV4LnRzIiwgIi4uL25vZGVfbW9kdWxlcy9vcy1wYXRocy9zcmMvbGliL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy94ZGctcG9ydGFibGUvc3JjL2xpYi9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMveGRnLWFwcC1wYXRocy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9jbGktY29uZmlnL2Rpc3QvcGF0aHMuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2NsaS1maWxlcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvdG9rZW4taW8uanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L29hdXRoLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL29pZGMvZGlzdC9hdXRoLWVycm9ycy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvdG9rZW4tdXRpbC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvdG9rZW4uanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2dldC12ZXJjZWwtb2lkYy10b2tlbi13aXRoLXJlZnJlc2guanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2NyZWF0ZS12ZXJjZWwtYXBwLXRva2VuLXByb3ZpZGVyLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL29pZGMvZGlzdC9vaWRjLXRva2VuLWZpbGUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy9hZmZpbml0eS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9mdW5jdGlvbnMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvZnVuY3Rpb25zL29pZGMvYXdzLWNyZWRlbnRpYWxzLXByb3ZpZGVyLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy9vaWRjL2luZGV4LmpzIiwgIi4uL3Bscy1zY3JpcHQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciBoZWFkZXJzX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGhlYWRlcnNfZXhwb3J0cywge1xuICBDSVRZX0hFQURFUl9OQU1FOiAoKSA9PiBDSVRZX0hFQURFUl9OQU1FLFxuICBDT1VOVFJZX0hFQURFUl9OQU1FOiAoKSA9PiBDT1VOVFJZX0hFQURFUl9OQU1FLFxuICBFTU9KSV9GTEFHX1VOSUNPREVfU1RBUlRJTkdfUE9TSVRJT046ICgpID0+IEVNT0pJX0ZMQUdfVU5JQ09ERV9TVEFSVElOR19QT1NJVElPTixcbiAgSVBfSEVBREVSX05BTUU6ICgpID0+IElQX0hFQURFUl9OQU1FLFxuICBMQVRJVFVERV9IRUFERVJfTkFNRTogKCkgPT4gTEFUSVRVREVfSEVBREVSX05BTUUsXG4gIExPTkdJVFVERV9IRUFERVJfTkFNRTogKCkgPT4gTE9OR0lUVURFX0hFQURFUl9OQU1FLFxuICBQT1NUQUxfQ09ERV9IRUFERVJfTkFNRTogKCkgPT4gUE9TVEFMX0NPREVfSEVBREVSX05BTUUsXG4gIFJFR0lPTl9IRUFERVJfTkFNRTogKCkgPT4gUkVHSU9OX0hFQURFUl9OQU1FLFxuICBSRVFVRVNUX0lEX0hFQURFUl9OQU1FOiAoKSA9PiBSRVFVRVNUX0lEX0hFQURFUl9OQU1FLFxuICBnZW9sb2NhdGlvbjogKCkgPT4gZ2VvbG9jYXRpb24sXG4gIGlwQWRkcmVzczogKCkgPT4gaXBBZGRyZXNzXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGhlYWRlcnNfZXhwb3J0cyk7XG5jb25zdCBDSVRZX0hFQURFUl9OQU1FID0gXCJ4LXZlcmNlbC1pcC1jaXR5XCI7XG5jb25zdCBDT1VOVFJZX0hFQURFUl9OQU1FID0gXCJ4LXZlcmNlbC1pcC1jb3VudHJ5XCI7XG5jb25zdCBJUF9IRUFERVJfTkFNRSA9IFwieC1yZWFsLWlwXCI7XG5jb25zdCBMQVRJVFVERV9IRUFERVJfTkFNRSA9IFwieC12ZXJjZWwtaXAtbGF0aXR1ZGVcIjtcbmNvbnN0IExPTkdJVFVERV9IRUFERVJfTkFNRSA9IFwieC12ZXJjZWwtaXAtbG9uZ2l0dWRlXCI7XG5jb25zdCBSRUdJT05fSEVBREVSX05BTUUgPSBcIngtdmVyY2VsLWlwLWNvdW50cnktcmVnaW9uXCI7XG5jb25zdCBQT1NUQUxfQ09ERV9IRUFERVJfTkFNRSA9IFwieC12ZXJjZWwtaXAtcG9zdGFsLWNvZGVcIjtcbmNvbnN0IFJFUVVFU1RfSURfSEVBREVSX05BTUUgPSBcIngtdmVyY2VsLWlkXCI7XG5jb25zdCBFTU9KSV9GTEFHX1VOSUNPREVfU1RBUlRJTkdfUE9TSVRJT04gPSAxMjczOTc7XG5mdW5jdGlvbiBnZXRIZWFkZXIoaGVhZGVycywga2V5KSB7XG4gIHJldHVybiBoZWFkZXJzLmdldChrZXkpID8/IHZvaWQgMDtcbn1cbmZ1bmN0aW9uIGhhc1JlcXVlc3RIZWFkZXJzKGlucHV0KSB7XG4gIHJldHVybiBcImhlYWRlcnNcIiBpbiBpbnB1dCAmJiB0eXBlb2YgaW5wdXQuaGVhZGVycz8uZ2V0ID09PSBcImZ1bmN0aW9uXCI7XG59XG5mdW5jdGlvbiBnZXRIZWFkZXJXaXRoRGVjb2RlKHJlcXVlc3QsIGtleSkge1xuICBjb25zdCBoZWFkZXIgPSBnZXRIZWFkZXIocmVxdWVzdC5oZWFkZXJzLCBrZXkpO1xuICByZXR1cm4gaGVhZGVyID8gZGVjb2RlVVJJQ29tcG9uZW50KGhlYWRlcikgOiB2b2lkIDA7XG59XG5mdW5jdGlvbiBnZXRGbGFnKGNvdW50cnlDb2RlKSB7XG4gIGNvbnN0IHJlZ2V4ID0gbmV3IFJlZ0V4cChcIl5bQS1aXXsyfSRcIikudGVzdChjb3VudHJ5Q29kZSk7XG4gIGlmICghY291bnRyeUNvZGUgfHwgIXJlZ2V4KVxuICAgIHJldHVybiB2b2lkIDA7XG4gIHJldHVybiBTdHJpbmcuZnJvbUNvZGVQb2ludChcbiAgICAuLi5jb3VudHJ5Q29kZS5zcGxpdChcIlwiKS5tYXAoKGNoYXIpID0+IEVNT0pJX0ZMQUdfVU5JQ09ERV9TVEFSVElOR19QT1NJVElPTiArIGNoYXIuY2hhckNvZGVBdCgwKSlcbiAgKTtcbn1cbmZ1bmN0aW9uIGlwQWRkcmVzcyhpbnB1dCkge1xuICBjb25zdCBoZWFkZXJzID0gaGFzUmVxdWVzdEhlYWRlcnMoaW5wdXQpID8gaW5wdXQuaGVhZGVycyA6IGlucHV0O1xuICByZXR1cm4gZ2V0SGVhZGVyKGhlYWRlcnMsIElQX0hFQURFUl9OQU1FKTtcbn1cbmZ1bmN0aW9uIGdldFJlZ2lvbkZyb21SZXF1ZXN0SWQocmVxdWVzdElkKSB7XG4gIGlmICghcmVxdWVzdElkKSB7XG4gICAgcmV0dXJuIFwiZGV2MVwiO1xuICB9XG4gIHJldHVybiByZXF1ZXN0SWQuc3BsaXQoXCI6XCIpWzBdO1xufVxuZnVuY3Rpb24gZ2VvbG9jYXRpb24ocmVxdWVzdCkge1xuICByZXR1cm4ge1xuICAgIC8vIGNpdHkgbmFtZSBtYXkgYmUgZW5jb2RlZCB0byBzdXBwb3J0IG11bHRpLWJ5dGUgY2hhcmFjdGVyc1xuICAgIGNpdHk6IGdldEhlYWRlcldpdGhEZWNvZGUocmVxdWVzdCwgQ0lUWV9IRUFERVJfTkFNRSksXG4gICAgY291bnRyeTogZ2V0SGVhZGVyKHJlcXVlc3QuaGVhZGVycywgQ09VTlRSWV9IRUFERVJfTkFNRSksXG4gICAgZmxhZzogZ2V0RmxhZyhnZXRIZWFkZXIocmVxdWVzdC5oZWFkZXJzLCBDT1VOVFJZX0hFQURFUl9OQU1FKSksXG4gICAgY291bnRyeVJlZ2lvbjogZ2V0SGVhZGVyKHJlcXVlc3QuaGVhZGVycywgUkVHSU9OX0hFQURFUl9OQU1FKSxcbiAgICByZWdpb246IGdldFJlZ2lvbkZyb21SZXF1ZXN0SWQoXG4gICAgICBnZXRIZWFkZXIocmVxdWVzdC5oZWFkZXJzLCBSRVFVRVNUX0lEX0hFQURFUl9OQU1FKVxuICAgICksXG4gICAgbGF0aXR1ZGU6IGdldEhlYWRlcihyZXF1ZXN0LmhlYWRlcnMsIExBVElUVURFX0hFQURFUl9OQU1FKSxcbiAgICBsb25naXR1ZGU6IGdldEhlYWRlcihyZXF1ZXN0LmhlYWRlcnMsIExPTkdJVFVERV9IRUFERVJfTkFNRSksXG4gICAgcG9zdGFsQ29kZTogZ2V0SGVhZGVyKHJlcXVlc3QuaGVhZGVycywgUE9TVEFMX0NPREVfSEVBREVSX05BTUUpXG4gIH07XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgQ0lUWV9IRUFERVJfTkFNRSxcbiAgQ09VTlRSWV9IRUFERVJfTkFNRSxcbiAgRU1PSklfRkxBR19VTklDT0RFX1NUQVJUSU5HX1BPU0lUSU9OLFxuICBJUF9IRUFERVJfTkFNRSxcbiAgTEFUSVRVREVfSEVBREVSX05BTUUsXG4gIExPTkdJVFVERV9IRUFERVJfTkFNRSxcbiAgUE9TVEFMX0NPREVfSEVBREVSX05BTUUsXG4gIFJFR0lPTl9IRUFERVJfTkFNRSxcbiAgUkVRVUVTVF9JRF9IRUFERVJfTkFNRSxcbiAgZ2VvbG9jYXRpb24sXG4gIGlwQWRkcmVzc1xufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGdldF9lbnZfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZ2V0X2Vudl9leHBvcnRzLCB7XG4gIGdldEVudjogKCkgPT4gZ2V0RW52XG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGdldF9lbnZfZXhwb3J0cyk7XG5jb25zdCBnZXRFbnYgPSAoZW52ID0gcHJvY2Vzcy5lbnYpID0+ICh7XG4gIC8qKlxuICAgKiBBbiBpbmRpY2F0b3IgdG8gc2hvdyB0aGF0IFN5c3RlbSBFbnZpcm9ubWVudCBWYXJpYWJsZXMgaGF2ZSBiZWVuIGV4cG9zZWQgdG8geW91ciBwcm9qZWN0J3MgRGVwbG95bWVudHMuXG4gICAqIEBleGFtcGxlIFwiMVwiXG4gICAqL1xuICBWRVJDRUw6IGdldChlbnYsIFwiVkVSQ0VMXCIpLFxuICAvKipcbiAgICogQW4gaW5kaWNhdG9yIHRoYXQgdGhlIGNvZGUgaXMgcnVubmluZyBpbiBhIENvbnRpbnVvdXMgSW50ZWdyYXRpb24gZW52aXJvbm1lbnQuXG4gICAqIEBleGFtcGxlIFwiMVwiXG4gICAqL1xuICBDSTogZ2V0KGVudiwgXCJDSVwiKSxcbiAgLyoqXG4gICAqIFRoZSBFbnZpcm9ubWVudCB0aGF0IHRoZSBhcHAgaXMgZGVwbG95ZWQgYW5kIHJ1bm5pbmcgb24uXG4gICAqIEBleGFtcGxlIFwicHJvZHVjdGlvblwiXG4gICAqL1xuICBWRVJDRUxfRU5WOiBnZXQoZW52LCBcIlZFUkNFTF9FTlZcIiksXG4gIC8qKlxuICAgKiBUaGUgZG9tYWluIG5hbWUgb2YgdGhlIGdlbmVyYXRlZCBkZXBsb3ltZW50IFVSTC4gVGhlIHZhbHVlIGRvZXMgbm90IGluY2x1ZGUgdGhlIHByb3RvY29sIHNjaGVtZSBodHRwczovLy5cbiAgICogTk9URTogVGhpcyBWYXJpYWJsZSBjYW5ub3QgYmUgdXNlZCBpbiBjb25qdW5jdGlvbiB3aXRoIFN0YW5kYXJkIERlcGxveW1lbnQgUHJvdGVjdGlvbi5cbiAgICogQGV4YW1wbGUgXCIqLnZlcmNlbC5hcHBcIlxuICAgKi9cbiAgVkVSQ0VMX1VSTDogZ2V0KGVudiwgXCJWRVJDRUxfVVJMXCIpLFxuICAvKipcbiAgICogVGhlIGRvbWFpbiBuYW1lIG9mIHRoZSBnZW5lcmF0ZWQgR2l0IGJyYW5jaCBVUkwuIFRoZSB2YWx1ZSBkb2VzIG5vdCBpbmNsdWRlIHRoZSBwcm90b2NvbCBzY2hlbWUgaHR0cHM6Ly8uXG4gICAqIEBleGFtcGxlIFwiKi1naXQtKi52ZXJjZWwuYXBwXCJcbiAgICovXG4gIFZFUkNFTF9CUkFOQ0hfVVJMOiBnZXQoZW52LCBcIlZFUkNFTF9CUkFOQ0hfVVJMXCIpLFxuICAvKipcbiAgICogQSBwcm9kdWN0aW9uIGRvbWFpbiBuYW1lIG9mIHRoZSBwcm9qZWN0LiBUaGlzIGlzIHVzZWZ1bCB0byByZWxpYWJseSBnZW5lcmF0ZSBsaW5rcyB0aGF0IHBvaW50IHRvIHByb2R1Y3Rpb24gc3VjaCBhcyBPRy1pbWFnZSBVUkxzLlxuICAgKiBUaGUgdmFsdWUgZG9lcyBub3QgaW5jbHVkZSB0aGUgcHJvdG9jb2wgc2NoZW1lIGh0dHBzOi8vLlxuICAgKiBAZXhhbXBsZSBcIm15cHJvamVjdC52ZXJjZWwuYXBwXCJcbiAgICovXG4gIFZFUkNFTF9QUk9KRUNUX1BST0RVQ1RJT05fVVJMOiBnZXQoZW52LCBcIlZFUkNFTF9QUk9KRUNUX1BST0RVQ1RJT05fVVJMXCIpLFxuICAvKipcbiAgICogVGhlIElEIG9mIHRoZSBSZWdpb24gd2hlcmUgdGhlIGFwcCBpcyBydW5uaW5nLlxuICAgKlxuICAgKiBQb3NzaWJsZSB2YWx1ZXM6XG4gICAqIC0gYXJuMSAoU3RvY2tob2xtLCBTd2VkZW4pXG4gICAqIC0gYm9tMSAoTXVtYmFpLCBJbmRpYSlcbiAgICogLSBjZGcxIChQYXJpcywgRnJhbmNlKVxuICAgKiAtIGNsZTEgKENsZXZlbGFuZCwgVVNBKVxuICAgKiAtIGNwdDEgKENhcGUgVG93biwgU291dGggQWZyaWNhKVxuICAgKiAtIGR1YjEgKER1YmxpbiwgSXJlbGFuZClcbiAgICogLSBmcmExIChGcmFua2Z1cnQsIEdlcm1hbnkpXG4gICAqIC0gZ3J1MSAoU1x1MDBFM28gUGF1bG8sIEJyYXppbClcbiAgICogLSBoa2cxIChIb25nIEtvbmcpXG4gICAqIC0gaG5kMSAoVG9reW8sIEphcGFuKVxuICAgKiAtIGlhZDEgKFdhc2hpbmd0b24sIEQuQy4sIFVTQSlcbiAgICogLSBpY24xIChTZW91bCwgU291dGggS29yZWEpXG4gICAqIC0ga2l4MSAoT3Nha2EsIEphcGFuKVxuICAgKiAtIGxocjEgKExvbmRvbiwgVW5pdGVkIEtpbmdkb20pXG4gICAqIC0gcGR4MSAoUG9ydGxhbmQsIFVTQSlcbiAgICogLSBzZm8xIChTYW4gRnJhbmNpc2NvLCBVU0EpXG4gICAqIC0gc2luMSAoU2luZ2Fwb3JlKVxuICAgKiAtIHN5ZDEgKFN5ZG5leSwgQXVzdHJhbGlhKVxuICAgKiAtIGRldjEgKERldmVsb3BtZW50IFJlZ2lvbilcbiAgICpcbiAgICogQGV4YW1wbGUgXCJpYWQxXCJcbiAgICovXG4gIFZFUkNFTF9SRUdJT046IGdldChlbnYsIFwiVkVSQ0VMX1JFR0lPTlwiKSxcbiAgLyoqXG4gICAqIFRoZSB1bmlxdWUgaWRlbnRpZmllciBmb3IgdGhlIGRlcGxveW1lbnQsIHdoaWNoIGNhbiBiZSB1c2VkIHRvIGltcGxlbWVudCBTa2V3IFByb3RlY3Rpb24uXG4gICAqIEBleGFtcGxlIFwiZHBsXzdHdzVaTUJwUUE4aDlHRjgzMktHcDdud2J1aDNcIlxuICAgKi9cbiAgVkVSQ0VMX0RFUExPWU1FTlRfSUQ6IGdldChlbnYsIFwiVkVSQ0VMX0RFUExPWU1FTlRfSURcIiksXG4gIC8qKlxuICAgKiBXaGVuIFNrZXcgUHJvdGVjdGlvbiBpcyBlbmFibGVkIGluIFByb2plY3QgU2V0dGluZ3MsIHRoaXMgdmFsdWUgaXMgc2V0IHRvIDEuXG4gICAqIEBleGFtcGxlIFwiMVwiXG4gICAqL1xuICBWRVJDRUxfU0tFV19QUk9URUNUSU9OX0VOQUJMRUQ6IGdldChlbnYsIFwiVkVSQ0VMX1NLRVdfUFJPVEVDVElPTl9FTkFCTEVEXCIpLFxuICAvKipcbiAgICogVGhlIFByb3RlY3Rpb24gQnlwYXNzIGZvciBBdXRvbWF0aW9uIHZhbHVlLCBpZiB0aGUgc2VjcmV0IGhhcyBiZWVuIGdlbmVyYXRlZCBpbiB0aGUgcHJvamVjdCdzIERlcGxveW1lbnQgUHJvdGVjdGlvbiBzZXR0aW5ncy5cbiAgICovXG4gIFZFUkNFTF9BVVRPTUFUSU9OX0JZUEFTU19TRUNSRVQ6IGdldChlbnYsIFwiVkVSQ0VMX0FVVE9NQVRJT05fQllQQVNTX1NFQ1JFVFwiKSxcbiAgLyoqXG4gICAqIFRoZSBHaXQgUHJvdmlkZXIgdGhlIGRlcGxveW1lbnQgaXMgdHJpZ2dlcmVkIGZyb20uXG4gICAqIEBleGFtcGxlIFwiZ2l0aHViXCJcbiAgICovXG4gIFZFUkNFTF9HSVRfUFJPVklERVI6IGdldChlbnYsIFwiVkVSQ0VMX0dJVF9QUk9WSURFUlwiKSxcbiAgLyoqXG4gICAqIFRoZSBvcmlnaW4gcmVwb3NpdG9yeSB0aGUgZGVwbG95bWVudCBpcyB0cmlnZ2VyZWQgZnJvbS5cbiAgICogQGV4YW1wbGUgXCJteS1zaXRlXCJcbiAgICovXG4gIFZFUkNFTF9HSVRfUkVQT19TTFVHOiBnZXQoZW52LCBcIlZFUkNFTF9HSVRfUkVQT19TTFVHXCIpLFxuICAvKipcbiAgICogVGhlIGFjY291bnQgdGhhdCBvd25zIHRoZSByZXBvc2l0b3J5IHRoZSBkZXBsb3ltZW50IGlzIHRyaWdnZXJlZCBmcm9tLlxuICAgKiBAZXhhbXBsZSBcImFjbWVcIlxuICAgKi9cbiAgVkVSQ0VMX0dJVF9SRVBPX09XTkVSOiBnZXQoZW52LCBcIlZFUkNFTF9HSVRfUkVQT19PV05FUlwiKSxcbiAgLyoqXG4gICAqIFRoZSBJRCBvZiB0aGUgcmVwb3NpdG9yeSB0aGUgZGVwbG95bWVudCBpcyB0cmlnZ2VyZWQgZnJvbS5cbiAgICogQGV4YW1wbGUgXCIxMTc3MTYxNDZcIlxuICAgKi9cbiAgVkVSQ0VMX0dJVF9SRVBPX0lEOiBnZXQoZW52LCBcIlZFUkNFTF9HSVRfUkVQT19JRFwiKSxcbiAgLyoqXG4gICAqIFRoZSBnaXQgYnJhbmNoIG9mIHRoZSBjb21taXQgdGhlIGRlcGxveW1lbnQgd2FzIHRyaWdnZXJlZCBieS5cbiAgICogQGV4YW1wbGUgXCJpbXByb3ZlLWFib3V0LXBhZ2VcIlxuICAgKi9cbiAgVkVSQ0VMX0dJVF9DT01NSVRfUkVGOiBnZXQoZW52LCBcIlZFUkNFTF9HSVRfQ09NTUlUX1JFRlwiKSxcbiAgLyoqXG4gICAqIFRoZSBnaXQgU0hBIG9mIHRoZSBjb21taXQgdGhlIGRlcGxveW1lbnQgd2FzIHRyaWdnZXJlZCBieS5cbiAgICogQGV4YW1wbGUgXCJmYTFlYWRlNDdiNzM3MzNkNjMxMmQ1YWJmYWQzM2NlOWU0MDY4MDgxXCJcbiAgICovXG4gIFZFUkNFTF9HSVRfQ09NTUlUX1NIQTogZ2V0KGVudiwgXCJWRVJDRUxfR0lUX0NPTU1JVF9TSEFcIiksXG4gIC8qKlxuICAgKiBUaGUgbWVzc2FnZSBhdHRhY2hlZCB0byB0aGUgY29tbWl0IHRoZSBkZXBsb3ltZW50IHdhcyB0cmlnZ2VyZWQgYnkuXG4gICAqIEBleGFtcGxlIFwiVXBkYXRlIGFib3V0IHBhZ2VcIlxuICAgKi9cbiAgVkVSQ0VMX0dJVF9DT01NSVRfTUVTU0FHRTogZ2V0KGVudiwgXCJWRVJDRUxfR0lUX0NPTU1JVF9NRVNTQUdFXCIpLFxuICAvKipcbiAgICogVGhlIHVzZXJuYW1lIGF0dGFjaGVkIHRvIHRoZSBhdXRob3Igb2YgdGhlIGNvbW1pdCB0aGF0IHRoZSBwcm9qZWN0IHdhcyBkZXBsb3llZCBieS5cbiAgICogQGV4YW1wbGUgXCJqb2huZG9lXCJcbiAgICovXG4gIFZFUkNFTF9HSVRfQ09NTUlUX0FVVEhPUl9MT0dJTjogZ2V0KGVudiwgXCJWRVJDRUxfR0lUX0NPTU1JVF9BVVRIT1JfTE9HSU5cIiksXG4gIC8qKlxuICAgKiBUaGUgbmFtZSBhdHRhY2hlZCB0byB0aGUgYXV0aG9yIG9mIHRoZSBjb21taXQgdGhhdCB0aGUgcHJvamVjdCB3YXMgZGVwbG95ZWQgYnkuXG4gICAqIEBleGFtcGxlIFwiSm9obiBEb2VcIlxuICAgKi9cbiAgVkVSQ0VMX0dJVF9DT01NSVRfQVVUSE9SX05BTUU6IGdldChlbnYsIFwiVkVSQ0VMX0dJVF9DT01NSVRfQVVUSE9SX05BTUVcIiksXG4gIC8qKlxuICAgKiBUaGUgZ2l0IFNIQSBvZiB0aGUgbGFzdCBzdWNjZXNzZnVsIGRlcGxveW1lbnQgZm9yIHRoZSBwcm9qZWN0IGFuZCBicmFuY2guXG4gICAqIE5PVEU6IFRoaXMgVmFyaWFibGUgaXMgb25seSBleHBvc2VkIHdoZW4gYW4gSWdub3JlZCBCdWlsZCBTdGVwIGlzIHByb3ZpZGVkLlxuICAgKiBAZXhhbXBsZSBcImZhMWVhZGU0N2I3MzczM2Q2MzEyZDVhYmZhZDMzY2U5ZTQwNjgwODBcIlxuICAgKi9cbiAgVkVSQ0VMX0dJVF9QUkVWSU9VU19TSEE6IGdldChlbnYsIFwiVkVSQ0VMX0dJVF9QUkVWSU9VU19TSEFcIiksXG4gIC8qKlxuICAgKiBUaGUgcHVsbCByZXF1ZXN0IGlkIHRoZSBkZXBsb3ltZW50IHdhcyB0cmlnZ2VyZWQgYnkuIElmIGEgZGVwbG95bWVudCBpcyBjcmVhdGVkIG9uIGEgYnJhbmNoIGJlZm9yZSBhIHB1bGwgcmVxdWVzdCBpcyBtYWRlLCB0aGlzIHZhbHVlIHdpbGwgYmUgYW4gZW1wdHkgc3RyaW5nLlxuICAgKiBAZXhhbXBsZSBcIjIzXCJcbiAgICovXG4gIFZFUkNFTF9HSVRfUFVMTF9SRVFVRVNUX0lEOiBnZXQoZW52LCBcIlZFUkNFTF9HSVRfUFVMTF9SRVFVRVNUX0lEXCIpXG59KTtcbmNvbnN0IGdldCA9IChlbnYsIGtleSkgPT4ge1xuICBjb25zdCB2YWx1ZSA9IGVudltrZXldO1xuICByZXR1cm4gdmFsdWUgPT09IFwiXCIgPyB2b2lkIDAgOiB2YWx1ZTtcbn07XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgZ2V0RW52XG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgZ2V0X2NvbnRleHRfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZ2V0X2NvbnRleHRfZXhwb3J0cywge1xuICBTWU1CT0xfRk9SX1JFUV9DT05URVhUOiAoKSA9PiBTWU1CT0xfRk9SX1JFUV9DT05URVhULFxuICBnZXRDb250ZXh0OiAoKSA9PiBnZXRDb250ZXh0XG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGdldF9jb250ZXh0X2V4cG9ydHMpO1xuY29uc3QgU1lNQk9MX0ZPUl9SRVFfQ09OVEVYVCA9IFN5bWJvbC5mb3IoXCJAdmVyY2VsL3JlcXVlc3QtY29udGV4dFwiKTtcbmZ1bmN0aW9uIGdldENvbnRleHQoKSB7XG4gIGNvbnN0IGZyb21TeW1ib2wgPSBnbG9iYWxUaGlzO1xuICByZXR1cm4gZnJvbVN5bWJvbFtTWU1CT0xfRk9SX1JFUV9DT05URVhUXT8uZ2V0Py4oKSA/PyB7fTtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBTWU1CT0xfRk9SX1JFUV9DT05URVhULFxuICBnZXRDb250ZXh0XG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgZGVhZGxpbmVfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZGVhZGxpbmVfZXhwb3J0cywge1xuICBnZXREZWFkbGluZTogKCkgPT4gZ2V0RGVhZGxpbmVcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoZGVhZGxpbmVfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4vZ2V0LWNvbnRleHRcIik7XG5mdW5jdGlvbiBnZXREZWFkbGluZSgpIHtcbiAgY29uc3QgZGVhZGxpbmUgPSAoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkuZGVhZGxpbmU7XG4gIGlmIChkZWFkbGluZSA9PT0gdm9pZCAwKSB7XG4gICAgcmV0dXJuIHZvaWQgMDtcbiAgfVxuICBjb25zdCBkYXRlID0gbmV3IERhdGUoZGVhZGxpbmUpO1xuICBpZiAoaXNOYU4oZGF0ZS5nZXRUaW1lKCkpKSB7XG4gICAgcmV0dXJuIHZvaWQgMDtcbiAgfVxuICByZXR1cm4gZGF0ZTtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBnZXREZWFkbGluZVxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIHdhaXRfdW50aWxfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQod2FpdF91bnRpbF9leHBvcnRzLCB7XG4gIHdhaXRVbnRpbDogKCkgPT4gd2FpdFVudGlsXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKHdhaXRfdW50aWxfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4vZ2V0LWNvbnRleHRcIik7XG5jb25zdCB3YWl0VW50aWwgPSAocHJvbWlzZSkgPT4ge1xuICBpZiAocHJvbWlzZSA9PT0gbnVsbCB8fCB0eXBlb2YgcHJvbWlzZSAhPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgcHJvbWlzZS50aGVuICE9PSBcImZ1bmN0aW9uXCIpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFxuICAgICAgYHdhaXRVbnRpbCBjYW4gb25seSBiZSBjYWxsZWQgd2l0aCBhIFByb21pc2UsIGdvdCAke3R5cGVvZiBwcm9taXNlfWBcbiAgICApO1xuICB9XG4gIHJldHVybiAoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkud2FpdFVudGlsPy4ocHJvbWlzZSk7XG59O1xuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIHdhaXRVbnRpbFxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIG1ldHJpY19leHBvcnRzID0ge307XG5fX2V4cG9ydChtZXRyaWNfZXhwb3J0cywge1xuICBtZXRyaWM6ICgpID0+IG1ldHJpY1xufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhtZXRyaWNfZXhwb3J0cyk7XG5jb25zdCBSVVNUWV9SVU5USU1FX0lQQ19TWU1CT0wgPSBTeW1ib2wuZm9yKFwiQHZlcmNlbC9ydXN0eS1ydW50aW1lLWlwY1wiKTtcbmNvbnN0IFBJUEVfQlVGID0gNDA5NjtcbmNvbnN0IERST1BfTUVUUklDX0VSUk9SUyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcbiAgLy8gVGhlIEZJRk8gZG9lcyBub3QgZXhpc3QuXG4gIFwiRU5PRU5UXCIsXG4gIC8vIFRoZSBGSUZPIGhhcyBubyByZWFkZXIuXG4gIFwiRU5YSU9cIixcbiAgXCJFUElQRVwiLFxuICAvLyBUaGUgcGlwZSBpcyBmdWxsLlxuICBcIkVBR0FJTlwiXG5dKTtcbmZ1bmN0aW9uIG1ldHJpYyhuYW1lLCB2YWx1ZSwgdGFncykge1xuICBjb25zdCBpcGMgPSBnbG9iYWxUaGlzW1JVU1RZX1JVTlRJTUVfSVBDX1NZTUJPTF07XG4gIGlmIChpcGM/LnNlbmRNZXRyaWMpIHtcbiAgICBpcGMuc2VuZE1ldHJpYyhuYW1lLCB2YWx1ZSwgdGFncyk7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdyaXRlVG9GaWZvKG5hbWUsIHZhbHVlLCB0YWdzKTtcbn1cbmZ1bmN0aW9uIHdyaXRlVG9GaWZvKG5hbWUsIHZhbHVlLCB0YWdzKSB7XG4gIGNvbnN0IHBhdGggPSBnbG9iYWxUaGlzLnByb2Nlc3M/LmVudj8uVkVSQ0VMX0NVU1RPTV9NRVRSSUNTX1BBVEg7XG4gIGlmICghcGF0aCkge1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBsaW5lID0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKFxuICAgIGAke0pTT04uc3RyaW5naWZ5KHsgbmFtZSwgdmFsdWUsIHRhZ3MgfSl9XG5gXG4gICk7XG4gIGlmIChsaW5lLmJ5dGVMZW5ndGggPiBQSVBFX0JVRikge1xuICAgIHRocm93IG5ldyBSYW5nZUVycm9yKFxuICAgICAgYG1ldHJpYygpOiBcIiR7bmFtZX1cIiBpcyAke2xpbmUuYnl0ZUxlbmd0aH0gYnl0ZXMgYXMgYSBKU09OIGxpbmUuIFRoZSBsaW1pdCBpbiBhIGRhZW1vbiBpcyAke1BJUEVfQlVGfSBieXRlcy5gXG4gICAgKTtcbiAgfVxuICBjb25zdCBmcyA9IGxvYWRGcygpO1xuICBpZiAoIWZzKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgZmQgPSBmcy5vcGVuU3luYyhcbiAgICAgIHBhdGgsXG4gICAgICBmcy5jb25zdGFudHMuT19XUk9OTFkgfCBmcy5jb25zdGFudHMuT19OT05CTE9DS1xuICAgICk7XG4gICAgdHJ5IHtcbiAgICAgIGZzLndyaXRlU3luYyhmZCwgbGluZSk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIGZzLmNsb3NlU3luYyhmZCk7XG4gICAgfVxuICB9IGNhdGNoIChlcnIpIHtcbiAgICBpZiAoIURST1BfTUVUUklDX0VSUk9SUy5oYXMoZXJyLmNvZGUgPz8gXCJcIikpIHtcbiAgICAgIHRocm93IGVycjtcbiAgICB9XG4gIH1cbn1cbmZ1bmN0aW9uIGxvYWRGcygpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZ2xvYmFsVGhpcy5wcm9jZXNzPy5nZXRCdWlsdGluTW9kdWxlPy4oXCJub2RlOmZzXCIpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdm9pZCAwO1xuICB9XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgbWV0cmljXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgbWlkZGxld2FyZV9leHBvcnRzID0ge307XG5fX2V4cG9ydChtaWRkbGV3YXJlX2V4cG9ydHMsIHtcbiAgbmV4dDogKCkgPT4gbmV4dCxcbiAgcmV3cml0ZTogKCkgPT4gcmV3cml0ZVxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhtaWRkbGV3YXJlX2V4cG9ydHMpO1xuZnVuY3Rpb24gaGFuZGxlTWlkZGxld2FyZUZpZWxkKGluaXQsIGhlYWRlcnMpIHtcbiAgaWYgKGluaXQ/LnJlcXVlc3Q/LmhlYWRlcnMpIHtcbiAgICBpZiAoIShpbml0LnJlcXVlc3QuaGVhZGVycyBpbnN0YW5jZW9mIEhlYWRlcnMpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJyZXF1ZXN0LmhlYWRlcnMgbXVzdCBiZSBhbiBpbnN0YW5jZSBvZiBIZWFkZXJzXCIpO1xuICAgIH1cbiAgICBjb25zdCBrZXlzID0gW107XG4gICAgZm9yIChjb25zdCBba2V5LCB2YWx1ZV0gb2YgaW5pdC5yZXF1ZXN0LmhlYWRlcnMpIHtcbiAgICAgIGhlYWRlcnMuc2V0KFwieC1taWRkbGV3YXJlLXJlcXVlc3QtXCIgKyBrZXksIHZhbHVlKTtcbiAgICAgIGtleXMucHVzaChrZXkpO1xuICAgIH1cbiAgICBoZWFkZXJzLnNldChcIngtbWlkZGxld2FyZS1vdmVycmlkZS1oZWFkZXJzXCIsIGtleXMuam9pbihcIixcIikpO1xuICB9XG59XG5mdW5jdGlvbiByZXdyaXRlKGRlc3RpbmF0aW9uLCBpbml0KSB7XG4gIGNvbnN0IGhlYWRlcnMgPSBuZXcgSGVhZGVycyhpbml0Py5oZWFkZXJzID8/IHt9KTtcbiAgaGVhZGVycy5zZXQoXCJ4LW1pZGRsZXdhcmUtcmV3cml0ZVwiLCBTdHJpbmcoZGVzdGluYXRpb24pKTtcbiAgaGFuZGxlTWlkZGxld2FyZUZpZWxkKGluaXQsIGhlYWRlcnMpO1xuICByZXR1cm4gbmV3IFJlc3BvbnNlKG51bGwsIHtcbiAgICAuLi5pbml0LFxuICAgIGhlYWRlcnNcbiAgfSk7XG59XG5mdW5jdGlvbiBuZXh0KGluaXQpIHtcbiAgY29uc3QgaGVhZGVycyA9IG5ldyBIZWFkZXJzKGluaXQ/LmhlYWRlcnMgPz8ge30pO1xuICBoZWFkZXJzLnNldChcIngtbWlkZGxld2FyZS1uZXh0XCIsIFwiMVwiKTtcbiAgaGFuZGxlTWlkZGxld2FyZUZpZWxkKGluaXQsIGhlYWRlcnMpO1xuICByZXR1cm4gbmV3IFJlc3BvbnNlKG51bGwsIHtcbiAgICAuLi5pbml0LFxuICAgIGhlYWRlcnNcbiAgfSk7XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgbmV4dCxcbiAgcmV3cml0ZVxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGluX21lbW9yeV9jYWNoZV9leHBvcnRzID0ge307XG5fX2V4cG9ydChpbl9tZW1vcnlfY2FjaGVfZXhwb3J0cywge1xuICBJbk1lbW9yeUNhY2hlOiAoKSA9PiBJbk1lbW9yeUNhY2hlXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGluX21lbW9yeV9jYWNoZV9leHBvcnRzKTtcbmNsYXNzIEluTWVtb3J5Q2FjaGUge1xuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmNhY2hlID0ge307XG4gIH1cbiAgYXN5bmMgZ2V0KGtleSkge1xuICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5jYWNoZVtrZXldO1xuICAgIGlmIChlbnRyeSkge1xuICAgICAgaWYgKGVudHJ5LnR0bCAmJiBlbnRyeS5sYXN0TW9kaWZpZWQgKyBlbnRyeS50dGwgKiAxZTMgPCBEYXRlLm5vdygpKSB7XG4gICAgICAgIGF3YWl0IHRoaXMuZGVsZXRlKGtleSk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfVxuICAgICAgcmV0dXJuIEpTT04ucGFyc2UoZW50cnkudmFsdWUpO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBhc3luYyBzZXQoa2V5LCB2YWx1ZSwgb3B0aW9ucykge1xuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSA/PyBudWxsKTtcbiAgICB0aGlzLmNhY2hlW2tleV0gPSB7XG4gICAgICB2YWx1ZTogc2VyaWFsaXplZCxcbiAgICAgIGxhc3RNb2RpZmllZDogRGF0ZS5ub3coKSxcbiAgICAgIHR0bDogb3B0aW9ucz8udHRsLFxuICAgICAgdGFnczogbmV3IFNldChvcHRpb25zPy50YWdzIHx8IFtdKVxuICAgIH07XG4gIH1cbiAgYXN5bmMgZGVsZXRlKGtleSkge1xuICAgIGRlbGV0ZSB0aGlzLmNhY2hlW2tleV07XG4gIH1cbiAgYXN5bmMgZXhwaXJlVGFnKHRhZykge1xuICAgIGNvbnN0IHRhZ3MgPSBBcnJheS5pc0FycmF5KHRhZykgPyB0YWcgOiBbdGFnXTtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiB0aGlzLmNhY2hlKSB7XG4gICAgICBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKHRoaXMuY2FjaGUsIGtleSkpIHtcbiAgICAgICAgY29uc3QgZW50cnkgPSB0aGlzLmNhY2hlW2tleV07XG4gICAgICAgIGlmICh0YWdzLnNvbWUoKHQpID0+IGVudHJ5LnRhZ3MuaGFzKHQpKSkge1xuICAgICAgICAgIGRlbGV0ZSB0aGlzLmNhY2hlW2tleV07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBJbk1lbW9yeUNhY2hlXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgYnVpbGRfY2xpZW50X2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGJ1aWxkX2NsaWVudF9leHBvcnRzLCB7XG4gIEJ1aWxkQ2FjaGU6ICgpID0+IEJ1aWxkQ2FjaGVcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoYnVpbGRfY2xpZW50X2V4cG9ydHMpO1xudmFyIGltcG9ydF9pbmRleCA9IHJlcXVpcmUoXCIuL2luZGV4XCIpO1xuY2xhc3MgQnVpbGRDYWNoZSB7XG4gIGNvbnN0cnVjdG9yKHtcbiAgICBlbmRwb2ludCxcbiAgICBoZWFkZXJzLFxuICAgIG9uRXJyb3IsXG4gICAgdGltZW91dCA9IDUwMFxuICB9KSB7XG4gICAgdGhpcy5nZXQgPSBhc3luYyAoa2V5KSA9PiB7XG4gICAgICBjb25zdCBjb250cm9sbGVyID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICAgICAgY29uc3QgdGltZW91dElkID0gc2V0VGltZW91dCgoKSA9PiBjb250cm9sbGVyLmFib3J0KCksIHRoaXMudGltZW91dCk7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgJHt0aGlzLmVuZHBvaW50fSR7a2V5fWAsIHtcbiAgICAgICAgICBoZWFkZXJzOiB0aGlzLmhlYWRlcnMsXG4gICAgICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgICAgICAgIHNpZ25hbDogY29udHJvbGxlci5zaWduYWxcbiAgICAgICAgfSk7XG4gICAgICAgIGlmIChyZXMuc3RhdHVzID09PSA0MDQpIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKTtcbiAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBpZiAocmVzLnN0YXR1cyA9PT0gMjAwKSB7XG4gICAgICAgICAgY29uc3QgY2FjaGVTdGF0ZSA9IHJlcy5oZWFkZXJzLmdldChcbiAgICAgICAgICAgIGltcG9ydF9pbmRleC5IRUFERVJTX1ZFUkNFTF9DQUNIRV9TVEFURVxuICAgICAgICAgICk7XG4gICAgICAgICAgaWYgKGNhY2hlU3RhdGUgIT09IGltcG9ydF9pbmRleC5Qa2dDYWNoZVN0YXRlLkZyZXNoKSB7XG4gICAgICAgICAgICByZXMuYm9keT8uY2FuY2VsPy4oKTtcbiAgICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lb3V0SWQpO1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHJlcy5qc29uKCk7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVvdXRJZCk7XG4gICAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKTtcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYEZhaWxlZCB0byBnZXQgY2FjaGU6ICR7cmVzLnN0YXR1c1RleHR9YCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGNsZWFyVGltZW91dCh0aW1lb3V0SWQpO1xuICAgICAgICBpZiAoZXJyb3IubmFtZSA9PT0gXCJBYm9ydEVycm9yXCIpIHtcbiAgICAgICAgICBjb25zdCB0aW1lb3V0RXJyb3IgPSBuZXcgRXJyb3IoXG4gICAgICAgICAgICBgQ2FjaGUgcmVxdWVzdCB0aW1lZCBvdXQgYWZ0ZXIgJHt0aGlzLnRpbWVvdXR9bXNgXG4gICAgICAgICAgKTtcbiAgICAgICAgICB0aW1lb3V0RXJyb3Iuc3RhY2sgPSBlcnJvci5zdGFjaztcbiAgICAgICAgICB0aGlzLm9uRXJyb3I/Lih0aW1lb3V0RXJyb3IpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMub25FcnJvcj8uKGVycm9yKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH1cbiAgICB9O1xuICAgIHRoaXMuc2V0ID0gYXN5bmMgKGtleSwgdmFsdWUsIG9wdGlvbnMpID0+IHtcbiAgICAgIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgICBjb25zdCB0aW1lb3V0SWQgPSBzZXRUaW1lb3V0KCgpID0+IGNvbnRyb2xsZXIuYWJvcnQoKSwgdGhpcy50aW1lb3V0KTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IG9wdGlvbmFsSGVhZGVycyA9IHt9O1xuICAgICAgICBpZiAob3B0aW9ucz8udHRsKSB7XG4gICAgICAgICAgb3B0aW9uYWxIZWFkZXJzW2ltcG9ydF9pbmRleC5IRUFERVJTX1ZFUkNFTF9SRVZBTElEQVRFXSA9IG9wdGlvbnMudHRsLnRvU3RyaW5nKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG9wdGlvbnM/LnRhZ3MgJiYgb3B0aW9ucy50YWdzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICBvcHRpb25hbEhlYWRlcnNbaW1wb3J0X2luZGV4LkhFQURFUlNfVkVSQ0VMX0NBQ0hFX1RBR1NdID0gb3B0aW9ucy50YWdzLmpvaW4oXCIsXCIpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChvcHRpb25zPy5uYW1lKSB7XG4gICAgICAgICAgb3B0aW9uYWxIZWFkZXJzW2ltcG9ydF9pbmRleC5IRUFERVJTX1ZFUkNFTF9DQUNIRV9JVEVNX05BTUVdID0gb3B0aW9ucy5uYW1lO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke3RoaXMuZW5kcG9pbnR9JHtrZXl9YCwge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgLi4udGhpcy5oZWFkZXJzLFxuICAgICAgICAgICAgLi4ub3B0aW9uYWxIZWFkZXJzXG4gICAgICAgICAgfSxcbiAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh2YWx1ZSksXG4gICAgICAgICAgc2lnbmFsOiBjb250cm9sbGVyLnNpZ25hbFxuICAgICAgICB9KTtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVvdXRJZCk7XG4gICAgICAgIGlmIChyZXMuc3RhdHVzICE9PSAyMDApIHtcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYEZhaWxlZCB0byBzZXQgY2FjaGU6ICR7cmVzLnN0YXR1c30gJHtyZXMuc3RhdHVzVGV4dH1gKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVvdXRJZCk7XG4gICAgICAgIGlmIChlcnJvci5uYW1lID09PSBcIkFib3J0RXJyb3JcIikge1xuICAgICAgICAgIGNvbnN0IHRpbWVvdXRFcnJvciA9IG5ldyBFcnJvcihcbiAgICAgICAgICAgIGBDYWNoZSByZXF1ZXN0IHRpbWVkIG91dCBhZnRlciAke3RoaXMudGltZW91dH1tc2BcbiAgICAgICAgICApO1xuICAgICAgICAgIHRpbWVvdXRFcnJvci5zdGFjayA9IGVycm9yLnN0YWNrO1xuICAgICAgICAgIHRoaXMub25FcnJvcj8uKHRpbWVvdXRFcnJvcik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5vbkVycm9yPy4oZXJyb3IpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfTtcbiAgICB0aGlzLmRlbGV0ZSA9IGFzeW5jIChrZXkpID0+IHtcbiAgICAgIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgICBjb25zdCB0aW1lb3V0SWQgPSBzZXRUaW1lb3V0KCgpID0+IGNvbnRyb2xsZXIuYWJvcnQoKSwgdGhpcy50aW1lb3V0KTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke3RoaXMuZW5kcG9pbnR9JHtrZXl9YCwge1xuICAgICAgICAgIG1ldGhvZDogXCJERUxFVEVcIixcbiAgICAgICAgICBoZWFkZXJzOiB0aGlzLmhlYWRlcnMsXG4gICAgICAgICAgc2lnbmFsOiBjb250cm9sbGVyLnNpZ25hbFxuICAgICAgICB9KTtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVvdXRJZCk7XG4gICAgICAgIGlmIChyZXMuc3RhdHVzICE9PSAyMDApIHtcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYEZhaWxlZCB0byBkZWxldGUgY2FjaGU6ICR7cmVzLnN0YXR1c1RleHR9YCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGNsZWFyVGltZW91dCh0aW1lb3V0SWQpO1xuICAgICAgICBpZiAoZXJyb3IubmFtZSA9PT0gXCJBYm9ydEVycm9yXCIpIHtcbiAgICAgICAgICBjb25zdCB0aW1lb3V0RXJyb3IgPSBuZXcgRXJyb3IoXG4gICAgICAgICAgICBgQ2FjaGUgcmVxdWVzdCB0aW1lZCBvdXQgYWZ0ZXIgJHt0aGlzLnRpbWVvdXR9bXNgXG4gICAgICAgICAgKTtcbiAgICAgICAgICB0aW1lb3V0RXJyb3Iuc3RhY2sgPSBlcnJvci5zdGFjaztcbiAgICAgICAgICB0aGlzLm9uRXJyb3I/Lih0aW1lb3V0RXJyb3IpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMub25FcnJvcj8uKGVycm9yKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH07XG4gICAgdGhpcy5leHBpcmVUYWcgPSBhc3luYyAodGFnKSA9PiB7XG4gICAgICBjb25zdCBjb250cm9sbGVyID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICAgICAgY29uc3QgdGltZW91dElkID0gc2V0VGltZW91dCgoKSA9PiBjb250cm9sbGVyLmFib3J0KCksIHRoaXMudGltZW91dCk7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheSh0YWcpKSB7XG4gICAgICAgICAgdGFnID0gdGFnLmpvaW4oXCIsXCIpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke3RoaXMuZW5kcG9pbnR9cmV2YWxpZGF0ZT90YWdzPSR7dGFnfWAsIHtcbiAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgIGhlYWRlcnM6IHRoaXMuaGVhZGVycyxcbiAgICAgICAgICBzaWduYWw6IGNvbnRyb2xsZXIuc2lnbmFsXG4gICAgICAgIH0pO1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKTtcbiAgICAgICAgaWYgKHJlcy5zdGF0dXMgIT09IDIwMCkge1xuICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgRmFpbGVkIHRvIHJldmFsaWRhdGUgdGFnOiAke3Jlcy5zdGF0dXNUZXh0fWApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKTtcbiAgICAgICAgaWYgKGVycm9yLm5hbWUgPT09IFwiQWJvcnRFcnJvclwiKSB7XG4gICAgICAgICAgY29uc3QgdGltZW91dEVycm9yID0gbmV3IEVycm9yKFxuICAgICAgICAgICAgYENhY2hlIHJlcXVlc3QgdGltZWQgb3V0IGFmdGVyICR7dGhpcy50aW1lb3V0fW1zYFxuICAgICAgICAgICk7XG4gICAgICAgICAgdGltZW91dEVycm9yLnN0YWNrID0gZXJyb3Iuc3RhY2s7XG4gICAgICAgICAgdGhpcy5vbkVycm9yPy4odGltZW91dEVycm9yKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLm9uRXJyb3I/LihlcnJvcik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9O1xuICAgIHRoaXMuZW5kcG9pbnQgPSBlbmRwb2ludDtcbiAgICB0aGlzLmhlYWRlcnMgPSBoZWFkZXJzO1xuICAgIHRoaXMub25FcnJvciA9IG9uRXJyb3I7XG4gICAgdGhpcy50aW1lb3V0ID0gdGltZW91dDtcbiAgfVxufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIEJ1aWxkQ2FjaGVcbn0pO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciBrZXlfaGFzaF9leHBvcnRzID0ge307XG5fX2V4cG9ydChrZXlfaGFzaF9leHBvcnRzLCB7XG4gIHNoYTI1NkhleDogKCkgPT4gc2hhMjU2SGV4XG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGtleV9oYXNoX2V4cG9ydHMpO1xuY29uc3Qgbm9kZUNyeXB0byA9IGdsb2JhbFRoaXMucHJvY2Vzcz8uZ2V0QnVpbHRpbk1vZHVsZT8uKFwibm9kZTpjcnlwdG9cIik7XG5jb25zdCBlbmNvZGVyID0gbmV3IFRleHRFbmNvZGVyKCk7XG5mdW5jdGlvbiB0b0hleChieXRlcykge1xuICBsZXQgaGV4ID0gXCJcIjtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBieXRlcy5sZW5ndGg7IGkrKykge1xuICAgIGhleCArPSBieXRlc1tpXS50b1N0cmluZygxNikucGFkU3RhcnQoMiwgXCIwXCIpO1xuICB9XG4gIHJldHVybiBoZXg7XG59XG5mdW5jdGlvbiBzaGEyNTZIZXgoa2V5KSB7XG4gIGlmIChub2RlQ3J5cHRvKSB7XG4gICAgcmV0dXJuIG5vZGVDcnlwdG8uaGFzaChcInNoYTI1NlwiLCBrZXkpO1xuICB9XG4gIHJldHVybiBjcnlwdG8uc3VidGxlLmRpZ2VzdChcIlNIQS0yNTZcIiwgZW5jb2Rlci5lbmNvZGUoa2V5KSkudGhlbigoZGlnZXN0KSA9PiB0b0hleChuZXcgVWludDhBcnJheShkaWdlc3QpKSk7XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgc2hhMjU2SGV4XG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgY2FjaGVfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoY2FjaGVfZXhwb3J0cywge1xuICBIRUFERVJTX1ZFUkNFTF9DQUNIRV9JVEVNX05BTUU6ICgpID0+IEhFQURFUlNfVkVSQ0VMX0NBQ0hFX0lURU1fTkFNRSxcbiAgSEVBREVSU19WRVJDRUxfQ0FDSEVfU1RBVEU6ICgpID0+IEhFQURFUlNfVkVSQ0VMX0NBQ0hFX1NUQVRFLFxuICBIRUFERVJTX1ZFUkNFTF9DQUNIRV9UQUdTOiAoKSA9PiBIRUFERVJTX1ZFUkNFTF9DQUNIRV9UQUdTLFxuICBIRUFERVJTX1ZFUkNFTF9SRVZBTElEQVRFOiAoKSA9PiBIRUFERVJTX1ZFUkNFTF9SRVZBTElEQVRFLFxuICBQa2dDYWNoZVN0YXRlOiAoKSA9PiBQa2dDYWNoZVN0YXRlLFxuICBnZXRDYWNoZTogKCkgPT4gZ2V0Q2FjaGVcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoY2FjaGVfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4uL2dldC1jb250ZXh0XCIpO1xudmFyIGltcG9ydF9pbl9tZW1vcnlfY2FjaGUgPSByZXF1aXJlKFwiLi9pbi1tZW1vcnktY2FjaGVcIik7XG52YXIgaW1wb3J0X2J1aWxkX2NsaWVudCA9IHJlcXVpcmUoXCIuL2J1aWxkLWNsaWVudFwiKTtcbnZhciBpbXBvcnRfa2V5X2hhc2ggPSByZXF1aXJlKFwiLi9rZXktaGFzaFwiKTtcbmNvbnN0IGRlZmF1bHRLZXlIYXNoRnVuY3Rpb24gPSBpbXBvcnRfa2V5X2hhc2guc2hhMjU2SGV4O1xuY29uc3QgZGVmYXVsdE5hbWVzcGFjZVNlcGFyYXRvciA9IFwiJFwiO1xubGV0IGluTWVtb3J5Q2FjaGVJbnN0YW5jZSA9IG51bGw7XG5sZXQgYnVpbGRDYWNoZUluc3RhbmNlID0gbnVsbDtcbmNvbnN0IGdldENhY2hlID0gKGNhY2hlT3B0aW9ucykgPT4ge1xuICBjb25zdCByZXNvbHZlQ2FjaGUgPSAoKSA9PiB7XG4gICAgbGV0IGNhY2hlO1xuICAgIGlmICgoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkuY2FjaGUpIHtcbiAgICAgIGNhY2hlID0gKDAsIGltcG9ydF9nZXRfY29udGV4dC5nZXRDb250ZXh0KSgpLmNhY2hlO1xuICAgIH0gZWxzZSB7XG4gICAgICBjYWNoZSA9IGdldENhY2hlSW1wbGVtZW50YXRpb24oXG4gICAgICAgIHByb2Nlc3MuZW52LlNVU1BFTlNFX0NBQ0hFX0RFQlVHID09PSBcInRydWVcIlxuICAgICAgKTtcbiAgICB9XG4gICAgcmV0dXJuIGNhY2hlO1xuICB9O1xuICByZXR1cm4gd3JhcFdpdGhLZXlUcmFuc2Zvcm1hdGlvbihcbiAgICByZXNvbHZlQ2FjaGUsXG4gICAgY3JlYXRlS2V5VHJhbnNmb3JtZXIoY2FjaGVPcHRpb25zKVxuICApO1xufTtcbmZ1bmN0aW9uIGNyZWF0ZUtleVRyYW5zZm9ybWVyKGNhY2hlT3B0aW9ucykge1xuICBjb25zdCBoYXNoRnVuY3Rpb24gPSBjYWNoZU9wdGlvbnM/LmtleUhhc2hGdW5jdGlvbiB8fCBkZWZhdWx0S2V5SGFzaEZ1bmN0aW9uO1xuICByZXR1cm4gYXN5bmMgKGtleSkgPT4ge1xuICAgIGNvbnN0IGhhc2hlZCA9IGF3YWl0IGhhc2hGdW5jdGlvbihrZXkpO1xuICAgIGlmICghY2FjaGVPcHRpb25zPy5uYW1lc3BhY2UpXG4gICAgICByZXR1cm4gaGFzaGVkO1xuICAgIGNvbnN0IHNlcGFyYXRvciA9IGNhY2hlT3B0aW9ucy5uYW1lc3BhY2VTZXBhcmF0b3IgfHwgZGVmYXVsdE5hbWVzcGFjZVNlcGFyYXRvcjtcbiAgICByZXR1cm4gYCR7Y2FjaGVPcHRpb25zLm5hbWVzcGFjZX0ke3NlcGFyYXRvcn0ke2hhc2hlZH1gO1xuICB9O1xufVxuZnVuY3Rpb24gd3JhcFdpdGhLZXlUcmFuc2Zvcm1hdGlvbihyZXNvbHZlQ2FjaGUsIG1ha2VLZXkpIHtcbiAgcmV0dXJuIHtcbiAgICBnZXQ6IGFzeW5jIChrZXkpID0+IHtcbiAgICAgIGNvbnN0IGNhY2hlID0gcmVzb2x2ZUNhY2hlKCk7XG4gICAgICByZXR1cm4gY2FjaGUuZ2V0KGF3YWl0IG1ha2VLZXkoa2V5KSk7XG4gICAgfSxcbiAgICBzZXQ6IGFzeW5jIChrZXksIHZhbHVlLCBvcHRpb25zKSA9PiB7XG4gICAgICBjb25zdCBjYWNoZSA9IHJlc29sdmVDYWNoZSgpO1xuICAgICAgcmV0dXJuIGNhY2hlLnNldChhd2FpdCBtYWtlS2V5KGtleSksIHZhbHVlLCB7XG4gICAgICAgIC4uLm9wdGlvbnMsXG4gICAgICAgIG5hbWU6IG9wdGlvbnM/Lm5hbWUgPz8ga2V5XG4gICAgICB9KTtcbiAgICB9LFxuICAgIGRlbGV0ZTogYXN5bmMgKGtleSkgPT4ge1xuICAgICAgY29uc3QgY2FjaGUgPSByZXNvbHZlQ2FjaGUoKTtcbiAgICAgIHJldHVybiBjYWNoZS5kZWxldGUoYXdhaXQgbWFrZUtleShrZXkpKTtcbiAgICB9LFxuICAgIGV4cGlyZVRhZzogKHRhZykgPT4ge1xuICAgICAgcmV0dXJuIHJlc29sdmVDYWNoZSgpLmV4cGlyZVRhZyh0YWcpO1xuICAgIH1cbiAgfTtcbn1cbmxldCB3YXJuZWRDYWNoZVVuYXZhaWxhYmxlID0gZmFsc2U7XG5mdW5jdGlvbiBnZXRDYWNoZUltcGxlbWVudGF0aW9uKGRlYnVnKSB7XG4gIGlmICghaW5NZW1vcnlDYWNoZUluc3RhbmNlKSB7XG4gICAgaW5NZW1vcnlDYWNoZUluc3RhbmNlID0gbmV3IGltcG9ydF9pbl9tZW1vcnlfY2FjaGUuSW5NZW1vcnlDYWNoZSgpO1xuICB9XG4gIGlmIChwcm9jZXNzLmVudi5SVU5USU1FX0NBQ0hFX0RJU0FCTEVfQlVJTERfQ0FDSEUgPT09IFwidHJ1ZVwiKSB7XG4gICAgZGVidWcgJiYgY29uc29sZS5sb2coXCJVc2luZyBJbk1lbW9yeUNhY2hlIGFzIGJ1aWxkIGNhY2hlIGlzIGRpc2FibGVkXCIpO1xuICAgIHJldHVybiBpbk1lbW9yeUNhY2hlSW5zdGFuY2U7XG4gIH1cbiAgY29uc3QgeyBSVU5USU1FX0NBQ0hFX0VORFBPSU5ULCBSVU5USU1FX0NBQ0hFX0hFQURFUlMgfSA9IHByb2Nlc3MuZW52O1xuICBpZiAoZGVidWcpIHtcbiAgICBjb25zb2xlLmxvZyhcIlJ1bnRpbWUgY2FjaGUgZW52aXJvbm1lbnQgdmFyaWFibGVzOlwiLCB7XG4gICAgICBSVU5USU1FX0NBQ0hFX0VORFBPSU5ULFxuICAgICAgUlVOVElNRV9DQUNIRV9IRUFERVJTXG4gICAgfSk7XG4gIH1cbiAgaWYgKCFSVU5USU1FX0NBQ0hFX0VORFBPSU5UIHx8ICFSVU5USU1FX0NBQ0hFX0hFQURFUlMpIHtcbiAgICBpZiAoIXdhcm5lZENhY2hlVW5hdmFpbGFibGUpIHtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgXCJSdW50aW1lIENhY2hlIHVuYXZhaWxhYmxlIGluIHRoaXMgZW52aXJvbm1lbnQuIEZhbGxpbmcgYmFjayB0byBpbi1tZW1vcnkgY2FjaGUuXCJcbiAgICAgICk7XG4gICAgICB3YXJuZWRDYWNoZVVuYXZhaWxhYmxlID0gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGluTWVtb3J5Q2FjaGVJbnN0YW5jZTtcbiAgfVxuICBpZiAoIWJ1aWxkQ2FjaGVJbnN0YW5jZSkge1xuICAgIGxldCBwYXJzZWRIZWFkZXJzID0ge307XG4gICAgdHJ5IHtcbiAgICAgIHBhcnNlZEhlYWRlcnMgPSBKU09OLnBhcnNlKFJVTlRJTUVfQ0FDSEVfSEVBREVSUyk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgY29uc29sZS5lcnJvcihcIkZhaWxlZCB0byBwYXJzZSBSVU5USU1FX0NBQ0hFX0hFQURFUlM6XCIsIGUpO1xuICAgICAgcmV0dXJuIGluTWVtb3J5Q2FjaGVJbnN0YW5jZTtcbiAgICB9XG4gICAgbGV0IHRpbWVvdXQgPSA1MDA7XG4gICAgaWYgKHByb2Nlc3MuZW52LlJVTlRJTUVfQ0FDSEVfVElNRU9VVCkge1xuICAgICAgY29uc3QgcGFyc2VkID0gcGFyc2VJbnQocHJvY2Vzcy5lbnYuUlVOVElNRV9DQUNIRV9USU1FT1VULCAxMCk7XG4gICAgICBpZiAoIWlzTmFOKHBhcnNlZCkgJiYgcGFyc2VkID4gMCkge1xuICAgICAgICB0aW1lb3V0ID0gcGFyc2VkO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAgIGBJbnZhbGlkIFJVTlRJTUVfQ0FDSEVfVElNRU9VVCB2YWx1ZTogXCIke3Byb2Nlc3MuZW52LlJVTlRJTUVfQ0FDSEVfVElNRU9VVH1cIi4gVXNpbmcgZGVmYXVsdDogJHt0aW1lb3V0fW1zYFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cbiAgICBidWlsZENhY2hlSW5zdGFuY2UgPSBuZXcgaW1wb3J0X2J1aWxkX2NsaWVudC5CdWlsZENhY2hlKHtcbiAgICAgIGVuZHBvaW50OiBSVU5USU1FX0NBQ0hFX0VORFBPSU5ULFxuICAgICAgaGVhZGVyczogcGFyc2VkSGVhZGVycyxcbiAgICAgIG9uRXJyb3I6IChlcnJvcikgPT4gY29uc29sZS5lcnJvcihlcnJvciksXG4gICAgICB0aW1lb3V0XG4gICAgfSk7XG4gIH1cbiAgcmV0dXJuIGJ1aWxkQ2FjaGVJbnN0YW5jZTtcbn1cbnZhciBQa2dDYWNoZVN0YXRlID0gLyogQF9fUFVSRV9fICovICgoUGtnQ2FjaGVTdGF0ZTIpID0+IHtcbiAgUGtnQ2FjaGVTdGF0ZTJbXCJGcmVzaFwiXSA9IFwiZnJlc2hcIjtcbiAgUGtnQ2FjaGVTdGF0ZTJbXCJTdGFsZVwiXSA9IFwic3RhbGVcIjtcbiAgUGtnQ2FjaGVTdGF0ZTJbXCJFeHBpcmVkXCJdID0gXCJleHBpcmVkXCI7XG4gIFBrZ0NhY2hlU3RhdGUyW1wiTm90Rm91bmRcIl0gPSBcIm5vdEZvdW5kXCI7XG4gIFBrZ0NhY2hlU3RhdGUyW1wiRXJyb3JcIl0gPSBcImVycm9yXCI7XG4gIHJldHVybiBQa2dDYWNoZVN0YXRlMjtcbn0pKFBrZ0NhY2hlU3RhdGUgfHwge30pO1xuY29uc3QgSEVBREVSU19WRVJDRUxfQ0FDSEVfU1RBVEUgPSBcIngtdmVyY2VsLWNhY2hlLXN0YXRlXCI7XG5jb25zdCBIRUFERVJTX1ZFUkNFTF9SRVZBTElEQVRFID0gXCJ4LXZlcmNlbC1yZXZhbGlkYXRlXCI7XG5jb25zdCBIRUFERVJTX1ZFUkNFTF9DQUNIRV9UQUdTID0gXCJ4LXZlcmNlbC1jYWNoZS10YWdzXCI7XG5jb25zdCBIRUFERVJTX1ZFUkNFTF9DQUNIRV9JVEVNX05BTUUgPSBcIngtdmVyY2VsLWNhY2hlLWl0ZW0tbmFtZVwiO1xuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIEhFQURFUlNfVkVSQ0VMX0NBQ0hFX0lURU1fTkFNRSxcbiAgSEVBREVSU19WRVJDRUxfQ0FDSEVfU1RBVEUsXG4gIEhFQURFUlNfVkVSQ0VMX0NBQ0hFX1RBR1MsXG4gIEhFQURFUlNfVkVSQ0VMX1JFVkFMSURBVEUsXG4gIFBrZ0NhY2hlU3RhdGUsXG4gIGdldENhY2hlXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgZGJfY29ubmVjdGlvbnNfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZGJfY29ubmVjdGlvbnNfZXhwb3J0cywge1xuICBhdHRhY2hEYXRhYmFzZVBvb2w6ICgpID0+IGF0dGFjaERhdGFiYXNlUG9vbCxcbiAgZXhwZXJpbWVudGFsX2F0dGFjaERhdGFiYXNlUG9vbDogKCkgPT4gZXhwZXJpbWVudGFsX2F0dGFjaERhdGFiYXNlUG9vbFxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhkYl9jb25uZWN0aW9uc19leHBvcnRzKTtcbnZhciBpbXBvcnRfZ2V0X2NvbnRleHQgPSByZXF1aXJlKFwiLi4vZ2V0LWNvbnRleHRcIik7XG52YXIgaW1wb3J0X2RlYWRsaW5lID0gcmVxdWlyZShcIi4uL2RlYWRsaW5lXCIpO1xuY29uc3QgREVCVUcgPSAhIXByb2Nlc3MuZW52LkRFQlVHO1xuZnVuY3Rpb24gaXNQb3N0Z3Jlc0pzU3FsKGRiUG9vbCkge1xuICBpZiAodHlwZW9mIGRiUG9vbCAhPT0gXCJmdW5jdGlvblwiKVxuICAgIHJldHVybiBmYWxzZTtcbiAgY29uc3QgeyBvcHRpb25zIH0gPSBkYlBvb2w7XG4gIHJldHVybiB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJvYmplY3RcIiAmJiBvcHRpb25zICE9PSBudWxsICYmIFwiaWRsZV90aW1lb3V0XCIgaW4gb3B0aW9ucztcbn1cbmZ1bmN0aW9uIGdldElkbGVUaW1lb3V0KGRiUG9vbCkge1xuICBpZiAoaXNQb3N0Z3Jlc0pzU3FsKGRiUG9vbCkpIHtcbiAgICByZXR1cm4gKGRiUG9vbC5vcHRpb25zLmlkbGVfdGltZW91dCB8fCAwKSAqIDFlMztcbiAgfVxuICBpZiAoXCJvcHRpb25zXCIgaW4gZGJQb29sICYmIGRiUG9vbC5vcHRpb25zKSB7XG4gICAgaWYgKFwiaWRsZVRpbWVvdXRNaWxsaXNcIiBpbiBkYlBvb2wub3B0aW9ucykge1xuICAgICAgcmV0dXJuIHR5cGVvZiBkYlBvb2wub3B0aW9ucy5pZGxlVGltZW91dE1pbGxpcyA9PT0gXCJudW1iZXJcIiA/IGRiUG9vbC5vcHRpb25zLmlkbGVUaW1lb3V0TWlsbGlzIDogMWU0O1xuICAgIH1cbiAgICBpZiAoXCJtYXhJZGxlVGltZU1TXCIgaW4gZGJQb29sLm9wdGlvbnMpIHtcbiAgICAgIHJldHVybiB0eXBlb2YgZGJQb29sLm9wdGlvbnMubWF4SWRsZVRpbWVNUyA9PT0gXCJudW1iZXJcIiA/IGRiUG9vbC5vcHRpb25zLm1heElkbGVUaW1lTVMgOiAwO1xuICAgIH1cbiAgICBpZiAoXCJzdGF0dXNcIiBpbiBkYlBvb2wpIHtcbiAgICAgIHJldHVybiA1ZTM7XG4gICAgfVxuICAgIGlmIChcImNvbm5lY3RcIiBpbiBkYlBvb2wgJiYgXCJleGVjdXRlXCIgaW4gZGJQb29sKSB7XG4gICAgICByZXR1cm4gM2U0O1xuICAgIH1cbiAgfVxuICBpZiAoXCJjb25maWdcIiBpbiBkYlBvb2wgJiYgZGJQb29sLmNvbmZpZykge1xuICAgIGlmIChcImNvbm5lY3Rpb25Db25maWdcIiBpbiBkYlBvb2wuY29uZmlnICYmIGRiUG9vbC5jb25maWcuY29ubmVjdGlvbkNvbmZpZykge1xuICAgICAgcmV0dXJuIGRiUG9vbC5jb25maWcuY29ubmVjdGlvbkNvbmZpZy5pZGxlVGltZW91dCB8fCA2ZTQ7XG4gICAgfVxuICAgIGlmIChcImlkbGVUaW1lb3V0XCIgaW4gZGJQb29sLmNvbmZpZykge1xuICAgICAgcmV0dXJuIHR5cGVvZiBkYlBvb2wuY29uZmlnLmlkbGVUaW1lb3V0ID09PSBcIm51bWJlclwiID8gZGJQb29sLmNvbmZpZy5pZGxlVGltZW91dCA6IDZlNDtcbiAgICB9XG4gIH1cbiAgaWYgKFwicG9vbFRpbWVvdXRcIiBpbiBkYlBvb2wpIHtcbiAgICByZXR1cm4gdHlwZW9mIGRiUG9vbC5wb29sVGltZW91dCA9PT0gXCJudW1iZXJcIiA/IGRiUG9vbC5wb29sVGltZW91dCA6IDZlNDtcbiAgfVxuICBpZiAoXCJpZGxlVGltZW91dFwiIGluIGRiUG9vbCkge1xuICAgIHJldHVybiB0eXBlb2YgZGJQb29sLmlkbGVUaW1lb3V0ID09PSBcIm51bWJlclwiID8gZGJQb29sLmlkbGVUaW1lb3V0IDogMDtcbiAgfVxuICByZXR1cm4gMWU0O1xufVxuY29uc3QgZmFsbGJhY2tEdXJhdGlvbiA9IDE1ICogNjAgKiAxZTM7XG5mdW5jdGlvbiBjYXB0dXJlUmVxdWVzdCgpIHtcbiAgY29uc3QgY29udGV4dCA9ICgwLCBpbXBvcnRfZ2V0X2NvbnRleHQuZ2V0Q29udGV4dCkoKTtcbiAgcmV0dXJuIHtcbiAgICB3YWl0VW50aWw6IGNvbnRleHQud2FpdFVudGlsPy5iaW5kKGNvbnRleHQpLFxuICAgIGRlYWRsaW5lOiAoMCwgaW1wb3J0X2RlYWRsaW5lLmdldERlYWRsaW5lKSgpPy5nZXRUaW1lKClcbiAgfTtcbn1cbmNvbnN0IGlkbGVUaW1lb3V0cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuY29uc3QgYXR0YWNoZWRQZ1Bvb2xzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCk7XG5mdW5jdGlvbiB0cmFja1BnUmVxdWVzdHMocGdQb29sKSB7XG4gIGlmICh0eXBlb2YgcGdQb29sLmNvbm5lY3QgIT09IFwiZnVuY3Rpb25cIilcbiAgICByZXR1cm47XG4gIGNvbnN0IHJlcXVlc3RzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG4gIGNvbnN0IGNvbm5lY3QgPSBwZ1Bvb2wuY29ubmVjdC5iaW5kKHBnUG9vbCk7XG4gIGZ1bmN0aW9uIGNvbm5lY3RXaXRoQ29udGV4dChjYWxsYmFjaykge1xuICAgIGNvbnN0IHJlcXVlc3QgPSBjYXB0dXJlUmVxdWVzdCgpO1xuICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgcmV0dXJuIGNvbm5lY3QoZnVuY3Rpb24oLi4uYXJncykge1xuICAgICAgICBjb25zdCBbZXJyb3IsIGNsaWVudF0gPSBhcmdzO1xuICAgICAgICBpZiAoIWVycm9yICYmIGNsaWVudClcbiAgICAgICAgICByZXF1ZXN0cy5zZXQoY2xpZW50LCByZXF1ZXN0KTtcbiAgICAgICAgY2FsbGJhY2suYXBwbHkodGhpcywgYXJncyk7XG4gICAgICB9KTtcbiAgICB9XG4gICAgcmV0dXJuIGNvbm5lY3QoKS50aGVuKChjbGllbnQpID0+IHtcbiAgICAgIHJlcXVlc3RzLnNldChjbGllbnQsIHJlcXVlc3QpO1xuICAgICAgcmV0dXJuIGNsaWVudDtcbiAgICB9KTtcbiAgfVxuICBwZ1Bvb2wuY29ubmVjdCA9IGNvbm5lY3RXaXRoQ29udGV4dDtcbiAgcmV0dXJuIHJlcXVlc3RzO1xufVxuZnVuY3Rpb24gaXNWZXJjZWxGdW5jdGlvbigpIHtcbiAgcmV0dXJuICEhcHJvY2Vzcy5lbnYuVkVSQ0VMX1VSTCAmJiAhIXByb2Nlc3MuZW52LlZFUkNFTF9SRUdJT047XG59XG5mdW5jdGlvbiB3YWl0VW50aWxJZGxlVGltZW91dChkYlBvb2wsIHJlcXVlc3QgPSBjYXB0dXJlUmVxdWVzdCgpKSB7XG4gIGlmICghaXNWZXJjZWxGdW5jdGlvbigpKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmICghcmVxdWVzdD8ud2FpdFVudGlsKSB7XG4gICAgY29uc29sZS53YXJuKFwiUG9vbCByZWxlYXNlIGV2ZW50IHRyaWdnZXJlZCBvdXRzaWRlIG9mIHJlcXVlc3Qgc2NvcGUuXCIpO1xuICAgIHJldHVybjtcbiAgfVxuICBsZXQgeyB3YWl0VW50aWwgfSA9IHJlcXVlc3Q7XG4gIGxldCBkZWFkbGluZSA9IHJlcXVlc3QuZGVhZGxpbmUgPz8gRGF0ZS5ub3coKSArIGZhbGxiYWNrRHVyYXRpb247XG4gIGNvbnN0IHByZXZpb3VzID0gaWRsZVRpbWVvdXRzLmdldChkYlBvb2wpO1xuICBpZiAocHJldmlvdXMpIHtcbiAgICBpZiAocHJldmlvdXMuZGVhZGxpbmUgPiBkZWFkbGluZSkge1xuICAgICAgd2FpdFVudGlsID0gcHJldmlvdXMud2FpdFVudGlsO1xuICAgICAgZGVhZGxpbmUgPSBwcmV2aW91cy5kZWFkbGluZTtcbiAgICB9XG4gICAgY2xlYXJUaW1lb3V0KHByZXZpb3VzLnRpbWVvdXQpO1xuICAgIHByZXZpb3VzLnJlc29sdmUoKTtcbiAgfVxuICBjb25zdCBpZGxlTWFyZ2luID0gXCJvcHRpb25zXCIgaW4gZGJQb29sICYmIGRiUG9vbC5vcHRpb25zICYmIFwibWF4SWRsZVRpbWVNU1wiIGluIGRiUG9vbC5vcHRpb25zID8gMjAwIDogMTAwO1xuICBjb25zdCB3YWl0VGltZSA9IE1hdGgubWluKFxuICAgIGdldElkbGVUaW1lb3V0KGRiUG9vbCkgKyBpZGxlTWFyZ2luLFxuICAgIE1hdGgubWF4KDEwMCwgZGVhZGxpbmUgLSBEYXRlLm5vdygpIC0gMWUzKVxuICApO1xuICBjb25zdCBwcm9taXNlID0gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICBjb25zdCB0aW1lb3V0ID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoaWRsZVRpbWVvdXRzLmdldChkYlBvb2wpPy50aW1lb3V0ID09PSB0aW1lb3V0KSB7XG4gICAgICAgIGlkbGVUaW1lb3V0cy5kZWxldGUoZGJQb29sKTtcbiAgICAgIH1cbiAgICAgIHJlc29sdmUoKTtcbiAgICAgIGlmIChERUJVRykge1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBcIkRhdGFiYXNlIHBvb2wgaWRsZSB0aW1lb3V0IHJlYWNoZWQuIFJlbGVhc2luZyBjb25uZWN0aW9ucy5cIlxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0sIHdhaXRUaW1lKTtcbiAgICBpZGxlVGltZW91dHMuc2V0KGRiUG9vbCwgeyB0aW1lb3V0LCByZXNvbHZlLCB3YWl0VW50aWwsIGRlYWRsaW5lIH0pO1xuICB9KTtcbiAgd2FpdFVudGlsKHByb21pc2UpO1xufVxuY29uc3QgYXR0YWNoZWRQb3N0Z3Jlc0pzUG9vbHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuY29uc3QgcG9zdGdyZXNKc1F1ZXJ5UmVxdWVzdHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcbmNvbnN0IHBvc3RncmVzSnNDb25uZWN0aW9ucyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5sZXQgcG9zdGdyZXNKc1N1YnNjcmliZWQgPSBmYWxzZTtcbmxldCB3YXJuZWRBbWJpZ3VvdXNQb3N0Z3Jlc0pzUG9vbHMgPSBmYWxzZTtcbmZ1bmN0aW9uIGdldERpYWdub3N0aWNzQ2hhbm5lbCgpIHtcbiAgY29uc3QgZGMgPSBnbG9iYWxUaGlzLnByb2Nlc3M/LmdldEJ1aWx0aW5Nb2R1bGU/LihcIm5vZGU6ZGlhZ25vc3RpY3NfY2hhbm5lbFwiKTtcbiAgcmV0dXJuIHR5cGVvZiBkYz8udHJhY2luZ0NoYW5uZWwgPT09IFwiZnVuY3Rpb25cIiA/IGRjIDogdm9pZCAwO1xufVxuZnVuY3Rpb24gbWF0Y2hQb3N0Z3Jlc0pzUG9vbHModHJhY2UpIHtcbiAgY29uc3QgbWF0Y2hlcyA9IFtdO1xuICBmb3IgKGNvbnN0IHJlZiBvZiBhdHRhY2hlZFBvc3RncmVzSnNQb29scykge1xuICAgIGNvbnN0IHNxbCA9IHJlZi5kZXJlZigpO1xuICAgIGlmICghc3FsKSB7XG4gICAgICBhdHRhY2hlZFBvc3RncmVzSnNQb29scy5kZWxldGUocmVmKTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBpZiAoc3FsLnN0YXRzPy5jb25uZWN0aW9ucyA9PT0gMClcbiAgICAgIGNvbnRpbnVlO1xuICAgIGNvbnN0IHsgZGF0YWJhc2UsIHVzZXIsIGhvc3QsIHBvcnQgfSA9IHNxbC5vcHRpb25zO1xuICAgIGlmIChkYXRhYmFzZSAhPT0gdHJhY2UuZGF0YWJhc2UpXG4gICAgICBjb250aW51ZTtcbiAgICBpZiAodHJhY2UudXNlciAhPSBudWxsICYmIHR5cGVvZiB1c2VyID09PSBcInN0cmluZ1wiICYmIHVzZXIgIT09IHRyYWNlLnVzZXIpIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBpZiAodHJhY2UuaG9zdCAhPSBudWxsICYmIEFycmF5LmlzQXJyYXkoaG9zdCkgJiYgIWhvc3Quc29tZShcbiAgICAgIChoLCBpKSA9PiBoID09PSB0cmFjZS5ob3N0ICYmICh0cmFjZS5wb3J0ID09IG51bGwgfHwgIUFycmF5LmlzQXJyYXkocG9ydCkgfHwgKHBvcnRbaV0gfHwgcG9ydFswXSkgPT09IHRyYWNlLnBvcnQpXG4gICAgKSkge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIG1hdGNoZXMucHVzaChzcWwpO1xuICB9XG4gIHJldHVybiBtYXRjaGVzO1xufVxuZnVuY3Rpb24gaG9sZFBvc3RncmVzSnNDb25uZWN0aW9uKGluZm8pIHtcbiAgZm9yIChjb25zdCBwb29sIG9mIGluZm8ucG9vbHMpIHtcbiAgICB3YWl0VW50aWxJZGxlVGltZW91dChwb29sLCBpbmZvLnJlcXVlc3QpO1xuICB9XG59XG5mdW5jdGlvbiBzdWJzY3JpYmVQb3N0Z3Jlc0pzKGRjKSB7XG4gIGlmIChwb3N0Z3Jlc0pzU3Vic2NyaWJlZClcbiAgICByZXR1cm47XG4gIHBvc3RncmVzSnNTdWJzY3JpYmVkID0gdHJ1ZTtcbiAgZGMudHJhY2luZ0NoYW5uZWwoXCJwb3N0Z3JlczpxdWVyeVwiKS5zdWJzY3JpYmUoe1xuICAgIC8vIGBzdGFydGAgcnVucyBpbiB0aGUgcmVxdWVzdCBpc3N1aW5nIHRoZSBxdWVyeSwgYmVmb3JlIHRoZSBxdWVyeSBoYXMgYVxuICAgIC8vIGNvbm5lY3Rpb24uIENhcHR1cmUgdGhlIHJlcXVlc3QgYWdhaW5zdCB0aGUgdHJhY2Ugb2JqZWN0LiBUaGlzIHJ1bnNcbiAgICAvLyBiZWZvcmUgYW55IEkvTywgaW5jbHVkaW5nIGluIHByZXJlbmRlcnMsIHNvIGl0IG11c3Qgbm90IHJlYWQgdGhlIGNsb2NrLlxuICAgIHN0YXJ0KHRyYWNlKSB7XG4gICAgICBwb3N0Z3Jlc0pzUXVlcnlSZXF1ZXN0cy5zZXQodHJhY2UsIGNhcHR1cmVSZXF1ZXN0KCkpO1xuICAgIH0sXG4gICAgLy8gYGFzeW5jRW5kYCBydW5zIGluIHRoZSBzb2NrZXQncyBhc3luYyBjb250ZXh0LCB3aGljaCBjYW4gYmVsb25nIHRvIGFuXG4gICAgLy8gZWFybGllciByZXF1ZXN0LCBidXQgdGhlIHRyYWNlIG5vdyBjYXJyaWVzIHRoZSBjb25uZWN0aW9uIElELiBNb3ZlIHRoZVxuICAgIC8vIGNhcHR1cmVkIHJlcXVlc3Qgb250byB0aGF0IGNvbm5lY3Rpb24uXG4gICAgYXN5bmNFbmQodHJhY2UpIHtcbiAgICAgIGNvbnN0IHJlcXVlc3QgPSBwb3N0Z3Jlc0pzUXVlcnlSZXF1ZXN0cy5nZXQodHJhY2UpO1xuICAgICAgcG9zdGdyZXNKc1F1ZXJ5UmVxdWVzdHMuZGVsZXRlKHRyYWNlKTtcbiAgICAgIGNvbnN0IHsgY29ubmVjdGlvbiB9ID0gdHJhY2U7XG4gICAgICBpZiAoY29ubmVjdGlvbiA9PSBudWxsIHx8ICFyZXF1ZXN0KVxuICAgICAgICByZXR1cm47XG4gICAgICBsZXQgaW5mbyA9IHBvc3RncmVzSnNDb25uZWN0aW9ucy5nZXQoY29ubmVjdGlvbik7XG4gICAgICBpZiAoaW5mbykge1xuICAgICAgICBpbmZvLnJlcXVlc3QgPSByZXF1ZXN0O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgcG9vbHMgPSBtYXRjaFBvc3RncmVzSnNQb29scyh0cmFjZSk7XG4gICAgICAgIGlmIChwb29scy5sZW5ndGggPT09IDApXG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICBpZiAocG9vbHMubGVuZ3RoID4gMSAmJiAhd2FybmVkQW1iaWd1b3VzUG9zdGdyZXNKc1Bvb2xzKSB7XG4gICAgICAgICAgd2FybmVkQW1iaWd1b3VzUG9zdGdyZXNKc1Bvb2xzID0gdHJ1ZTtcbiAgICAgICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICAgICBcIk11bHRpcGxlIGF0dGFjaGVkIHBvc3RncmVzLmpzIHBvb2xzIHNoYXJlIHRoZSBzYW1lIGRhdGFiYXNlLCB1c2VyLCBob3N0LCBhbmQgcG9ydC4gVGhlIGZ1bmN0aW9uIG1heSBzdGF5IGFsaXZlIGxvbmdlciB0aGFuIG5lY2Vzc2FyeS5cIlxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgICAgaW5mbyA9IHsgcG9vbHMsIGRhdGFiYXNlOiB0cmFjZS5kYXRhYmFzZSwgcmVxdWVzdCB9O1xuICAgICAgICBwb3N0Z3Jlc0pzQ29ubmVjdGlvbnMuc2V0KGNvbm5lY3Rpb24sIGluZm8pO1xuICAgICAgfVxuICAgICAgaWYgKHJlcXVlc3Qud2FpdFVudGlsKVxuICAgICAgICBob2xkUG9zdGdyZXNKc0Nvbm5lY3Rpb24oaW5mbyk7XG4gICAgfVxuICB9KTtcbiAgZGMuc3Vic2NyaWJlKFwicG9zdGdyZXM6cG9vbFwiLCAobWVzc2FnZSkgPT4ge1xuICAgIGNvbnN0IHsgZXZlbnQsIGNvbm5lY3Rpb24sIGRhdGFiYXNlIH0gPSBtZXNzYWdlID8/IHt9O1xuICAgIGlmIChjb25uZWN0aW9uID09IG51bGwpXG4gICAgICByZXR1cm47XG4gICAgaWYgKGV2ZW50ID09PSBcImNsb3NlXCIpIHtcbiAgICAgIHBvc3RncmVzSnNDb25uZWN0aW9ucy5kZWxldGUoY29ubmVjdGlvbik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChldmVudCAhPT0gXCJpZGxlXCIpXG4gICAgICByZXR1cm47XG4gICAgY29uc3QgaW5mbyA9IHBvc3RncmVzSnNDb25uZWN0aW9ucy5nZXQoY29ubmVjdGlvbik7XG4gICAgaWYgKCFpbmZvIHx8IGluZm8uZGF0YWJhc2UgIT09IGRhdGFiYXNlKVxuICAgICAgcmV0dXJuO1xuICAgIGlmIChERUJVRykge1xuICAgICAgY29uc29sZS5sb2coXCJwb3N0Z3Jlcy5qcyBjb25uZWN0aW9uIGlkbGVcIik7XG4gICAgfVxuICAgIGhvbGRQb3N0Z3Jlc0pzQ29ubmVjdGlvbihpbmZvKTtcbiAgfSk7XG59XG5mdW5jdGlvbiBhdHRhY2hQb3N0Z3Jlc0pzUG9vbChzcWwpIHtcbiAgZm9yIChjb25zdCByZWYgb2YgYXR0YWNoZWRQb3N0Z3Jlc0pzUG9vbHMpIHtcbiAgICBpZiAocmVmLmRlcmVmKCkgPT09IHNxbClcbiAgICAgIHJldHVybjtcbiAgfVxuICBpZiAoc3FsLnN0YXRzID09PSB2b2lkIDApIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBcIlVuc3VwcG9ydGVkIHBvc3RncmVzLmpzIHZlcnNpb24uIGF0dGFjaERhdGFiYXNlUG9vbCByZXF1aXJlcyBwb3N0Z3Jlcy5qcyB2NCBvciBsYXRlci5cIlxuICAgICk7XG4gIH1cbiAgaWYgKCFzcWwub3B0aW9ucy5pZGxlX3RpbWVvdXQpIHtcbiAgICBjb25zb2xlLndhcm4oXG4gICAgICBcInBvc3RncmVzLmpzIHBvb2wgaGFzIG5vIGlkbGVfdGltZW91dCBzZXQsIHNvIGlkbGUgY29ubmVjdGlvbnMgYXJlIG5ldmVyIGNsb3NlZC4gU2V0IGlkbGVfdGltZW91dCB0byB1c2UgYXR0YWNoRGF0YWJhc2VQb29sLlwiXG4gICAgKTtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKCFpc1ZlcmNlbEZ1bmN0aW9uKCkpXG4gICAgcmV0dXJuO1xuICBjb25zdCBkYyA9IGdldERpYWdub3N0aWNzQ2hhbm5lbCgpO1xuICBpZiAoIWRjKSB7XG4gICAgY29uc29sZS53YXJuKFxuICAgICAgXCJhdHRhY2hEYXRhYmFzZVBvb2wgY291bGQgbm90IGxvYWQgbm9kZTpkaWFnbm9zdGljc19jaGFubmVsLCB3aGljaCBwb3N0Z3Jlcy5qcyBzdXBwb3J0IHJlcXVpcmVzLlwiXG4gICAgKTtcbiAgICByZXR1cm47XG4gIH1cbiAgYXR0YWNoZWRQb3N0Z3Jlc0pzUG9vbHMuYWRkKG5ldyBXZWFrUmVmKHNxbCkpO1xuICBzdWJzY3JpYmVQb3N0Z3Jlc0pzKGRjKTtcbn1cbmZ1bmN0aW9uIGF0dGFjaERhdGFiYXNlUG9vbChkYlBvb2wpIHtcbiAgaWYgKGlzUG9zdGdyZXNKc1NxbChkYlBvb2wpKSB7XG4gICAgYXR0YWNoUG9zdGdyZXNKc1Bvb2woZGJQb29sKTtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKFwib25cIiBpbiBkYlBvb2wgJiYgZGJQb29sLm9uICYmIFwib3B0aW9uc1wiIGluIGRiUG9vbCAmJiBcImlkbGVUaW1lb3V0TWlsbGlzXCIgaW4gZGJQb29sLm9wdGlvbnMpIHtcbiAgICBjb25zdCBwZ1Bvb2wgPSBkYlBvb2w7XG4gICAgaWYgKGF0dGFjaGVkUGdQb29scy5oYXMocGdQb29sKSlcbiAgICAgIHJldHVybjtcbiAgICBjb25zdCByZXF1ZXN0cyA9IHRyYWNrUGdSZXF1ZXN0cyhwZ1Bvb2wpO1xuICAgIHBnUG9vbC5vbihcInJlbGVhc2VcIiwgKF9lcnJvciwgY2xpZW50KSA9PiB7XG4gICAgICBpZiAoREVCVUcpIHtcbiAgICAgICAgY29uc29sZS5sb2coXCJDbGllbnQgcmVsZWFzZWQgZnJvbSBwb29sXCIpO1xuICAgICAgfVxuICAgICAgY29uc3QgcmVxdWVzdCA9IHJlcXVlc3RzID8gKGNsaWVudCAmJiByZXF1ZXN0cy5nZXQoY2xpZW50KSkgPz8gbnVsbCA6IGNhcHR1cmVSZXF1ZXN0KCk7XG4gICAgICBpZiAoY2xpZW50KVxuICAgICAgICByZXF1ZXN0cz8uZGVsZXRlKGNsaWVudCk7XG4gICAgICB3YWl0VW50aWxJZGxlVGltZW91dChkYlBvb2wsIHJlcXVlc3QpO1xuICAgIH0pO1xuICAgIGF0dGFjaGVkUGdQb29scy5hZGQocGdQb29sKTtcbiAgICByZXR1cm47XG4gIH0gZWxzZSBpZiAoXCJvblwiIGluIGRiUG9vbCAmJiBkYlBvb2wub24gJiYgXCJjb25maWdcIiBpbiBkYlBvb2wgJiYgZGJQb29sLmNvbmZpZyAmJiBcImNvbm5lY3Rpb25Db25maWdcIiBpbiBkYlBvb2wuY29uZmlnKSB7XG4gICAgY29uc3QgbXlzcWxQb29sID0gZGJQb29sO1xuICAgIG15c3FsUG9vbC5vbihcInJlbGVhc2VcIiwgKCkgPT4ge1xuICAgICAgaWYgKERFQlVHKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiTXlTUUwgY2xpZW50IHJlbGVhc2VkIGZyb20gcG9vbFwiKTtcbiAgICAgIH1cbiAgICAgIHdhaXRVbnRpbElkbGVUaW1lb3V0KGRiUG9vbCk7XG4gICAgfSk7XG4gICAgcmV0dXJuO1xuICB9IGVsc2UgaWYgKFwib25cIiBpbiBkYlBvb2wgJiYgZGJQb29sLm9uICYmIFwiY29uZmlnXCIgaW4gZGJQb29sICYmIGRiUG9vbC5jb25maWcgJiYgXCJpZGxlVGltZW91dFwiIGluIGRiUG9vbC5jb25maWcpIHtcbiAgICBjb25zdCBteXNxbDJQb29sID0gZGJQb29sO1xuICAgIG15c3FsMlBvb2wub24oXCJyZWxlYXNlXCIsICgpID0+IHtcbiAgICAgIGlmIChERUJVRykge1xuICAgICAgICBjb25zb2xlLmxvZyhcIk15U1FMMi9NYXJpYURCIGNsaWVudCByZWxlYXNlZCBmcm9tIHBvb2xcIik7XG4gICAgICB9XG4gICAgICB3YWl0VW50aWxJZGxlVGltZW91dChkYlBvb2wpO1xuICAgIH0pO1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAoXCJvblwiIGluIGRiUG9vbCAmJiBkYlBvb2wub24gJiYgXCJvcHRpb25zXCIgaW4gZGJQb29sICYmIGRiUG9vbC5vcHRpb25zICYmIFwibWF4SWRsZVRpbWVNU1wiIGluIGRiUG9vbC5vcHRpb25zKSB7XG4gICAgY29uc3QgbW9uZ29Qb29sID0gZGJQb29sO1xuICAgIG1vbmdvUG9vbC5vbihcImNvbm5lY3Rpb25DaGVja2VkSW5cIiwgKCkgPT4ge1xuICAgICAgaWYgKERFQlVHKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiTW9uZ29EQiBjb25uZWN0aW9uIGNoZWNrZWQgaW5cIik7XG4gICAgICB9XG4gICAgICB3YWl0VW50aWxJZGxlVGltZW91dChkYlBvb2wpO1xuICAgIH0pO1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAoXCJvblwiIGluIGRiUG9vbCAmJiBkYlBvb2wub24gJiYgXCJvcHRpb25zXCIgaW4gZGJQb29sICYmIGRiUG9vbC5vcHRpb25zICYmIFwic29ja2V0XCIgaW4gZGJQb29sLm9wdGlvbnMpIHtcbiAgICBjb25zdCByZWRpc1Bvb2wgPSBkYlBvb2w7XG4gICAgcmVkaXNQb29sLm9uKFwiZW5kXCIsICgpID0+IHtcbiAgICAgIGlmIChERUJVRykge1xuICAgICAgICBjb25zb2xlLmxvZyhcIlJlZGlzIGNvbm5lY3Rpb24gZW5kZWRcIik7XG4gICAgICB9XG4gICAgICB3YWl0VW50aWxJZGxlVGltZW91dChkYlBvb2wpO1xuICAgIH0pO1xuICAgIHJldHVybjtcbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoXCJVbnN1cHBvcnRlZCBkYXRhYmFzZSBwb29sIHR5cGVcIik7XG59XG5jb25zdCBleHBlcmltZW50YWxfYXR0YWNoRGF0YWJhc2VQb29sID0gYXR0YWNoRGF0YWJhc2VQb29sO1xuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIGF0dGFjaERhdGFiYXNlUG9vbCxcbiAgZXhwZXJpbWVudGFsX2F0dGFjaERhdGFiYXNlUG9vbFxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIHB1cmdlX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KHB1cmdlX2V4cG9ydHMsIHtcbiAgZGFuZ2Vyb3VzbHlEZWxldGVCeVNyY0ltYWdlOiAoKSA9PiBkYW5nZXJvdXNseURlbGV0ZUJ5U3JjSW1hZ2UsXG4gIGRhbmdlcm91c2x5RGVsZXRlQnlUYWc6ICgpID0+IGRhbmdlcm91c2x5RGVsZXRlQnlUYWcsXG4gIGludmFsaWRhdGVCeVNyY0ltYWdlOiAoKSA9PiBpbnZhbGlkYXRlQnlTcmNJbWFnZSxcbiAgaW52YWxpZGF0ZUJ5VGFnOiAoKSA9PiBpbnZhbGlkYXRlQnlUYWdcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMocHVyZ2VfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4uL2dldC1jb250ZXh0XCIpO1xuY29uc3QgaW52YWxpZGF0ZUJ5VGFnID0gKHRhZykgPT4ge1xuICBjb25zdCBhcGkgPSAoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkucHVyZ2U7XG4gIGlmIChhcGkpIHtcbiAgICByZXR1cm4gYXBpLmludmFsaWRhdGVCeVRhZyh0YWcpO1xuICB9XG4gIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbn07XG5jb25zdCBkYW5nZXJvdXNseURlbGV0ZUJ5VGFnID0gKHRhZywgb3B0aW9ucykgPT4ge1xuICBjb25zdCBhcGkgPSAoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkucHVyZ2U7XG4gIGlmIChhcGkpIHtcbiAgICByZXR1cm4gYXBpLmRhbmdlcm91c2x5RGVsZXRlQnlUYWcodGFnLCBvcHRpb25zKTtcbiAgfVxuICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG59O1xuY29uc3QgaW52YWxpZGF0ZUJ5U3JjSW1hZ2UgPSAoc3JjKSA9PiB7XG4gIGNvbnN0IGFwaSA9ICgwLCBpbXBvcnRfZ2V0X2NvbnRleHQuZ2V0Q29udGV4dCkoKS5wdXJnZTtcbiAgcmV0dXJuIGFwaSA/IGFwaS5pbnZhbGlkYXRlQnlTcmNJbWFnZShzcmMpIDogUHJvbWlzZS5yZXNvbHZlKCk7XG59O1xuY29uc3QgZGFuZ2Vyb3VzbHlEZWxldGVCeVNyY0ltYWdlID0gKHNyYywgb3B0aW9ucykgPT4ge1xuICBjb25zdCBhcGkgPSAoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkucHVyZ2U7XG4gIHJldHVybiBhcGkgPyBhcGkuZGFuZ2Vyb3VzbHlEZWxldGVCeVNyY0ltYWdlKHNyYywgb3B0aW9ucykgOiBQcm9taXNlLnJlc29sdmUoKTtcbn07XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgZGFuZ2Vyb3VzbHlEZWxldGVCeVNyY0ltYWdlLFxuICBkYW5nZXJvdXNseURlbGV0ZUJ5VGFnLFxuICBpbnZhbGlkYXRlQnlTcmNJbWFnZSxcbiAgaW52YWxpZGF0ZUJ5VGFnXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgYWRkY2FjaGV0YWdfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoYWRkY2FjaGV0YWdfZXhwb3J0cywge1xuICBhZGRDYWNoZVRhZzogKCkgPT4gYWRkQ2FjaGVUYWdcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoYWRkY2FjaGV0YWdfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4uL2dldC1jb250ZXh0XCIpO1xuY29uc3QgYWRkQ2FjaGVUYWcgPSAodGFnKSA9PiB7XG4gIGNvbnN0IGFkZENhY2hlVGFnMiA9ICgwLCBpbXBvcnRfZ2V0X2NvbnRleHQuZ2V0Q29udGV4dCkoKS5hZGRDYWNoZVRhZztcbiAgaWYgKGFkZENhY2hlVGFnMikge1xuICAgIHJldHVybiBhZGRDYWNoZVRhZzIodGFnKTtcbiAgfVxuICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG59O1xuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIGFkZENhY2hlVGFnXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZSA9IE9iamVjdC5jcmVhdGU7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19nZXRQcm90b09mID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0VTTSA9IChtb2QsIGlzTm9kZU1vZGUsIHRhcmdldCkgPT4gKHRhcmdldCA9IG1vZCAhPSBudWxsID8gX19jcmVhdGUoX19nZXRQcm90b09mKG1vZCkpIDoge30sIF9fY29weVByb3BzKFxuICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNXG4gIC8vIGZpbGUgdGhhdCBoYXMgYmVlbiBjb252ZXJ0ZWQgdG8gYSBDb21tb25KUyBmaWxlIHVzaW5nIGEgQmFiZWwtXG4gIC8vIGNvbXBhdGlibGUgdHJhbnNmb3JtIChpLmUuIFwiX19lc01vZHVsZVwiIGhhcyBub3QgYmVlbiBzZXQpLCB0aGVuIHNldFxuICAvLyBcImRlZmF1bHRcIiB0byB0aGUgQ29tbW9uSlMgXCJtb2R1bGUuZXhwb3J0c1wiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuXG4gIGlzTm9kZU1vZGUgfHwgIW1vZCB8fCAhbW9kLl9fZXNNb2R1bGUgPyBfX2RlZlByb3AodGFyZ2V0LCBcImRlZmF1bHRcIiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LFxuICBtb2RcbikpO1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgd2Vic29ja2V0X2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KHdlYnNvY2tldF9leHBvcnRzLCB7XG4gIGV4cGVyaW1lbnRhbF91cGdyYWRlV2ViU29ja2V0OiAoKSA9PiBleHBlcmltZW50YWxfdXBncmFkZVdlYlNvY2tldCxcbiAgdXBncmFkZVdlYlNvY2tldDogKCkgPT4gdXBncmFkZVdlYlNvY2tldFxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyh3ZWJzb2NrZXRfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4uL2dldC1jb250ZXh0XCIpO1xuY29uc3QgREVGQVVMVF9NQVhfUEFZTE9BRCA9IDI1NiAqIDEwMjQ7XG5hc3luYyBmdW5jdGlvbiBsb2FkV2ViU29ja2V0U2VydmVyKCkge1xuICB0cnkge1xuICAgIGNvbnN0IHdzID0gYXdhaXQgaW1wb3J0KFwid3NcIik7XG4gICAgcmV0dXJuIHdzLldlYlNvY2tldFNlcnZlcjtcbiAgfSBjYXRjaCB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgJ1RoZSBcIndzXCIgcGFja2FnZSBpcyByZXF1aXJlZCBmb3IgdXBncmFkZVdlYlNvY2tldCgpLiBJbnN0YWxsIGl0IHdpdGg6IG5wbSBpbnN0YWxsIHdzJ1xuICAgICk7XG4gIH1cbn1cbmFzeW5jIGZ1bmN0aW9uIHVwZ3JhZGVXZWJTb2NrZXQoaGFuZGxlciwgb3B0aW9ucyA9IHt9KSB7XG4gIGNvbnN0IGN0eCA9ICgwLCBpbXBvcnRfZ2V0X2NvbnRleHQuZ2V0Q29udGV4dCkoKTtcbiAgaWYgKHR5cGVvZiBjdHgudXBncmFkZVdlYlNvY2tldCAhPT0gXCJmdW5jdGlvblwiKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgXCJ1cGdyYWRlV2ViU29ja2V0IGlzIG5vdCBhdmFpbGFibGUgaW4gdGhlIGN1cnJlbnQgcnVudGltZSBlbnZpcm9ubWVudC4gVGhpcyBmZWF0dXJlIHJlcXVpcmVzIGEgVmVyY2VsIHJ1bnRpbWUgdGhhdCBzdXBwb3J0cyBXZWJTb2NrZXQgdXBncmFkZXMuXCJcbiAgICApO1xuICB9XG4gIGNvbnN0IFdlYlNvY2tldFNlcnZlciA9IGF3YWl0IGxvYWRXZWJTb2NrZXRTZXJ2ZXIoKTtcbiAgY29uc3QgeyByZXEsIHNvY2tldCwgaGVhZCB9ID0gY3R4LnVwZ3JhZGVXZWJTb2NrZXQoKTtcbiAgY29uc3Qgd3NzID0gbmV3IFdlYlNvY2tldFNlcnZlcih7XG4gICAgbm9TZXJ2ZXI6IHRydWUsXG4gICAgbWF4UGF5bG9hZDogb3B0aW9ucy5tYXhQYXlsb2FkID8/IERFRkFVTFRfTUFYX1BBWUxPQURcbiAgfSk7XG4gIGNvbnN0IHdzID0gYXdhaXQgbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGNvbnN0IGNsZWFudXAgPSAoKSA9PiB7XG4gICAgICBzb2NrZXQucmVtb3ZlTGlzdGVuZXIoXCJlcnJvclwiLCBvbkVycm9yKTtcbiAgICAgIHNvY2tldC5yZW1vdmVMaXN0ZW5lcihcImNsb3NlXCIsIG9uQ2xvc2UpO1xuICAgIH07XG4gICAgY29uc3QgcmVqZWN0VXBncmFkZSA9IChlcnIpID0+IHtcbiAgICAgIGNsZWFudXAoKTtcbiAgICAgIGlmIChlcnIgaW5zdGFuY2VvZiBFcnJvcikge1xuICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgZXJyb3IgPSBuZXcgRXJyb3IoXCJXZWJTb2NrZXQgdXBncmFkZSBmYWlsZWRcIik7XG4gICAgICBlcnJvci5jYXVzZSA9IGVycjtcbiAgICAgIHJlamVjdChlcnJvcik7XG4gICAgfTtcbiAgICBjb25zdCByZXNvbHZlVXBncmFkZSA9ICh3czIpID0+IHtcbiAgICAgIGNsZWFudXAoKTtcbiAgICAgIHJlc29sdmUod3MyKTtcbiAgICB9O1xuICAgIGNvbnN0IG9uRXJyb3IgPSAoZXJyKSA9PiByZWplY3RVcGdyYWRlKGVycik7XG4gICAgY29uc3Qgb25DbG9zZSA9ICgpID0+IHJlamVjdFVwZ3JhZGUoXG4gICAgICBuZXcgRXJyb3IoXCJzb2NrZXQgY2xvc2VkIGJlZm9yZSB0aGUgV2ViU29ja2V0IHVwZ3JhZGUgY29tcGxldGVkXCIpXG4gICAgKTtcbiAgICBzb2NrZXQub25jZShcImVycm9yXCIsIG9uRXJyb3IpO1xuICAgIHNvY2tldC5vbmNlKFwiY2xvc2VcIiwgb25DbG9zZSk7XG4gICAgdHJ5IHtcbiAgICAgIHdzcy5oYW5kbGVVcGdyYWRlKHJlcSwgc29ja2V0LCBoZWFkLCByZXNvbHZlVXBncmFkZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICByZWplY3RVcGdyYWRlKGVycik7XG4gICAgfVxuICB9KTtcbiAgdHJ5IHtcbiAgICBhd2FpdCBoYW5kbGVyKHdzKTtcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgd3MuY2xvc2UoMTAxMSwgXCJXZWJTb2NrZXQgaGFuZGxlciBmYWlsZWRcIik7XG4gICAgdGhyb3cgZXJyO1xuICB9XG4gIHJldHVybiBuZXcgUmVzcG9uc2UobnVsbCwgeyBzdGF0dXM6IDIwNCB9KTtcbn1cbmNvbnN0IGV4cGVyaW1lbnRhbF91cGdyYWRlV2ViU29ja2V0ID0gdXBncmFkZVdlYlNvY2tldDtcbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBleHBlcmltZW50YWxfdXBncmFkZVdlYlNvY2tldCxcbiAgdXBncmFkZVdlYlNvY2tldFxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIHVudGlsX2Fib3J0ZWRfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQodW50aWxfYWJvcnRlZF9leHBvcnRzLCB7XG4gIHVudGlsQWJvcnRlZDogKCkgPT4gdW50aWxBYm9ydGVkXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKHVudGlsX2Fib3J0ZWRfZXhwb3J0cyk7XG5mdW5jdGlvbiB1bnRpbEFib3J0ZWQocHJvbWlzZSwgc2lnbmFsKSB7XG4gIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgY29uc3Qgb25BYm9ydCA9ICgpID0+IHJlamVjdChzaWduYWwucmVhc29uKTtcbiAgICBpZiAoc2lnbmFsLmFib3J0ZWQpIHtcbiAgICAgIG9uQWJvcnQoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2lnbmFsLmFkZEV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCBvbkFib3J0LCB7IG9uY2U6IHRydWUgfSk7XG4gICAgcHJvbWlzZS50aGVuKFxuICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgIHNpZ25hbC5yZW1vdmVFdmVudExpc3RlbmVyKFwiYWJvcnRcIiwgb25BYm9ydCk7XG4gICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgfSxcbiAgICAgIChlcnJvcikgPT4ge1xuICAgICAgICBzaWduYWwucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIG9uQWJvcnQpO1xuICAgICAgICByZWplY3QoZXJyb3IpO1xuICAgICAgfVxuICAgICk7XG4gIH0pO1xufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIHVudGlsQWJvcnRlZFxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIHZlcnNpb25fZXhwb3J0cyA9IHt9O1xuX19leHBvcnQodmVyc2lvbl9leHBvcnRzLCB7XG4gIHZlcnNpb246ICgpID0+IHZlcnNpb25cbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlModmVyc2lvbl9leHBvcnRzKTtcbmNvbnN0IHZlcnNpb24gPSBcIjYuMC44XCI7XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgdmVyc2lvblxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGV4Y2hhbmdlX3ZlcmNlbF9vaWRjX3Rva2VuX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGV4Y2hhbmdlX3ZlcmNlbF9vaWRjX3Rva2VuX2V4cG9ydHMsIHtcbiAgZXhjaGFuZ2VQbGF0Zm9ybVZlcmNlbE9pZGNUb2tlbjogKCkgPT4gZXhjaGFuZ2VQbGF0Zm9ybVZlcmNlbE9pZGNUb2tlbixcbiAgZXhjaGFuZ2VWZXJjZWxPaWRjVG9rZW46ICgpID0+IGV4Y2hhbmdlVmVyY2VsT2lkY1Rva2VuXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGV4Y2hhbmdlX3ZlcmNlbF9vaWRjX3Rva2VuX2V4cG9ydHMpO1xudmFyIGltcG9ydF91bnRpbF9hYm9ydGVkID0gcmVxdWlyZShcIi4vdW50aWwtYWJvcnRlZFwiKTtcbnZhciBpbXBvcnRfdmVyc2lvbiA9IHJlcXVpcmUoXCIuL3ZlcnNpb25cIik7XG5jbGFzcyBUb2tlbkNhY2hlIHtcbiAgY29uc3RydWN0b3IobWF4RW50cmllcykge1xuICAgIHRoaXMubWF4RW50cmllcyA9IG1heEVudHJpZXM7XG4gICAgdGhpcy5lbnRyaWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcbiAgfVxuICAvKipcbiAgICogUmV0dXJucyB0aGUgZW50cnkgZm9yIHRoZSBrZXkgd2hlbiBwcmVzZW50IGFuZCB1bmV4cGlyZWQsIHJlZnJlc2hpbmcgaXRzXG4gICAqIHJlY2VuY3kgZm9yIExSVSBldmljdGlvbi4gRXhwaXJlZCBlbnRyaWVzIGFyZSByZW1vdmVkIG9uIGFjY2Vzcy5cbiAgICovXG4gIGdldChrZXkpIHtcbiAgICBjb25zdCBlbnRyeSA9IHRoaXMuZW50cmllcy5nZXQoa2V5KTtcbiAgICBpZiAoZW50cnkgPT09IHZvaWQgMCkge1xuICAgICAgcmV0dXJuIHZvaWQgMDtcbiAgICB9XG4gICAgaWYgKGVudHJ5LmV4cGlyZXNBdCA8PSBEYXRlLm5vdygpKSB7XG4gICAgICB0aGlzLmVudHJpZXMuZGVsZXRlKGtleSk7XG4gICAgICByZXR1cm4gdm9pZCAwO1xuICAgIH1cbiAgICB0aGlzLmVudHJpZXMuZGVsZXRlKGtleSk7XG4gICAgdGhpcy5lbnRyaWVzLnNldChrZXksIGVudHJ5KTtcbiAgICByZXR1cm4gZW50cnk7XG4gIH1cbiAgLyoqXG4gICAqIFN0b3JlcyBhbiBlbnRyeSB1bmRlciB0aGUga2V5IGFuZCBldmljdHMgdGhlIGxlYXN0LXJlY2VudGx5LXVzZWQgZW50cmllc1xuICAgKiBvbmNlIHRoZSBjYWNoZSBleGNlZWRzIGl0cyBzaXplIGxpbWl0LlxuICAgKi9cbiAgc2V0KGtleSwgZW50cnkpIHtcbiAgICB0aGlzLmVudHJpZXMuZGVsZXRlKGtleSk7XG4gICAgdGhpcy5lbnRyaWVzLnNldChrZXksIGVudHJ5KTtcbiAgICB3aGlsZSAodGhpcy5lbnRyaWVzLnNpemUgPiB0aGlzLm1heEVudHJpZXMpIHtcbiAgICAgIGNvbnN0IG9sZGVzdCA9IHRoaXMuZW50cmllcy5rZXlzKCkubmV4dCgpLnZhbHVlO1xuICAgICAgaWYgKG9sZGVzdCA9PT0gdm9pZCAwKSB7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgdGhpcy5lbnRyaWVzLmRlbGV0ZShvbGRlc3QpO1xuICAgIH1cbiAgfVxufVxuY29uc3QgTUFYX0NBQ0hFX0VOVFJJRVMgPSAxZTM7XG5jb25zdCB0b2tlbkNhY2hlID0gbmV3IFRva2VuQ2FjaGUoTUFYX0NBQ0hFX0VOVFJJRVMpO1xuYXN5bmMgZnVuY3Rpb24gZ2V0Q2FjaGVLZXkoc291cmNlLCBvcHRpb25zKSB7XG4gIGNvbnN0IGlucHV0ID0gSlNPTi5zdHJpbmdpZnkoW3NvdXJjZSwgb3B0aW9ucy5hdWRpZW5jZSwgb3B0aW9ucy5qdGldKTtcbiAgY29uc3QgZGlnZXN0ID0gYXdhaXQgY3J5cHRvLnN1YnRsZS5kaWdlc3QoXG4gICAgXCJTSEEtMjU2XCIsXG4gICAgbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKGlucHV0KVxuICApO1xuICByZXR1cm4gQXJyYXkuZnJvbShuZXcgVWludDhBcnJheShkaWdlc3QpKS5tYXAoKGJ5dGUpID0+IGJ5dGUudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDIsIFwiMFwiKSkuam9pbihcIlwiKTtcbn1cbmNvbnN0IFJFRlJFU0hfTUFSR0lOX01TID0gNjAgKiA2MCAqIDFlMztcbmNvbnN0IFJFRlJFU0hfSklUVEVSX01TID0gNSAqIDYwICogMWUzO1xuY29uc3QgTUlOX1JFTUFJTklOR19NUyA9IDUgKiA2MCAqIDFlMztcbmNvbnN0IFJBVEVfTElNSVRfUkVUUklFUyA9IDM7XG5jb25zdCBSRVRSWV9ERUxBWV9NUyA9IDM1MDA7XG5jb25zdCBSRVRSWV9KSVRURVJfTVMgPSAxNTAwO1xuY29uc3QgUkVGUkVTSF9SRVRSWV9ERUxBWV9NUyA9IDVlMztcbmNvbnN0IE1BWF9SRUZSRVNIX1JFVFJZX0RFTEFZX01TID0gM2U0O1xuY29uc3QgaW5GbGlnaHQgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuYXN5bmMgZnVuY3Rpb24gZXhjaGFuZ2VWZXJjZWxPaWRjVG9rZW4ob3B0aW9ucykge1xuICByZXR1cm4gZXhjaGFuZ2Uob3B0aW9ucywgdm9pZCAwLCAwKTtcbn1cbmFzeW5jIGZ1bmN0aW9uIGV4Y2hhbmdlUGxhdGZvcm1WZXJjZWxPaWRjVG9rZW4ob3B0aW9ucykge1xuICByZXR1cm4gZXhjaGFuZ2UoXG4gICAgb3B0aW9ucyxcbiAgICByZWFkUGxhdGZvcm1Ub2tlbihvcHRpb25zLnRva2VuKSxcbiAgICBNYXRoLm1heChNSU5fUkVNQUlOSU5HX01TLCBvcHRpb25zLmV4cGlyYXRpb25CdWZmZXJNcyA/PyAwKVxuICApO1xufVxuZnVuY3Rpb24gcmVhZFBsYXRmb3JtVG9rZW4odG9rZW4pIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBwYXlsb2FkID0gdG9rZW4uc3BsaXQoXCIuXCIpWzFdLnJlcGxhY2UoLy0vZywgXCIrXCIpLnJlcGxhY2UoL18vZywgXCIvXCIpO1xuICAgIGNvbnN0IHsgaWF0LCBuYmYsIGV4cCwgLi4uY2xhaW1zIH0gPSBKU09OLnBhcnNlKGF0b2IocGF5bG9hZCkpO1xuICAgIGlmICh0eXBlb2YgZXhwID09PSBcIm51bWJlclwiKSB7XG4gICAgICByZXR1cm4geyBjbGFpbXM6IEpTT04uc3RyaW5naWZ5KGNsYWltcyksIGV4cGlyZXNBdDogZXhwICogMWUzIH07XG4gICAgfVxuICB9IGNhdGNoIChfZXJyb3IpIHtcbiAgfVxuICByZXR1cm4gdm9pZCAwO1xufVxuYXN5bmMgZnVuY3Rpb24gZXhjaGFuZ2Uob3B0aW9ucywgcGxhdGZvcm0sIG1pblJlbWFpbmluZ01zKSB7XG4gIGlmIChvcHRpb25zLnNpZ25hbD8uYWJvcnRlZCkge1xuICAgIHRocm93IG9wdGlvbnMuc2lnbmFsLnJlYXNvbjtcbiAgfVxuICBjb25zdCBjYWNoZUtleSA9IGF3YWl0IGdldENhY2hlS2V5KFxuICAgIHBsYXRmb3JtID09PSB2b2lkIDAgPyBgdG9rZW46JHtvcHRpb25zLnRva2VufWAgOiBgY2xhaW1zOiR7cGxhdGZvcm0uY2xhaW1zfWAsXG4gICAgb3B0aW9uc1xuICApO1xuICBjb25zdCBjYWNoZWQgPSBvcHRpb25zLnNraXBDYWNoZSA/IHZvaWQgMCA6IHRva2VuQ2FjaGUuZ2V0KGNhY2hlS2V5KTtcbiAgaWYgKGNhY2hlZCAhPT0gdm9pZCAwKSB7XG4gICAgaWYgKHBsYXRmb3JtID09PSB2b2lkIDAgfHwgY2FjaGVkLmV4cGlyZXNBdCA+PSBwbGF0Zm9ybS5leHBpcmVzQXQpIHtcbiAgICAgIHJldHVybiBjYWNoZWQudG9rZW47XG4gICAgfVxuICAgIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gICAgaWYgKGNhY2hlZC5leHBpcmVzQXQgLSBub3cgPj0gbWluUmVtYWluaW5nTXMpIHtcbiAgICAgIGlmIChub3cgPj0gY2FjaGVkLnJlZnJlc2hBdCkge1xuICAgICAgICBleGNoYW5nZVNoYXJlZChjYWNoZUtleSwgb3B0aW9ucyk7XG4gICAgICB9XG4gICAgICByZXR1cm4gY2FjaGVkLnRva2VuO1xuICAgIH1cbiAgfVxuICBjb25zdCByZXF1ZXN0ID0gZXhjaGFuZ2VTaGFyZWQoY2FjaGVLZXksIG9wdGlvbnMpO1xuICByZXR1cm4gb3B0aW9ucy5zaWduYWwgPyAoMCwgaW1wb3J0X3VudGlsX2Fib3J0ZWQudW50aWxBYm9ydGVkKShyZXF1ZXN0LCBvcHRpb25zLnNpZ25hbCkgOiByZXF1ZXN0O1xufVxuZnVuY3Rpb24gZXhjaGFuZ2VTaGFyZWQoY2FjaGVLZXksIG9wdGlvbnMpIHtcbiAgbGV0IHJlcXVlc3QgPSBpbkZsaWdodC5nZXQoY2FjaGVLZXkpO1xuICBpZiAocmVxdWVzdCA9PT0gdm9pZCAwKSB7XG4gICAgcmVxdWVzdCA9IHJlcXVlc3RFeGNoYW5nZShvcHRpb25zKS50aGVuKFxuICAgICAgKHsgdG9rZW4sIGV4cGlyeSB9KSA9PiB7XG4gICAgICAgIGNvbnN0IGV4cGlyZXNBdCA9IChleHBpcnkgPz8gMCkgKiAxZTM7XG4gICAgICAgIGlmIChleHBpcmVzQXQgPiBEYXRlLm5vdygpKSB7XG4gICAgICAgICAgY29uc3QgcmVmcmVzaEF0ID0gZXhwaXJlc0F0IC0gUkVGUkVTSF9NQVJHSU5fTVMgLSBNYXRoLnJhbmRvbSgpICogUkVGUkVTSF9KSVRURVJfTVM7XG4gICAgICAgICAgdG9rZW5DYWNoZS5zZXQoY2FjaGVLZXksIHtcbiAgICAgICAgICAgIHRva2VuLFxuICAgICAgICAgICAgZXhwaXJlc0F0LFxuICAgICAgICAgICAgcmVmcmVzaEF0LFxuICAgICAgICAgICAgZmFpbHVyZXM6IDBcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdG9rZW47XG4gICAgICB9LFxuICAgICAgKGVycm9yKSA9PiB7XG4gICAgICAgIGNvbnN0IGNhY2hlZCA9IHRva2VuQ2FjaGUuZ2V0KGNhY2hlS2V5KTtcbiAgICAgICAgaWYgKGNhY2hlZCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgY2FjaGVkLmZhaWx1cmVzICs9IDE7XG4gICAgICAgICAgY2FjaGVkLnJlZnJlc2hBdCA9IERhdGUubm93KCkgKyBnZXRSZWZyZXNoUmV0cnlEZWxheU1zKGNhY2hlZC5mYWlsdXJlcyk7XG4gICAgICAgIH1cbiAgICAgICAgdGhyb3cgZXJyb3I7XG4gICAgICB9XG4gICAgKS5maW5hbGx5KCgpID0+IHtcbiAgICAgIGluRmxpZ2h0LmRlbGV0ZShjYWNoZUtleSk7XG4gICAgfSk7XG4gICAgcmVxdWVzdC5jYXRjaCgoKSA9PiB7XG4gICAgfSk7XG4gICAgaW5GbGlnaHQuc2V0KGNhY2hlS2V5LCByZXF1ZXN0KTtcbiAgfVxuICByZXR1cm4gcmVxdWVzdDtcbn1cbmZ1bmN0aW9uIGdldFJlZnJlc2hSZXRyeURlbGF5TXMoZmFpbHVyZXMpIHtcbiAgcmV0dXJuIE1hdGgubWluKFxuICAgIFJFRlJFU0hfUkVUUllfREVMQVlfTVMgKiAyICoqIChmYWlsdXJlcyAtIDEpLFxuICAgIE1BWF9SRUZSRVNIX1JFVFJZX0RFTEFZX01TXG4gICkgKiAoMC41ICsgTWF0aC5yYW5kb20oKSk7XG59XG5hc3luYyBmdW5jdGlvbiByZXF1ZXN0RXhjaGFuZ2Uob3B0aW9ucykge1xuICBmb3IgKGxldCBhdHRlbXB0ID0gMDsgOyBhdHRlbXB0KyspIHtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKFwiaHR0cHM6Ly9vaWRjLnZlcmNlbC5jb20vfnRva2VuXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICBcIlVzZXItQWdlbnRcIjogYEB2ZXJjZWwvb2lkY0Ake2ltcG9ydF92ZXJzaW9uLnZlcnNpb259YFxuICAgICAgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgdG9rZW46IG9wdGlvbnMudG9rZW4sXG4gICAgICAgIGF1ZDogb3B0aW9ucy5hdWRpZW5jZSxcbiAgICAgICAgLi4ub3B0aW9ucy5qdGkgPyB7IGp0aTogb3B0aW9ucy5qdGkgfSA6IHZvaWQgMFxuICAgICAgfSlcbiAgICB9KTtcbiAgICBpZiAocmVzcG9uc2Uuc3RhdHVzID09PSA0MjkgJiYgYXR0ZW1wdCA8IFJBVEVfTElNSVRfUkVUUklFUykge1xuICAgICAgYXdhaXQgcmVzcG9uc2UuYm9keT8uY2FuY2VsKCkuY2F0Y2goKCkgPT4ge1xuICAgICAgfSk7XG4gICAgICBjb25zdCBkZWxheSA9IFJFVFJZX0RFTEFZX01TICsgTWF0aC5yYW5kb20oKSAqIFJFVFJZX0pJVFRFUl9NUztcbiAgICAgIGF3YWl0IG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIGRlbGF5KSk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICBgRmFpbGVkIHRvIGV4Y2hhbmdlIHRva2VuOiAke2F3YWl0IHJlYWRFcnJvck1lc3NhZ2UocmVzcG9uc2UpfWBcbiAgICAgICk7XG4gICAgfVxuICAgIGxldCBkYXRhO1xuICAgIHRyeSB7XG4gICAgICBkYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgIH0gY2F0Y2ggKF9lcnJvcikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRmFpbGVkIHRvIGV4Y2hhbmdlIHRva2VuOiByZXNwb25zZSB3YXMgbm90IHZhbGlkIEpTT05cIik7XG4gICAgfVxuICAgIGlmICghZGF0YSB8fCB0eXBlb2YgZGF0YSAhPT0gXCJvYmplY3RcIiB8fCAhKFwidG9rZW5cIiBpbiBkYXRhKSB8fCB0eXBlb2YgZGF0YS50b2tlbiAhPT0gXCJzdHJpbmdcIikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICBcIkZhaWxlZCB0byBleGNoYW5nZSB0b2tlbjogcmVzcG9uc2UgZGlkIG5vdCBjb250YWluIGEgdG9rZW5cIlxuICAgICAgKTtcbiAgICB9XG4gICAgY29uc3QgZXhwaXJ5ID0gXCJleHBpcnlcIiBpbiBkYXRhICYmIHR5cGVvZiBkYXRhLmV4cGlyeSA9PT0gXCJudW1iZXJcIiA/IGRhdGEuZXhwaXJ5IDogdm9pZCAwO1xuICAgIHJldHVybiB7IHRva2VuOiBkYXRhLnRva2VuLCBleHBpcnkgfTtcbiAgfVxufVxuYXN5bmMgZnVuY3Rpb24gcmVhZEVycm9yTWVzc2FnZShyZXNwb25zZSkge1xuICB0cnkge1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgaWYgKGRhdGEgJiYgdHlwZW9mIGRhdGEgPT09IFwib2JqZWN0XCIgJiYgXCJlcnJvclwiIGluIGRhdGEgJiYgdHlwZW9mIGRhdGEuZXJyb3IgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgIHJldHVybiBkYXRhLmVycm9yO1xuICAgIH1cbiAgfSBjYXRjaCAoX2Vycm9yKSB7XG4gIH1cbiAgcmV0dXJuIHJlc3BvbnNlLnN0YXR1c1RleHQgfHwgYEhUVFAgJHtyZXNwb25zZS5zdGF0dXN9YDtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBleGNoYW5nZVBsYXRmb3JtVmVyY2VsT2lkY1Rva2VuLFxuICBleGNoYW5nZVZlcmNlbE9pZGNUb2tlblxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGdldF9jb250ZXh0X2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGdldF9jb250ZXh0X2V4cG9ydHMsIHtcbiAgU1lNQk9MX0ZPUl9SRVFfQ09OVEVYVDogKCkgPT4gU1lNQk9MX0ZPUl9SRVFfQ09OVEVYVCxcbiAgZ2V0Q29udGV4dDogKCkgPT4gZ2V0Q29udGV4dFxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhnZXRfY29udGV4dF9leHBvcnRzKTtcbmNvbnN0IFNZTUJPTF9GT1JfUkVRX0NPTlRFWFQgPSBTeW1ib2wuZm9yKFwiQHZlcmNlbC9yZXF1ZXN0LWNvbnRleHRcIik7XG5mdW5jdGlvbiBnZXRDb250ZXh0KCkge1xuICBjb25zdCBmcm9tU3ltYm9sID0gZ2xvYmFsVGhpcztcbiAgcmV0dXJuIGZyb21TeW1ib2xbU1lNQk9MX0ZPUl9SRVFfQ09OVEVYVF0/LmdldD8uKCkgPz8ge307XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgU1lNQk9MX0ZPUl9SRVFfQ09OVEVYVCxcbiAgZ2V0Q29udGV4dFxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGdldF92ZXJjZWxfb2lkY190b2tlbl9zeW5jX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGdldF92ZXJjZWxfb2lkY190b2tlbl9zeW5jX2V4cG9ydHMsIHtcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuU3luYzogKCkgPT4gZ2V0VmVyY2VsT2lkY1Rva2VuU3luY1xufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhnZXRfdmVyY2VsX29pZGNfdG9rZW5fc3luY19leHBvcnRzKTtcbnZhciBpbXBvcnRfZ2V0X2NvbnRleHQgPSByZXF1aXJlKFwiLi9nZXQtY29udGV4dFwiKTtcbmZ1bmN0aW9uIGdldFZlcmNlbE9pZGNUb2tlblN5bmMoKSB7XG4gIGNvbnN0IHRva2VuID0gKDAsIGltcG9ydF9nZXRfY29udGV4dC5nZXRDb250ZXh0KSgpLmhlYWRlcnM/LltcIngtdmVyY2VsLW9pZGMtdG9rZW5cIl0gPz8gcHJvY2Vzcy5lbnYuVkVSQ0VMX09JRENfVE9LRU47XG4gIGlmICghdG9rZW4pIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBgVGhlICd4LXZlcmNlbC1vaWRjLXRva2VuJyBoZWFkZXIgaXMgbWlzc2luZyBmcm9tIHRoZSByZXF1ZXN0LmBcbiAgICApO1xuICB9XG4gIHJldHVybiB0b2tlbjtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBnZXRWZXJjZWxPaWRjVG9rZW5TeW5jXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgdG9rZW5fZXJyb3JfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQodG9rZW5fZXJyb3JfZXhwb3J0cywge1xuICBWZXJjZWxPaWRjVG9rZW5FcnJvcjogKCkgPT4gVmVyY2VsT2lkY1Rva2VuRXJyb3Jcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlModG9rZW5fZXJyb3JfZXhwb3J0cyk7XG5jbGFzcyBWZXJjZWxPaWRjVG9rZW5FcnJvciBleHRlbmRzIEVycm9yIHtcbiAgY29uc3RydWN0b3IobWVzc2FnZSwgY2F1c2UpIHtcbiAgICBzdXBlcihtZXNzYWdlKTtcbiAgICB0aGlzLm5hbWUgPSBcIlZlcmNlbE9pZGNUb2tlbkVycm9yXCI7XG4gICAgdGhpcy5jYXVzZSA9IGNhdXNlO1xuICB9XG4gIHRvU3RyaW5nKCkge1xuICAgIGlmICh0aGlzLmNhdXNlKSB7XG4gICAgICByZXR1cm4gYCR7dGhpcy5uYW1lfTogJHt0aGlzLm1lc3NhZ2V9OiAke3RoaXMuY2F1c2V9YDtcbiAgICB9XG4gICAgcmV0dXJuIGAke3RoaXMubmFtZX06ICR7dGhpcy5tZXNzYWdlfWA7XG4gIH1cbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBWZXJjZWxPaWRjVG9rZW5FcnJvclxufSk7XG4iLCAiaW1wb3J0IHsgc3RhdCB9IGZyb20gJ25vZGU6ZnMvcHJvbWlzZXMnO1xuaW1wb3J0IHR5cGUgeyBSZXNvbHV0aW9uRGlhZ25vc3RpY3MgfSBmcm9tICcuL2RpYWdub3N0aWNzJztcbmltcG9ydCB0eXBlIHsgVmVyY2VsQ2xpRXJyb3JDb2RlLCBWZXJjZWxDbGlJbnZvY2F0aW9uIH0gZnJvbSAnLi90eXBlcyc7XG5cbi8qKlxuICogRXJyb3IgcmV0dXJuZWQgd2hlbiBDTEkgcmVzb2x1dGlvbiBvciBleGVjdXRpb24gZmFpbHMuXG4gKlxuICogYGNvZGVgIGlzIGFsd2F5cyBzZXQuIFRoZSByZW1haW5pbmcgZmllbGRzIGFyZSBwb3B1bGF0ZWQgd2hlbiB0aGUgZmFpbHVyZVxuICogaGFwcGVuZWQgYWZ0ZXIgYSBDTEkgaW52b2NhdGlvbiB3YXMgcmVzb2x2ZWQgb3Igc3RhcnRlZC5cbiAqL1xuZXhwb3J0IGNsYXNzIFZlcmNlbENsaUVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAvKipcbiAgICogU3RhYmxlIG1hY2hpbmUtcmVhZGFibGUgZXJyb3IgY29kZS5cbiAgICovXG4gIGNvZGU6IFZlcmNlbENsaUVycm9yQ29kZTtcblxuICAvKipcbiAgICogUmVzb2x2ZWQgQ0xJIGNvbW1hbmQgYW5kIGFyZ3VtZW50cywgd2hlbiBhdmFpbGFibGUuXG4gICAqL1xuICBpbnZvY2F0aW9uPzogVmVyY2VsQ2xpSW52b2NhdGlvbjtcblxuICAvKipcbiAgICogQ2FwdHVyZWQgc3RhbmRhcmQgb3V0cHV0IGZyb20gdGhlIGZhaWxlZCBwcm9jZXNzLCB3aGVuIGF2YWlsYWJsZS5cbiAgICovXG4gIHN0ZG91dD86IHN0cmluZztcblxuICAvKipcbiAgICogQ2FwdHVyZWQgc3RhbmRhcmQgZXJyb3IgZnJvbSB0aGUgZmFpbGVkIHByb2Nlc3MsIHdoZW4gYXZhaWxhYmxlLlxuICAgKi9cbiAgc3RkZXJyPzogc3RyaW5nO1xuXG4gIC8qKlxuICAgKiBQcm9jZXNzIGV4aXQgY29kZSBmb3Igbm9uLXplcm8gZXhpdHMsIHdoZW4gYXZhaWxhYmxlLlxuICAgKi9cbiAgZXhpdENvZGU/OiBudW1iZXI7XG5cbiAgY29uc3RydWN0b3Iob3B0aW9uczoge1xuICAgIGNvZGU6IFZlcmNlbENsaUVycm9yQ29kZTtcbiAgICBtZXNzYWdlOiBzdHJpbmc7XG4gICAgaW52b2NhdGlvbj86IFZlcmNlbENsaUludm9jYXRpb247XG4gICAgc3Rkb3V0Pzogc3RyaW5nO1xuICAgIHN0ZGVycj86IHN0cmluZztcbiAgICBleGl0Q29kZT86IG51bWJlcjtcbiAgICBjYXVzZT86IHVua25vd247XG4gIH0pIHtcbiAgICBzdXBlcihvcHRpb25zLm1lc3NhZ2UpO1xuICAgIHRoaXMubmFtZSA9ICdWZXJjZWxDbGlFcnJvcic7XG4gICAgdGhpcy5jb2RlID0gb3B0aW9ucy5jb2RlO1xuICAgIHRoaXMuaW52b2NhdGlvbiA9IG9wdGlvbnMuaW52b2NhdGlvbjtcbiAgICB0aGlzLnN0ZG91dCA9IG9wdGlvbnMuc3Rkb3V0O1xuICAgIHRoaXMuc3RkZXJyID0gb3B0aW9ucy5zdGRlcnI7XG4gICAgdGhpcy5leGl0Q29kZSA9IG9wdGlvbnMuZXhpdENvZGU7XG4gICAgaWYgKG9wdGlvbnMuY2F1c2UgIT09IHVuZGVmaW5lZCkge1xuICAgICAgKHRoaXMgYXMgRXJyb3IgJiB7IGNhdXNlPzogdW5rbm93biB9KS5jYXVzZSA9IG9wdGlvbnMuY2F1c2U7XG4gICAgfVxuICB9XG59XG5cbi8qKlxuICogQnVpbGRzIGEgbm90LWZvdW5kIGVycm9yIG1lc3NhZ2Ugd2l0aCBkaWFnbm9zdGljcyBmcm9tIGxvY2FsIGJpbiByZXNvbHV0aW9uLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q2xpTm90Rm91bmRNZXNzYWdlKFxuICBkaWFnbm9zdGljczogUmVzb2x1dGlvbkRpYWdub3N0aWNzXG4pOiBzdHJpbmcge1xuICBjb25zdCBkZXRhaWxzOiBzdHJpbmdbXSA9IFtdO1xuICBjb25zdCB7IGxvY2FsQmluU2VhcmNoIH0gPSBkaWFnbm9zdGljcztcblxuICBpZiAobG9jYWxCaW5TZWFyY2guc3RvcFJlYXNvbiA9PT0gJ3Byb2plY3Qtcm9vdC1tYXJrZXInKSB7XG4gICAgZGV0YWlscy5wdXNoKFxuICAgICAgYExvY2FsIGJpbiBsb29rdXAgc3RvcHBlZCBhdCAke0pTT04uc3RyaW5naWZ5KGxvY2FsQmluU2VhcmNoLnN0b3BwZWRBdCl9ICgke0pTT04uc3RyaW5naWZ5KGxvY2FsQmluU2VhcmNoLm1hcmtlclBhdGgpfSkuYFxuICAgICk7XG4gIH0gZWxzZSBpZiAobG9jYWxCaW5TZWFyY2guc3RvcFJlYXNvbiA9PT0gJ2ZpbGVzeXN0ZW0tcm9vdCcpIHtcbiAgICBkZXRhaWxzLnB1c2goXG4gICAgICBgTm8gcHJvamVjdCByb290IG1hcmtlciB3YXMgZm91bmQgZnJvbSAke0pTT04uc3RyaW5naWZ5KGxvY2FsQmluU2VhcmNoLnNlYXJjaFJvb3QpfTsgbG9jYWwgYmluIGxvb2t1cCByZWFjaGVkIHRoZSBmaWxlc3lzdGVtIHJvb3QuYFxuICAgICk7XG4gIH1cblxuICBmb3IgKGNvbnN0IHNraXBwZWROb2RlTW9kdWxlcyBvZiBsb2NhbEJpblNlYXJjaC5za2lwcGVkTm9kZU1vZHVsZXMpIHtcbiAgICBkZXRhaWxzLnB1c2goXG4gICAgICBgU2tpcHBlZCAke0pTT04uc3RyaW5naWZ5KHNraXBwZWROb2RlTW9kdWxlcy5kaXJlY3RvcnkpfTogJHtza2lwcGVkTm9kZU1vZHVsZXMucmVhc29ufS5gXG4gICAgKTtcbiAgfVxuXG4gIGZvciAoY29uc3Qgc2tpcHBlZExvY2FsQmluIG9mIGRpYWdub3N0aWNzLnNraXBwZWRMb2NhbEJpbnMpIHtcbiAgICBkZXRhaWxzLnB1c2goXG4gICAgICBgU2tpcHBlZCAke0pTT04uc3RyaW5naWZ5KHNraXBwZWRMb2NhbEJpbi5jYW5kaWRhdGUpfTogJHtza2lwcGVkTG9jYWxCaW4ucmVhc29ufS5gXG4gICAgKTtcbiAgfVxuXG4gIGlmIChkZXRhaWxzLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiAnVW5hYmxlIHRvIGZpbmQgYSB1c2FibGUgVmVyY2VsIENMSSBpbnN0YWxsYXRpb24uJztcbiAgfVxuXG4gIHJldHVybiBbJ1VuYWJsZSB0byBmaW5kIGEgdXNhYmxlIFZlcmNlbCBDTEkgaW5zdGFsbGF0aW9uLicsIC4uLmRldGFpbHNdLmpvaW4oXG4gICAgJ1xcbidcbiAgKTtcbn1cblxuLyoqXG4gKiBWZXJpZmllcyB0aGF0IHRoZSByZXNvbHZlZCB3b3JraW5nIGRpcmVjdG9yeSBleGlzdHMgYW5kIGlzIGEgZGlyZWN0b3J5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYXNzZXJ0VmFsaWRDd2QoY3dkOiBzdHJpbmcpIHtcbiAgdHJ5IHtcbiAgICBpZiAoIShhd2FpdCBzdGF0KGN3ZCkpLmlzRGlyZWN0b3J5KCkpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignbm90IGEgZGlyZWN0b3J5Jyk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgICAgY29kZTogJ1ZFUkNFTF9DTElfSU5WQUxJRF9DV0QnLFxuICAgICAgbWVzc2FnZTogYFdvcmtpbmcgZGlyZWN0b3J5ICR7SlNPTi5zdHJpbmdpZnkoY3dkKX0gZG9lcyBub3QgZXhpc3Qgb3IgaXMgbm90IGEgZGlyZWN0b3J5LmAsXG4gICAgfSk7XG4gIH1cbn1cblxuLyoqXG4gKiBDb252ZXJ0cyBlcnJvcnMgZnJvbSBgZXhlY2FgIGludG8gc3RhYmxlIGBWZXJjZWxDbGlFcnJvcmAgaW5zdGFuY2VzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdG9WZXJjZWxDbGlFcnJvcihcbiAgaW52b2NhdGlvbjogVmVyY2VsQ2xpSW52b2NhdGlvbixcbiAgZXJyb3I6IHVua25vd25cbik6IFZlcmNlbENsaUVycm9yIHtcbiAgaWYgKHR5cGVvZiBlcnJvciA9PT0gJ29iamVjdCcgJiYgZXJyb3IgIT09IG51bGwpIHtcbiAgICBjb25zdCBleGVjYUVycm9yID0gZXJyb3IgYXMge1xuICAgICAgY29kZT86IHN0cmluZztcbiAgICAgIGV4aXRDb2RlPzogbnVtYmVyO1xuICAgICAgdGltZWRPdXQ/OiBib29sZWFuO1xuICAgICAgaXNDYW5jZWxlZD86IGJvb2xlYW47XG4gICAgICBzaWduYWw/OiBzdHJpbmcgfCBudWxsO1xuICAgICAgc3Rkb3V0Pzogc3RyaW5nO1xuICAgICAgc3RkZXJyPzogc3RyaW5nO1xuICAgICAgc2hvcnRNZXNzYWdlPzogc3RyaW5nO1xuICAgICAgbWVzc2FnZT86IHN0cmluZztcbiAgICB9O1xuXG4gICAgaWYgKGV4ZWNhRXJyb3IuY29kZSA9PT0gJ0VOT0VOVCcpIHtcbiAgICAgIHJldHVybiBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgICAgICBjb2RlOiAnVkVSQ0VMX0NMSV9OT1RfRk9VTkQnLFxuICAgICAgICBtZXNzYWdlOiBgVW5hYmxlIHRvIGZpbmQgVmVyY2VsIENMSSBjb21tYW5kICR7SlNPTi5zdHJpbmdpZnkoaW52b2NhdGlvbi5jb21tYW5kKX0uYCxcbiAgICAgICAgaW52b2NhdGlvbixcbiAgICAgICAgY2F1c2U6IGVycm9yLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKGV4ZWNhRXJyb3IuY29kZSA9PT0gJ0VBQ0NFUycgfHwgZXhlY2FFcnJvci5jb2RlID09PSAnRVBFUk0nKSB7XG4gICAgICByZXR1cm4gbmV3IFZlcmNlbENsaUVycm9yKHtcbiAgICAgICAgY29kZTogJ1ZFUkNFTF9DTElfUEVSTUlTU0lPTl9ERU5JRUQnLFxuICAgICAgICBtZXNzYWdlOiBgUGVybWlzc2lvbiBkZW5pZWQgd2hpbGUgZXhlY3V0aW5nIFZlcmNlbCBDTEkgY29tbWFuZCAke0pTT04uc3RyaW5naWZ5KGludm9jYXRpb24uY29tbWFuZCl9LmAsXG4gICAgICAgIGludm9jYXRpb24sXG4gICAgICAgIGNhdXNlOiBlcnJvcixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGlmIChleGVjYUVycm9yLnRpbWVkT3V0KSB7XG4gICAgICByZXR1cm4gbmV3IFZlcmNlbENsaUVycm9yKHtcbiAgICAgICAgY29kZTogJ1ZFUkNFTF9DTElfVElNRURfT1VUJyxcbiAgICAgICAgbWVzc2FnZTogYFRpbWVkIG91dCB3aGlsZSBleGVjdXRpbmcgVmVyY2VsIENMSSBjb21tYW5kICR7SlNPTi5zdHJpbmdpZnkoaW52b2NhdGlvbi5jb21tYW5kKX0uYCxcbiAgICAgICAgaW52b2NhdGlvbixcbiAgICAgICAgc3Rkb3V0OiBleGVjYUVycm9yLnN0ZG91dCxcbiAgICAgICAgc3RkZXJyOiBleGVjYUVycm9yLnN0ZGVycixcbiAgICAgICAgY2F1c2U6IGVycm9yLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKGV4ZWNhRXJyb3IuaXNDYW5jZWxlZCkge1xuICAgICAgcmV0dXJuIG5ldyBWZXJjZWxDbGlFcnJvcih7XG4gICAgICAgIGNvZGU6ICdWRVJDRUxfQ0xJX0NBTkNFTEVEJyxcbiAgICAgICAgbWVzc2FnZTogYENhbmNlbGVkIHdoaWxlIGV4ZWN1dGluZyBWZXJjZWwgQ0xJIGNvbW1hbmQgJHtKU09OLnN0cmluZ2lmeShpbnZvY2F0aW9uLmNvbW1hbmQpfS5gLFxuICAgICAgICBpbnZvY2F0aW9uLFxuICAgICAgICBzdGRvdXQ6IGV4ZWNhRXJyb3Iuc3Rkb3V0LFxuICAgICAgICBzdGRlcnI6IGV4ZWNhRXJyb3Iuc3RkZXJyLFxuICAgICAgICBjYXVzZTogZXJyb3IsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAoZXhlY2FFcnJvci5zaWduYWwpIHtcbiAgICAgIHJldHVybiBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgICAgICBjb2RlOiAnVkVSQ0VMX0NMSV9TSUdOQUxFRCcsXG4gICAgICAgIG1lc3NhZ2U6IGBWZXJjZWwgQ0xJIGNvbW1hbmQgJHtKU09OLnN0cmluZ2lmeShpbnZvY2F0aW9uLmNvbW1hbmQpfSBleGl0ZWQgZHVlIHRvIHNpZ25hbCAke2V4ZWNhRXJyb3Iuc2lnbmFsfS5gLFxuICAgICAgICBpbnZvY2F0aW9uLFxuICAgICAgICBzdGRvdXQ6IGV4ZWNhRXJyb3Iuc3Rkb3V0LFxuICAgICAgICBzdGRlcnI6IGV4ZWNhRXJyb3Iuc3RkZXJyLFxuICAgICAgICBjYXVzZTogZXJyb3IsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIGV4ZWNhRXJyb3IuZXhpdENvZGUgPT09ICdudW1iZXInKSB7XG4gICAgICByZXR1cm4gbmV3IFZlcmNlbENsaUVycm9yKHtcbiAgICAgICAgY29kZTogJ1ZFUkNFTF9DTElfRVJST1JFRCcsXG4gICAgICAgIG1lc3NhZ2U6XG4gICAgICAgICAgZXhlY2FFcnJvci5zaG9ydE1lc3NhZ2UgPz9cbiAgICAgICAgICBleGVjYUVycm9yLm1lc3NhZ2UgPz9cbiAgICAgICAgICBgVmVyY2VsIENMSSBjb21tYW5kICR7SlNPTi5zdHJpbmdpZnkoaW52b2NhdGlvbi5jb21tYW5kKX0gZXhpdGVkIHdpdGggY29kZSAke2V4ZWNhRXJyb3IuZXhpdENvZGV9LmAsXG4gICAgICAgIGludm9jYXRpb24sXG4gICAgICAgIHN0ZG91dDogZXhlY2FFcnJvci5zdGRvdXQsXG4gICAgICAgIHN0ZGVycjogZXhlY2FFcnJvci5zdGRlcnIsXG4gICAgICAgIGV4aXRDb2RlOiBleGVjYUVycm9yLmV4aXRDb2RlLFxuICAgICAgICBjYXVzZTogZXJyb3IsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gbmV3IFZlcmNlbENsaUVycm9yKHtcbiAgICBjb2RlOiAnVkVSQ0VMX0NMSV9FWEVDX0ZBSUxFRCcsXG4gICAgbWVzc2FnZTogYENvdWxkIG5vdCBleGVjdXRlIFZlcmNlbCBDTEkgY29tbWFuZCAke0pTT04uc3RyaW5naWZ5KGludm9jYXRpb24uY29tbWFuZCl9LmAsXG4gICAgaW52b2NhdGlvbixcbiAgICBjYXVzZTogZXJyb3IsXG4gIH0pO1xufVxuIiwgIm1vZHVsZS5leHBvcnRzID0gaXNleGVcbmlzZXhlLnN5bmMgPSBzeW5jXG5cbnZhciBmcyA9IHJlcXVpcmUoJ2ZzJylcblxuZnVuY3Rpb24gY2hlY2tQYXRoRXh0IChwYXRoLCBvcHRpb25zKSB7XG4gIHZhciBwYXRoZXh0ID0gb3B0aW9ucy5wYXRoRXh0ICE9PSB1bmRlZmluZWQgP1xuICAgIG9wdGlvbnMucGF0aEV4dCA6IHByb2Nlc3MuZW52LlBBVEhFWFRcblxuICBpZiAoIXBhdGhleHQpIHtcbiAgICByZXR1cm4gdHJ1ZVxuICB9XG5cbiAgcGF0aGV4dCA9IHBhdGhleHQuc3BsaXQoJzsnKVxuICBpZiAocGF0aGV4dC5pbmRleE9mKCcnKSAhPT0gLTEpIHtcbiAgICByZXR1cm4gdHJ1ZVxuICB9XG4gIGZvciAodmFyIGkgPSAwOyBpIDwgcGF0aGV4dC5sZW5ndGg7IGkrKykge1xuICAgIHZhciBwID0gcGF0aGV4dFtpXS50b0xvd2VyQ2FzZSgpXG4gICAgaWYgKHAgJiYgcGF0aC5zdWJzdHIoLXAubGVuZ3RoKS50b0xvd2VyQ2FzZSgpID09PSBwKSB7XG4gICAgICByZXR1cm4gdHJ1ZVxuICAgIH1cbiAgfVxuICByZXR1cm4gZmFsc2Vcbn1cblxuZnVuY3Rpb24gY2hlY2tTdGF0IChzdGF0LCBwYXRoLCBvcHRpb25zKSB7XG4gIGlmICghc3RhdC5pc1N5bWJvbGljTGluaygpICYmICFzdGF0LmlzRmlsZSgpKSB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cbiAgcmV0dXJuIGNoZWNrUGF0aEV4dChwYXRoLCBvcHRpb25zKVxufVxuXG5mdW5jdGlvbiBpc2V4ZSAocGF0aCwgb3B0aW9ucywgY2IpIHtcbiAgZnMuc3RhdChwYXRoLCBmdW5jdGlvbiAoZXIsIHN0YXQpIHtcbiAgICBjYihlciwgZXIgPyBmYWxzZSA6IGNoZWNrU3RhdChzdGF0LCBwYXRoLCBvcHRpb25zKSlcbiAgfSlcbn1cblxuZnVuY3Rpb24gc3luYyAocGF0aCwgb3B0aW9ucykge1xuICByZXR1cm4gY2hlY2tTdGF0KGZzLnN0YXRTeW5jKHBhdGgpLCBwYXRoLCBvcHRpb25zKVxufVxuIiwgIm1vZHVsZS5leHBvcnRzID0gaXNleGVcbmlzZXhlLnN5bmMgPSBzeW5jXG5cbnZhciBmcyA9IHJlcXVpcmUoJ2ZzJylcblxuZnVuY3Rpb24gaXNleGUgKHBhdGgsIG9wdGlvbnMsIGNiKSB7XG4gIGZzLnN0YXQocGF0aCwgZnVuY3Rpb24gKGVyLCBzdGF0KSB7XG4gICAgY2IoZXIsIGVyID8gZmFsc2UgOiBjaGVja1N0YXQoc3RhdCwgb3B0aW9ucykpXG4gIH0pXG59XG5cbmZ1bmN0aW9uIHN5bmMgKHBhdGgsIG9wdGlvbnMpIHtcbiAgcmV0dXJuIGNoZWNrU3RhdChmcy5zdGF0U3luYyhwYXRoKSwgb3B0aW9ucylcbn1cblxuZnVuY3Rpb24gY2hlY2tTdGF0IChzdGF0LCBvcHRpb25zKSB7XG4gIHJldHVybiBzdGF0LmlzRmlsZSgpICYmIGNoZWNrTW9kZShzdGF0LCBvcHRpb25zKVxufVxuXG5mdW5jdGlvbiBjaGVja01vZGUgKHN0YXQsIG9wdGlvbnMpIHtcbiAgdmFyIG1vZCA9IHN0YXQubW9kZVxuICB2YXIgdWlkID0gc3RhdC51aWRcbiAgdmFyIGdpZCA9IHN0YXQuZ2lkXG5cbiAgdmFyIG15VWlkID0gb3B0aW9ucy51aWQgIT09IHVuZGVmaW5lZCA/XG4gICAgb3B0aW9ucy51aWQgOiBwcm9jZXNzLmdldHVpZCAmJiBwcm9jZXNzLmdldHVpZCgpXG4gIHZhciBteUdpZCA9IG9wdGlvbnMuZ2lkICE9PSB1bmRlZmluZWQgP1xuICAgIG9wdGlvbnMuZ2lkIDogcHJvY2Vzcy5nZXRnaWQgJiYgcHJvY2Vzcy5nZXRnaWQoKVxuXG4gIHZhciB1ID0gcGFyc2VJbnQoJzEwMCcsIDgpXG4gIHZhciBnID0gcGFyc2VJbnQoJzAxMCcsIDgpXG4gIHZhciBvID0gcGFyc2VJbnQoJzAwMScsIDgpXG4gIHZhciB1ZyA9IHUgfCBnXG5cbiAgdmFyIHJldCA9IChtb2QgJiBvKSB8fFxuICAgIChtb2QgJiBnKSAmJiBnaWQgPT09IG15R2lkIHx8XG4gICAgKG1vZCAmIHUpICYmIHVpZCA9PT0gbXlVaWQgfHxcbiAgICAobW9kICYgdWcpICYmIG15VWlkID09PSAwXG5cbiAgcmV0dXJuIHJldFxufVxuIiwgInZhciBmcyA9IHJlcXVpcmUoJ2ZzJylcbnZhciBjb3JlXG5pZiAocHJvY2Vzcy5wbGF0Zm9ybSA9PT0gJ3dpbjMyJyB8fCBnbG9iYWwuVEVTVElOR19XSU5ET1dTKSB7XG4gIGNvcmUgPSByZXF1aXJlKCcuL3dpbmRvd3MuanMnKVxufSBlbHNlIHtcbiAgY29yZSA9IHJlcXVpcmUoJy4vbW9kZS5qcycpXG59XG5cbm1vZHVsZS5leHBvcnRzID0gaXNleGVcbmlzZXhlLnN5bmMgPSBzeW5jXG5cbmZ1bmN0aW9uIGlzZXhlIChwYXRoLCBvcHRpb25zLCBjYikge1xuICBpZiAodHlwZW9mIG9wdGlvbnMgPT09ICdmdW5jdGlvbicpIHtcbiAgICBjYiA9IG9wdGlvbnNcbiAgICBvcHRpb25zID0ge31cbiAgfVxuXG4gIGlmICghY2IpIHtcbiAgICBpZiAodHlwZW9mIFByb21pc2UgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ2NhbGxiYWNrIG5vdCBwcm92aWRlZCcpXG4gICAgfVxuXG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgIGlzZXhlKHBhdGgsIG9wdGlvbnMgfHwge30sIGZ1bmN0aW9uIChlciwgaXMpIHtcbiAgICAgICAgaWYgKGVyKSB7XG4gICAgICAgICAgcmVqZWN0KGVyKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJlc29sdmUoaXMpXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSlcbiAgfVxuXG4gIGNvcmUocGF0aCwgb3B0aW9ucyB8fCB7fSwgZnVuY3Rpb24gKGVyLCBpcykge1xuICAgIC8vIGlnbm9yZSBFQUNDRVMgYmVjYXVzZSB0aGF0IGp1c3QgbWVhbnMgd2UgYXJlbid0IGFsbG93ZWQgdG8gcnVuIGl0XG4gICAgaWYgKGVyKSB7XG4gICAgICBpZiAoZXIuY29kZSA9PT0gJ0VBQ0NFUycgfHwgb3B0aW9ucyAmJiBvcHRpb25zLmlnbm9yZUVycm9ycykge1xuICAgICAgICBlciA9IG51bGxcbiAgICAgICAgaXMgPSBmYWxzZVxuICAgICAgfVxuICAgIH1cbiAgICBjYihlciwgaXMpXG4gIH0pXG59XG5cbmZ1bmN0aW9uIHN5bmMgKHBhdGgsIG9wdGlvbnMpIHtcbiAgLy8gbXkga2luZ2RvbSBmb3IgYSBmaWx0ZXJlZCBjYXRjaFxuICB0cnkge1xuICAgIHJldHVybiBjb3JlLnN5bmMocGF0aCwgb3B0aW9ucyB8fCB7fSlcbiAgfSBjYXRjaCAoZXIpIHtcbiAgICBpZiAob3B0aW9ucyAmJiBvcHRpb25zLmlnbm9yZUVycm9ycyB8fCBlci5jb2RlID09PSAnRUFDQ0VTJykge1xuICAgICAgcmV0dXJuIGZhbHNlXG4gICAgfSBlbHNlIHtcbiAgICAgIHRocm93IGVyXG4gICAgfVxuICB9XG59XG4iLCAiY29uc3QgaXNXaW5kb3dzID0gcHJvY2Vzcy5wbGF0Zm9ybSA9PT0gJ3dpbjMyJyB8fFxuICAgIHByb2Nlc3MuZW52Lk9TVFlQRSA9PT0gJ2N5Z3dpbicgfHxcbiAgICBwcm9jZXNzLmVudi5PU1RZUEUgPT09ICdtc3lzJ1xuXG5jb25zdCBwYXRoID0gcmVxdWlyZSgncGF0aCcpXG5jb25zdCBDT0xPTiA9IGlzV2luZG93cyA/ICc7JyA6ICc6J1xuY29uc3QgaXNleGUgPSByZXF1aXJlKCdpc2V4ZScpXG5cbmNvbnN0IGdldE5vdEZvdW5kRXJyb3IgPSAoY21kKSA9PlxuICBPYmplY3QuYXNzaWduKG5ldyBFcnJvcihgbm90IGZvdW5kOiAke2NtZH1gKSwgeyBjb2RlOiAnRU5PRU5UJyB9KVxuXG5jb25zdCBnZXRQYXRoSW5mbyA9IChjbWQsIG9wdCkgPT4ge1xuICBjb25zdCBjb2xvbiA9IG9wdC5jb2xvbiB8fCBDT0xPTlxuXG4gIC8vIElmIGl0IGhhcyBhIHNsYXNoLCB0aGVuIHdlIGRvbid0IGJvdGhlciBzZWFyY2hpbmcgdGhlIHBhdGhlbnYuXG4gIC8vIGp1c3QgY2hlY2sgdGhlIGZpbGUgaXRzZWxmLCBhbmQgdGhhdCdzIGl0LlxuICBjb25zdCBwYXRoRW52ID0gY21kLm1hdGNoKC9cXC8vKSB8fCBpc1dpbmRvd3MgJiYgY21kLm1hdGNoKC9cXFxcLykgPyBbJyddXG4gICAgOiAoXG4gICAgICBbXG4gICAgICAgIC8vIHdpbmRvd3MgYWx3YXlzIGNoZWNrcyB0aGUgY3dkIGZpcnN0XG4gICAgICAgIC4uLihpc1dpbmRvd3MgPyBbcHJvY2Vzcy5jd2QoKV0gOiBbXSksXG4gICAgICAgIC4uLihvcHQucGF0aCB8fCBwcm9jZXNzLmVudi5QQVRIIHx8XG4gICAgICAgICAgLyogaXN0YW5idWwgaWdub3JlIG5leHQ6IHZlcnkgdW51c3VhbCAqLyAnJykuc3BsaXQoY29sb24pLFxuICAgICAgXVxuICAgIClcbiAgY29uc3QgcGF0aEV4dEV4ZSA9IGlzV2luZG93c1xuICAgID8gb3B0LnBhdGhFeHQgfHwgcHJvY2Vzcy5lbnYuUEFUSEVYVCB8fCAnLkVYRTsuQ01EOy5CQVQ7LkNPTSdcbiAgICA6ICcnXG4gIGNvbnN0IHBhdGhFeHQgPSBpc1dpbmRvd3MgPyBwYXRoRXh0RXhlLnNwbGl0KGNvbG9uKSA6IFsnJ11cblxuICBpZiAoaXNXaW5kb3dzKSB7XG4gICAgaWYgKGNtZC5pbmRleE9mKCcuJykgIT09IC0xICYmIHBhdGhFeHRbMF0gIT09ICcnKVxuICAgICAgcGF0aEV4dC51bnNoaWZ0KCcnKVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBwYXRoRW52LFxuICAgIHBhdGhFeHQsXG4gICAgcGF0aEV4dEV4ZSxcbiAgfVxufVxuXG5jb25zdCB3aGljaCA9IChjbWQsIG9wdCwgY2IpID0+IHtcbiAgaWYgKHR5cGVvZiBvcHQgPT09ICdmdW5jdGlvbicpIHtcbiAgICBjYiA9IG9wdFxuICAgIG9wdCA9IHt9XG4gIH1cbiAgaWYgKCFvcHQpXG4gICAgb3B0ID0ge31cblxuICBjb25zdCB7IHBhdGhFbnYsIHBhdGhFeHQsIHBhdGhFeHRFeGUgfSA9IGdldFBhdGhJbmZvKGNtZCwgb3B0KVxuICBjb25zdCBmb3VuZCA9IFtdXG5cbiAgY29uc3Qgc3RlcCA9IGkgPT4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGlmIChpID09PSBwYXRoRW52Lmxlbmd0aClcbiAgICAgIHJldHVybiBvcHQuYWxsICYmIGZvdW5kLmxlbmd0aCA/IHJlc29sdmUoZm91bmQpXG4gICAgICAgIDogcmVqZWN0KGdldE5vdEZvdW5kRXJyb3IoY21kKSlcblxuICAgIGNvbnN0IHBwUmF3ID0gcGF0aEVudltpXVxuICAgIGNvbnN0IHBhdGhQYXJ0ID0gL15cIi4qXCIkLy50ZXN0KHBwUmF3KSA/IHBwUmF3LnNsaWNlKDEsIC0xKSA6IHBwUmF3XG5cbiAgICBjb25zdCBwQ21kID0gcGF0aC5qb2luKHBhdGhQYXJ0LCBjbWQpXG4gICAgY29uc3QgcCA9ICFwYXRoUGFydCAmJiAvXlxcLltcXFxcXFwvXS8udGVzdChjbWQpID8gY21kLnNsaWNlKDAsIDIpICsgcENtZFxuICAgICAgOiBwQ21kXG5cbiAgICByZXNvbHZlKHN1YlN0ZXAocCwgaSwgMCkpXG4gIH0pXG5cbiAgY29uc3Qgc3ViU3RlcCA9IChwLCBpLCBpaSkgPT4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGlmIChpaSA9PT0gcGF0aEV4dC5sZW5ndGgpXG4gICAgICByZXR1cm4gcmVzb2x2ZShzdGVwKGkgKyAxKSlcbiAgICBjb25zdCBleHQgPSBwYXRoRXh0W2lpXVxuICAgIGlzZXhlKHAgKyBleHQsIHsgcGF0aEV4dDogcGF0aEV4dEV4ZSB9LCAoZXIsIGlzKSA9PiB7XG4gICAgICBpZiAoIWVyICYmIGlzKSB7XG4gICAgICAgIGlmIChvcHQuYWxsKVxuICAgICAgICAgIGZvdW5kLnB1c2gocCArIGV4dClcbiAgICAgICAgZWxzZVxuICAgICAgICAgIHJldHVybiByZXNvbHZlKHAgKyBleHQpXG4gICAgICB9XG4gICAgICByZXR1cm4gcmVzb2x2ZShzdWJTdGVwKHAsIGksIGlpICsgMSkpXG4gICAgfSlcbiAgfSlcblxuICByZXR1cm4gY2IgPyBzdGVwKDApLnRoZW4ocmVzID0+IGNiKG51bGwsIHJlcyksIGNiKSA6IHN0ZXAoMClcbn1cblxuY29uc3Qgd2hpY2hTeW5jID0gKGNtZCwgb3B0KSA9PiB7XG4gIG9wdCA9IG9wdCB8fCB7fVxuXG4gIGNvbnN0IHsgcGF0aEVudiwgcGF0aEV4dCwgcGF0aEV4dEV4ZSB9ID0gZ2V0UGF0aEluZm8oY21kLCBvcHQpXG4gIGNvbnN0IGZvdW5kID0gW11cblxuICBmb3IgKGxldCBpID0gMDsgaSA8IHBhdGhFbnYubGVuZ3RoOyBpICsrKSB7XG4gICAgY29uc3QgcHBSYXcgPSBwYXRoRW52W2ldXG4gICAgY29uc3QgcGF0aFBhcnQgPSAvXlwiLipcIiQvLnRlc3QocHBSYXcpID8gcHBSYXcuc2xpY2UoMSwgLTEpIDogcHBSYXdcblxuICAgIGNvbnN0IHBDbWQgPSBwYXRoLmpvaW4ocGF0aFBhcnQsIGNtZClcbiAgICBjb25zdCBwID0gIXBhdGhQYXJ0ICYmIC9eXFwuW1xcXFxcXC9dLy50ZXN0KGNtZCkgPyBjbWQuc2xpY2UoMCwgMikgKyBwQ21kXG4gICAgICA6IHBDbWRcblxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgcGF0aEV4dC5sZW5ndGg7IGogKyspIHtcbiAgICAgIGNvbnN0IGN1ciA9IHAgKyBwYXRoRXh0W2pdXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBpcyA9IGlzZXhlLnN5bmMoY3VyLCB7IHBhdGhFeHQ6IHBhdGhFeHRFeGUgfSlcbiAgICAgICAgaWYgKGlzKSB7XG4gICAgICAgICAgaWYgKG9wdC5hbGwpXG4gICAgICAgICAgICBmb3VuZC5wdXNoKGN1cilcbiAgICAgICAgICBlbHNlXG4gICAgICAgICAgICByZXR1cm4gY3VyXG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGV4KSB7fVxuICAgIH1cbiAgfVxuXG4gIGlmIChvcHQuYWxsICYmIGZvdW5kLmxlbmd0aClcbiAgICByZXR1cm4gZm91bmRcblxuICBpZiAob3B0Lm5vdGhyb3cpXG4gICAgcmV0dXJuIG51bGxcblxuICB0aHJvdyBnZXROb3RGb3VuZEVycm9yKGNtZClcbn1cblxubW9kdWxlLmV4cG9ydHMgPSB3aGljaFxud2hpY2guc3luYyA9IHdoaWNoU3luY1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgcGF0aEtleSA9IChvcHRpb25zID0ge30pID0+IHtcblx0Y29uc3QgZW52aXJvbm1lbnQgPSBvcHRpb25zLmVudiB8fCBwcm9jZXNzLmVudjtcblx0Y29uc3QgcGxhdGZvcm0gPSBvcHRpb25zLnBsYXRmb3JtIHx8IHByb2Nlc3MucGxhdGZvcm07XG5cblx0aWYgKHBsYXRmb3JtICE9PSAnd2luMzInKSB7XG5cdFx0cmV0dXJuICdQQVRIJztcblx0fVxuXG5cdHJldHVybiBPYmplY3Qua2V5cyhlbnZpcm9ubWVudCkucmV2ZXJzZSgpLmZpbmQoa2V5ID0+IGtleS50b1VwcGVyQ2FzZSgpID09PSAnUEFUSCcpIHx8ICdQYXRoJztcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gcGF0aEtleTtcbi8vIFRPRE86IFJlbW92ZSB0aGlzIGZvciB0aGUgbmV4dCBtYWpvciByZWxlYXNlXG5tb2R1bGUuZXhwb3J0cy5kZWZhdWx0ID0gcGF0aEtleTtcbiIsICIndXNlIHN0cmljdCc7XG5cbmNvbnN0IHBhdGggPSByZXF1aXJlKCdwYXRoJyk7XG5jb25zdCB3aGljaCA9IHJlcXVpcmUoJ3doaWNoJyk7XG5jb25zdCBnZXRQYXRoS2V5ID0gcmVxdWlyZSgncGF0aC1rZXknKTtcblxuLy8gUmV0dXJucyB0aGUgY2hpbGQncyBQQVRIRVhULCB3aGljaCBjbWQuZXhlIHdpbGwgdXNlIHRvIGZpbmQgdGhlIGNvbW1hbmRcbmZ1bmN0aW9uIGdldFBhdGhFeHQoZW52KSB7XG4gICAgY29uc3Qga2V5ID0gT2JqZWN0LmtleXMoZW52KS5maW5kKChuYW1lKSA9PiBuYW1lLnRvVXBwZXJDYXNlKCkgPT09ICdQQVRIRVhUJyk7XG5cbiAgICByZXR1cm4ga2V5ID8gZW52W2tleV0gOiB1bmRlZmluZWQ7XG59XG5cbmZ1bmN0aW9uIHJlc29sdmVDb21tYW5kQXR0ZW1wdChwYXJzZWQsIHdpdGhvdXRQYXRoRXh0KSB7XG4gICAgY29uc3QgZW52ID0gcGFyc2VkLm9wdGlvbnMuZW52IHx8IHByb2Nlc3MuZW52O1xuICAgIGNvbnN0IGN3ZCA9IHByb2Nlc3MuY3dkKCk7XG4gICAgY29uc3QgaGFzQ3VzdG9tQ3dkID0gcGFyc2VkLm9wdGlvbnMuY3dkICE9IG51bGw7XG4gICAgLy8gV29ya2VyIHRocmVhZHMgZG8gbm90IGhhdmUgcHJvY2Vzcy5jaGRpcigpXG4gICAgY29uc3Qgc2hvdWxkU3dpdGNoQ3dkID0gaGFzQ3VzdG9tQ3dkICYmIHByb2Nlc3MuY2hkaXIgIT09IHVuZGVmaW5lZCAmJiAhcHJvY2Vzcy5jaGRpci5kaXNhYmxlZDtcblxuICAgIC8vIElmIGEgY3VzdG9tIGBjd2RgIHdhcyBzcGVjaWZpZWQsIHdlIG5lZWQgdG8gY2hhbmdlIHRoZSBwcm9jZXNzIGN3ZFxuICAgIC8vIGJlY2F1c2UgYHdoaWNoYCB3aWxsIGRvIHN0YXQgY2FsbHMgYnV0IGRvZXMgbm90IHN1cHBvcnQgYSBjdXN0b20gY3dkXG4gICAgaWYgKHNob3VsZFN3aXRjaEN3ZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgcHJvY2Vzcy5jaGRpcihwYXJzZWQub3B0aW9ucy5jd2QpO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIC8qIEVtcHR5ICovXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgcmVzb2x2ZWQ7XG5cbiAgICB0cnkge1xuICAgICAgICByZXNvbHZlZCA9IHdoaWNoLnN5bmMocGFyc2VkLmNvbW1hbmQsIHtcbiAgICAgICAgICAgIHBhdGg6IGVudltnZXRQYXRoS2V5KHsgZW52IH0pXSxcbiAgICAgICAgICAgIHBhdGhFeHQ6IHdpdGhvdXRQYXRoRXh0ID8gcGF0aC5kZWxpbWl0ZXIgOiBnZXRQYXRoRXh0KGVudiksXG4gICAgICAgIH0pO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgLyogRW1wdHkgKi9cbiAgICB9IGZpbmFsbHkge1xuICAgICAgICBpZiAoc2hvdWxkU3dpdGNoQ3dkKSB7XG4gICAgICAgICAgICBwcm9jZXNzLmNoZGlyKGN3ZCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBJZiB3ZSBzdWNjZXNzZnVsbHkgcmVzb2x2ZWQsIGVuc3VyZSB0aGF0IGFuIGFic29sdXRlIHBhdGggaXMgcmV0dXJuZWRcbiAgICAvLyBOb3RlIHRoYXQgd2hlbiBhIGN1c3RvbSBgY3dkYCB3YXMgdXNlZCwgd2UgbmVlZCB0byByZXNvbHZlIHRvIGFuIGFic29sdXRlIHBhdGggYmFzZWQgb24gaXRcbiAgICBpZiAocmVzb2x2ZWQpIHtcbiAgICAgICAgcmVzb2x2ZWQgPSBwYXRoLnJlc29sdmUoaGFzQ3VzdG9tQ3dkID8gcGFyc2VkLm9wdGlvbnMuY3dkIDogJycsIHJlc29sdmVkKTtcbiAgICB9XG5cbiAgICByZXR1cm4gcmVzb2x2ZWQ7XG59XG5cbmZ1bmN0aW9uIHJlc29sdmVDb21tYW5kKHBhcnNlZCkge1xuICAgIHJldHVybiByZXNvbHZlQ29tbWFuZEF0dGVtcHQocGFyc2VkKSB8fCByZXNvbHZlQ29tbWFuZEF0dGVtcHQocGFyc2VkLCB0cnVlKTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSByZXNvbHZlQ29tbWFuZDtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8vIFNlZSBodHRwOi8vd3d3LnJvYnZhbmRlcndvdWRlLmNvbS9lc2NhcGVjaGFycy5waHBcbi8vIE5vdGUgdGhhdCAlIGlzIG5vdCBpbmNsdWRlZCBiZWNhdXNlIGVzY2FwaW5nIGl0IHdpdGggXiBkb2Vzbid0IHByZXZlbnQgJVZBUiUgZXhwYW5zaW9uIGlmXG4vLyBhIHZhcmlhYmxlIG5hbWVkIGBWQVJeYCBleGlzdHMsIHNlZSBgZXNjYXBlUGVyY2VudCgpYCBiZWxvd1xuY29uc3QgbWV0YUNoYXJzUmVnRXhwID0gLyhbKClcXF1bIV5cImA8PiZ8OywgKj9dKS9nO1xuXG4vLyBjbWQuZXhlIHRyZWF0cyBDUiBhbmQgTEYgYXMgY29tbWFuZCBzZXBhcmF0b3JzIGFuZCB0aGVyZSdzIG5vIHdheSB0byBlc2NhcGUgdGhlbVxuLy8gQWxsb3dpbmcgdGhlbSB3b3VsZCBlbmFibGUgY29tbWFuZCBpbmplY3Rpb24sIHNvIHdlIHJlamVjdCB0aGVtIGluc3RlYWRcbmNvbnN0IGxpbmVCcmVha1JlZ0V4cCA9IC9bXFxyXFxuXS87XG5cbmZ1bmN0aW9uIGFzc2VydE5vTGluZUJyZWFrcyhhcmcpIHtcbiAgICBpZiAobGluZUJyZWFrUmVnRXhwLnRlc3QoYXJnKSkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgY29tbWFuZCBhbmQgaXRzIGFyZ3VtZW50cyBjYW5ub3QgY29udGFpbiBsaW5lIGJyZWFrcyB3aGVuIGV4ZWN1dGVkIHRocm91Z2ggY21kLmV4ZScpO1xuICAgIH1cbn1cblxuLy8gJVZBUiUgaXMgZXhwYW5kZWQgZXZlbiBpbnNpZGUgZG91YmxlIHF1b3RlcyBvciB3aGVuIGVzY2FwZWQgd2l0aCBeLCBzbyB3ZSByZXBsYWNlICUgd2l0aCAlJWNkOn4sJVxuLy8gVGhlIGxhdHRlciBpcyBhbiBlbXB0eSBzdWJzdHJpbmcgb2YgdGhlICVjZCUgZHluYW1pYyB2YXJpYWJsZSwgd2hpY2ggaW50ZXJydXB0cyB0aGUgZXhwYW5zaW9uXG4vLyBUaGlzIG11c3QgYmUgZG9uZSBhZnRlciBlc2NhcGluZyBtZXRhIGNoYXJzLCBhcyB0aGUgcmVwbGFjZW1lbnQgbXVzdCBub3QgYmUgZXNjYXBlZCBpdHNlbGZcbmZ1bmN0aW9uIGVzY2FwZVBlcmNlbnQoYXJnKSB7XG4gICAgcmV0dXJuIGFyZy5yZXBsYWNlKC8lL2csICclJWNkOn4sJScpO1xufVxuXG4vLyBRdW90ZXMgYW4gYXJndW1lbnQgc28gdGhhdCBpdCdzIHBhcnNlZCBiYWNrIHZlcmJhdGltIGJ5IHByb2dyYW1zIGZvbGxvd2luZyB0aGUgTWljcm9zb2Z0IEMgcnVudGltZSBydWxlcyxcbi8vIHdoZXJlIGJhY2tzbGFzaGVzIGFyZSBvbmx5IHNwZWNpYWwgd2hlbiB0aGV5IHByZWNlZGUgYSBkb3VibGUgcXVvdGVcbi8vIEFsZ29yaXRobSBiZWxvdyBpcyBiYXNlZCBvbiBodHRwczovL3FudG0ub3JnL2NtZCwgYnV0IGltcGxlbWVudGVkIHdpdGggYSBsb29wIGluc3RlYWQgb2YgcmVndWxhciBleHByZXNzaW9ucyxcbi8vIHdoaWNoIHJ1bnMgaW4gbGluZWFyIHRpbWUgYW5kIGNvcnJlY3RseSBoYW5kbGVzIGFueSBudW1iZXIgb2YgYmFja3NsYXNoZXNcbmZ1bmN0aW9uIHF1b3RlQXJndW1lbnQoYXJnLCBlc2NhcGVkUXVvdGUpIHtcbiAgICBsZXQgcXVvdGVkID0gJ1wiJztcbiAgICBsZXQgYmFja3NsYXNoZXMgPSAwO1xuXG4gICAgZm9yIChjb25zdCBjaGFyIG9mIGFyZykge1xuICAgICAgICBpZiAoY2hhciA9PT0gJ1xcXFwnKSB7XG4gICAgICAgICAgICBiYWNrc2xhc2hlcyArPSAxO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY2hhciA9PT0gJ1wiJykge1xuICAgICAgICAgICAgLy8gU2VxdWVuY2Ugb2YgYmFja3NsYXNoZXMgZm9sbG93ZWQgYnkgYSBkb3VibGUgcXVvdGU6XG4gICAgICAgICAgICAvLyBkb3VibGUgdXAgYWxsIHRoZSBiYWNrc2xhc2hlcyBhbmQgZXNjYXBlIHRoZSBkb3VibGUgcXVvdGVcbiAgICAgICAgICAgIHF1b3RlZCArPSAnXFxcXCcucmVwZWF0KGJhY2tzbGFzaGVzICogMikgKyBlc2NhcGVkUXVvdGU7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAvLyBBbGwgb3RoZXIgYmFja3NsYXNoZXMgb2NjdXIgbGl0ZXJhbGx5XG4gICAgICAgICAgICBxdW90ZWQgKz0gJ1xcXFwnLnJlcGVhdChiYWNrc2xhc2hlcykgKyBjaGFyO1xuICAgICAgICB9XG5cbiAgICAgICAgYmFja3NsYXNoZXMgPSAwO1xuICAgIH1cblxuICAgIC8vIFNlcXVlbmNlIG9mIGJhY2tzbGFzaGVzIGZvbGxvd2VkIGJ5IHRoZSBlbmQgb2YgdGhlIHN0cmluZyAod2hpY2ggd2lsbCBiZWNvbWUgYSBkb3VibGUgcXVvdGUpOlxuICAgIC8vIGRvdWJsZSB1cCBhbGwgdGhlIGJhY2tzbGFzaGVzXG4gICAgcmV0dXJuIGAke3F1b3RlZH0keydcXFxcJy5yZXBlYXQoYmFja3NsYXNoZXMgKiAyKX1cImA7XG59XG5cbmZ1bmN0aW9uIGVzY2FwZUNvbW1hbmQoYXJnKSB7XG4gICAgYXNzZXJ0Tm9MaW5lQnJlYWtzKGFyZyk7XG5cbiAgICAvLyBRdW90ZSB0aGUgY29tbWFuZCwgc28gdGhhdCBjbWQuZXhlIHRyZWF0cyBpdCBhcyBhIHNpbmdsZSBuYW1lXG4gICAgLy8gT3RoZXJ3aXNlIGNtZC5leGUgd291bGQgZW5kIHRoZSBuYW1lIGF0IHRoZSBmaXJzdCBzcGFjZSwgdGFiLCBgLGAsIGA7YCBvciBgPWAsIGV2ZW4gaWYgZXNjYXBlZCB3aXRoIF4sXG4gICAgLy8gYW5kIHJ1biB3aGF0ZXZlciBpdCBmaW5kcyB3aXRoIHRoYXQgbmFtZSwgZS5nLiBhIGJhdGNoIGZpbGUsIHdpdGggdGhlIHJlc3QgYXMgZXh0cmEgYXJndW1lbnRzXG4gICAgLy8gQ29tbWFuZCBuYW1lcyBjYW4ndCBjb250YWluIGRvdWJsZSBxdW90ZXMsIHNlZSBgcGFyc2UuanNgLCBhbmQgbWV0YSBjaGFycyBhcmUgbGl0ZXJhbCBpbnNpZGUgcXVvdGVzXG4gICAgcmV0dXJuIGBcIiR7ZXNjYXBlUGVyY2VudChhcmcpfVwiYDtcbn1cblxuZnVuY3Rpb24gZXNjYXBlQXJndW1lbnQoYXJnKSB7XG4gICAgLy8gQ29udmVydCB0byBzdHJpbmdcbiAgICBhcmcgPSBgJHthcmd9YDtcblxuICAgIGFzc2VydE5vTGluZUJyZWFrcyhhcmcpO1xuXG4gICAgLy8gUXVvdGUgdGhlIHdob2xlIHRoaW5nLCBlc2NhcGluZyBkb3VibGUgcXVvdGVzIHdpdGggYSBiYWNrc2xhc2hcbiAgICBhcmcgPSBxdW90ZUFyZ3VtZW50KGFyZywgJ1xcXFxcIicpO1xuXG4gICAgLy8gRXNjYXBlIG1ldGEgY2hhcnMgYW5kIG5ldXRyYWxpemUgJVZBUiUgZXhwYW5zaW9uXG4gICAgYXJnID0gZXNjYXBlUGVyY2VudChhcmcucmVwbGFjZShtZXRhQ2hhcnNSZWdFeHAsICdeJDEnKSk7XG5cbiAgICByZXR1cm4gYXJnO1xufVxuXG4vLyBCYXRjaCBmaWxlcyAoLmJhdCBhbmQgLmNtZCkgdXN1YWxseSBwcm94eSB0aGVpciBhcmd1bWVudHMgd2l0aCAlKiBvciByZWFkIHRoZW0gd2l0aCBcIiV+MVwiLFxuLy8gd2hpY2ggbWFrZXMgY21kLmV4ZSBwYXJzZSB0aGVtIGEgc2Vjb25kIHRpbWUsIGFmdGVyIF4gZXNjYXBlcyBoYXZlIGFscmVhZHkgYmVlbiBjb25zdW1lZFxuLy8gSW5zdGVhZCBvZiBlc2NhcGluZyBtZXRhIGNoYXJzIHdpdGggXiwgd2UgcmVseSBvbiBkb3VibGUgcXVvdGVzLCB3aGljaCBrZWVwIG1ldGEgY2hhcnMgbGl0ZXJhbCBpbiBib3RoIHBhcnNlc1xuLy8gVGhpcyBpcyB0aGUgc2FtZSBhcHByb2FjaCB0YWtlbiBieSBSdXN0IGFmdGVyIEJhdEJhZEJ1dCAoQ1ZFLTIwMjQtMjQ1NzYpXG5cbmZ1bmN0aW9uIGVzY2FwZUJhdGNoQ29tbWFuZChhcmcpIHtcbiAgICBhc3NlcnROb0xpbmVCcmVha3MoYXJnKTtcblxuICAgIC8vIENvbW1hbmQgbmFtZXMgY2FuJ3QgY29udGFpbiBkb3VibGUgcXVvdGVzLCBzbyB3ZSBqdXN0IG5lZWQgdG8gcXVvdGUgaXRcbiAgICByZXR1cm4gYFwiJHtlc2NhcGVQZXJjZW50KGFyZyl9XCJgO1xufVxuXG5mdW5jdGlvbiBlc2NhcGVCYXRjaEFyZ3VtZW50KGFyZykge1xuICAgIC8vIENvbnZlcnQgdG8gc3RyaW5nXG4gICAgYXJnID0gYCR7YXJnfWA7XG5cbiAgICBhc3NlcnROb0xpbmVCcmVha3MoYXJnKTtcblxuICAgIC8vIFF1b3RlIHRoZSB3aG9sZSB0aGluZywgZXNjYXBpbmcgZG91YmxlIHF1b3RlcyBieSBkb3VibGluZyB0aGVtLCB3aGljaCBrZWVwcyBjbWQuZXhlJ3MgcXVvdGluZyBiYWxhbmNlZFxuICAgIHJldHVybiBlc2NhcGVQZXJjZW50KHF1b3RlQXJndW1lbnQoYXJnLCAnXCJcIicpKTtcbn1cblxubW9kdWxlLmV4cG9ydHMuY29tbWFuZCA9IGVzY2FwZUNvbW1hbmQ7XG5tb2R1bGUuZXhwb3J0cy5hcmd1bWVudCA9IGVzY2FwZUFyZ3VtZW50O1xubW9kdWxlLmV4cG9ydHMuYmF0Y2hDb21tYW5kID0gZXNjYXBlQmF0Y2hDb21tYW5kO1xubW9kdWxlLmV4cG9ydHMuYmF0Y2hBcmd1bWVudCA9IGVzY2FwZUJhdGNoQXJndW1lbnQ7XG4iLCAiJ3VzZSBzdHJpY3QnO1xubW9kdWxlLmV4cG9ydHMgPSAvXiMhKC4qKS87XG4iLCAiJ3VzZSBzdHJpY3QnO1xuY29uc3Qgc2hlYmFuZ1JlZ2V4ID0gcmVxdWlyZSgnc2hlYmFuZy1yZWdleCcpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IChzdHJpbmcgPSAnJykgPT4ge1xuXHRjb25zdCBtYXRjaCA9IHN0cmluZy5tYXRjaChzaGViYW5nUmVnZXgpO1xuXG5cdGlmICghbWF0Y2gpIHtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXG5cdGNvbnN0IFtwYXRoLCBhcmd1bWVudF0gPSBtYXRjaFswXS5yZXBsYWNlKC8jISA/LywgJycpLnNwbGl0KCcgJyk7XG5cdGNvbnN0IGJpbmFyeSA9IHBhdGguc3BsaXQoJy8nKS5wb3AoKTtcblxuXHRpZiAoYmluYXJ5ID09PSAnZW52Jykge1xuXHRcdHJldHVybiBhcmd1bWVudDtcblx0fVxuXG5cdHJldHVybiBhcmd1bWVudCA/IGAke2JpbmFyeX0gJHthcmd1bWVudH1gIDogYmluYXJ5O1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbmNvbnN0IGZzID0gcmVxdWlyZSgnZnMnKTtcbmNvbnN0IHNoZWJhbmdDb21tYW5kID0gcmVxdWlyZSgnc2hlYmFuZy1jb21tYW5kJyk7XG5cbmZ1bmN0aW9uIHJlYWRTaGViYW5nKGNvbW1hbmQpIHtcbiAgICAvLyBSZWFkIHRoZSBmaXJzdCAxNTAgYnl0ZXMgZnJvbSB0aGUgZmlsZVxuICAgIGNvbnN0IHNpemUgPSAxNTA7XG4gICAgY29uc3QgYnVmZmVyID0gQnVmZmVyLmFsbG9jKHNpemUpO1xuXG4gICAgbGV0IGZkO1xuXG4gICAgdHJ5IHtcbiAgICAgICAgZmQgPSBmcy5vcGVuU3luYyhjb21tYW5kLCAncicpO1xuICAgICAgICBmcy5yZWFkU3luYyhmZCwgYnVmZmVyLCAwLCBzaXplLCAwKTtcbiAgICB9IGNhdGNoIChlKSB7IC8qIEVtcHR5ICovIH0gZmluYWxseSB7XG4gICAgICAgIC8vIEFsd2F5cyBjbG9zZSB0aGUgZmlsZSBkZXNjcmlwdG9yLCBldmVuIGlmIHJlYWRpbmcgZmFpbGVkXG4gICAgICAgIGlmIChmZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGZzLmNsb3NlU3luYyhmZCk7XG4gICAgICAgICAgICB9IGNhdGNoIChlKSB7IC8qIEVtcHR5ICovIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIEF0dGVtcHQgdG8gZXh0cmFjdCBzaGViYW5nIChudWxsIGlzIHJldHVybmVkIGlmIG5vdCBhIHNoZWJhbmcpXG4gICAgcmV0dXJuIHNoZWJhbmdDb21tYW5kKGJ1ZmZlci50b1N0cmluZygpKTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSByZWFkU2hlYmFuZztcbiIsICIndXNlIHN0cmljdCc7XG5cbmNvbnN0IHBhdGggPSByZXF1aXJlKCdwYXRoJyk7XG5jb25zdCByZXNvbHZlQ29tbWFuZCA9IHJlcXVpcmUoJy4vdXRpbC9yZXNvbHZlQ29tbWFuZCcpO1xuY29uc3QgZXNjYXBlID0gcmVxdWlyZSgnLi91dGlsL2VzY2FwZScpO1xuY29uc3QgcmVhZFNoZWJhbmcgPSByZXF1aXJlKCcuL3V0aWwvcmVhZFNoZWJhbmcnKTtcblxuY29uc3QgaXNXaW4gPSBwcm9jZXNzLnBsYXRmb3JtID09PSAnd2luMzInO1xuY29uc3QgaXNFeGVjdXRhYmxlUmVnRXhwID0gL1xcLig/OmNvbXxleGUpJC9pO1xuY29uc3QgaXNCYXRjaEZpbGVSZWdFeHAgPSAvXFwuKD86YmF0fGNtZCkkL2k7XG4vLyBXaW5kb3dzIHN0cmlwcyB0cmFpbGluZyBkb3RzIGFuZCBzcGFjZXMgZnJvbSBmaWxlIG5hbWVzLCBzbyBgY21kLmV4ZWAgcnVucyBgZm9vLmJhdCBgIGFzIGBmb28uYmF0YFxuLy8gT3RoZXIgdHJhaWxpbmcgd2hpdGVzcGFjZSwgc3VjaCBhcyB0YWJzLCBpcyB0cmVhdGVkIHRoZSBzYW1lIHdheSB0byBiZSBzYWZlXG4vLyBTZWUgQ1ZFLTIwMjQtMzYxMzggZm9yIHRoZSBlcXVpdmFsZW50IE5vZGUuanMgdnVsbmVyYWJpbGl0eVxuY29uc3QgdHJhaWxpbmdEb3RzQW5kU3BhY2VzUmVnRXhwID0gL1suXFxzXSskLztcblxuZnVuY3Rpb24gZGV0ZWN0U2hlYmFuZyhwYXJzZWQpIHtcbiAgICBwYXJzZWQuZmlsZSA9IHJlc29sdmVDb21tYW5kKHBhcnNlZCk7XG5cbiAgICBjb25zdCBzaGViYW5nID0gcGFyc2VkLmZpbGUgJiYgcmVhZFNoZWJhbmcocGFyc2VkLmZpbGUpO1xuXG4gICAgaWYgKHNoZWJhbmcpIHtcbiAgICAgICAgcGFyc2VkLmFyZ3MudW5zaGlmdChwYXJzZWQuZmlsZSk7XG4gICAgICAgIHBhcnNlZC5jb21tYW5kID0gc2hlYmFuZztcblxuICAgICAgICByZXR1cm4gcmVzb2x2ZUNvbW1hbmQocGFyc2VkKTtcbiAgICB9XG5cbiAgICByZXR1cm4gcGFyc2VkLmZpbGU7XG59XG5cbmZ1bmN0aW9uIGlzQmF0Y2hGaWxlKHBhcnNlZCwgY29tbWFuZEZpbGUpIHtcbiAgICBpZiAoY29tbWFuZEZpbGUpIHtcbiAgICAgICAgcmV0dXJuIGlzQmF0Y2hGaWxlUmVnRXhwLnRlc3QoY29tbWFuZEZpbGUucmVwbGFjZSh0cmFpbGluZ0RvdHNBbmRTcGFjZXNSZWdFeHAsICcnKSk7XG4gICAgfVxuXG4gICAgLy8gVGhlIGNvbW1hbmQgY291bGRuJ3QgYmUgcmVzb2x2ZWQsIGJ1dCBjbWQuZXhlIG1pZ2h0IHN0aWxsIGZpbmQgYSBiYXRjaCBmaWxlIGFmdGVyIHN0cmlwcGluZ1xuICAgIC8vIHRyYWlsaW5nIGRvdHMgYW5kIHNwYWNlcywgZS5nLjogYGZvbyBgIG1pZ2h0IHJ1biBgZm9vLmJhdGBcbiAgICBjb25zdCBjb21tYW5kID0gcGFyc2VkLmNvbW1hbmQucmVwbGFjZSh0cmFpbGluZ0RvdHNBbmRTcGFjZXNSZWdFeHAsICcnKTtcbiAgICBjb25zdCBmaWxlID0gY29tbWFuZCAhPT0gcGFyc2VkLmNvbW1hbmQgPyByZXNvbHZlQ29tbWFuZChPYmplY3QuYXNzaWduKHt9LCBwYXJzZWQsIHsgY29tbWFuZCB9KSkgOiBudWxsO1xuXG4gICAgcmV0dXJuIGlzQmF0Y2hGaWxlUmVnRXhwLnRlc3QoZmlsZSB8fCBjb21tYW5kKTtcbn1cblxuZnVuY3Rpb24gcGFyc2VOb25TaGVsbChwYXJzZWQpIHtcbiAgICBpZiAoIWlzV2luKSB7XG4gICAgICAgIHJldHVybiBwYXJzZWQ7XG4gICAgfVxuXG4gICAgLy8gV2luZG93cyBmaWxlIG5hbWVzIGNhbid0IGNvbnRhaW4gZG91YmxlIHF1b3RlcywgYW5kIGNtZC5leGUgaWdub3JlcyB0aGVtIGluIGNvbW1hbmQgbmFtZXMsIHNvIHJlbW92ZSB0aGVtXG4gICAgLy8gT3RoZXJ3aXNlIGEgcXVvdGVkIGNvbW1hbmQsIGUuZy4gYFwiZm9vLmJhdFwiYCwgd291bGRuJ3QgYmUgZm91bmQgYW5kIGNvdWxkIGJlIHJ1biBhcyBhIGJhdGNoIGZpbGUgd2l0aG91dFxuICAgIC8vIGJlaW5nIGRldGVjdGVkIGFzIG9uZVxuICAgIHBhcnNlZC5jb21tYW5kID0gcGFyc2VkLmNvbW1hbmQucmVwbGFjZSgvXCIvZywgJycpO1xuXG4gICAgLy8gRGV0ZWN0ICYgYWRkIHN1cHBvcnQgZm9yIHNoZWJhbmdzXG4gICAgY29uc3QgY29tbWFuZEZpbGUgPSBkZXRlY3RTaGViYW5nKHBhcnNlZCk7XG5cbiAgICAvLyBXZSBkb24ndCBuZWVkIGEgc2hlbGwgaWYgdGhlIGNvbW1hbmQgZmlsZW5hbWUgaXMgYW4gZXhlY3V0YWJsZVxuICAgIGNvbnN0IG5lZWRzU2hlbGwgPSAhaXNFeGVjdXRhYmxlUmVnRXhwLnRlc3QoY29tbWFuZEZpbGUpO1xuXG4gICAgLy8gSWYgYSBzaGVsbCBpcyByZXF1aXJlZCwgdXNlIGNtZC5leGUgYW5kIHRha2UgY2FyZSBvZiBlc2NhcGluZyBldmVyeXRoaW5nIGNvcnJlY3RseVxuICAgIC8vIE5vdGUgdGhhdCBgZm9yY2VTaGVsbGAgaXMgYW4gaGlkZGVuIG9wdGlvbiB1c2VkIG9ubHkgaW4gdGVzdHNcbiAgICBpZiAocGFyc2VkLm9wdGlvbnMuZm9yY2VTaGVsbCB8fCBuZWVkc1NoZWxsKSB7XG4gICAgICAgIC8vIE5vcm1hbGl6ZSBwb3NpeCBwYXRocyBpbnRvIE9TIGNvbXBhdGlibGUgcGF0aHMgKGUuZy46IGZvby9iYXIgLT4gZm9vXFxiYXIpXG4gICAgICAgIC8vIFRoaXMgaXMgbmVjZXNzYXJ5IG90aGVyd2lzZSBpdCB3aWxsIGFsd2F5cyBmYWlsIHdpdGggRU5PRU5UIGluIHRob3NlIGNhc2VzXG4gICAgICAgIHBhcnNlZC5jb21tYW5kID0gcGF0aC5ub3JtYWxpemUocGFyc2VkLmNvbW1hbmQpO1xuXG4gICAgICAgIC8vIEVzY2FwZSBjb21tYW5kICYgYXJndW1lbnRzXG4gICAgICAgIC8vIEJhdGNoIGZpbGVzIG5lZWQgYSBkaWZmZXJlbnQgZXNjYXBpbmcgc3RyYXRlZ3ksIHNlZSBgbGliL3V0aWwvZXNjYXBlLmpzYCBmb3IgbW9yZSBpbmZvcm1hdGlvblxuICAgICAgICBpZiAoaXNCYXRjaEZpbGUocGFyc2VkLCBjb21tYW5kRmlsZSkpIHtcbiAgICAgICAgICAgIC8vIFJ1biB0aGUgYmF0Y2ggZmlsZSBieSBpdHMgcmVzb2x2ZWQgcGF0aCwgaWYgaXQgd2FzIGZvdW5kLCBvdGhlcndpc2UgYXMgd3JpdHRlblxuICAgICAgICAgICAgLy8gV2hlbiBhIGJhdGNoIGZpbGUgaXMgcnVuIHRocm91Z2ggYSBxdW90ZWQgbmFtZSBmb3VuZCBpbiBQQVRILCBlLmcuIGBcImdyYWRsZVwiYCwgY21kLmV4ZSBzZXRzIGAlfmRwMGAgdG9cbiAgICAgICAgICAgIC8vIHRoZSBjdXJyZW50IGRpcmVjdG9yeSBpbnN0ZWFkIG9mIHRoZSBiYXRjaCBmaWxlJ3MgZGlyZWN0b3J5LCB3aGljaCBicmVha3MgYmF0Y2ggZmlsZXMgdGhhdCB1c2UgaXQgdG9cbiAgICAgICAgICAgIC8vIGZpbmQgdGhlaXIgb3duIGZpbGVzLCBzdWNoIGFzIEdyYWRsZSdzXG4gICAgICAgICAgICBwYXJzZWQuY29tbWFuZCA9IGVzY2FwZS5iYXRjaENvbW1hbmQoY29tbWFuZEZpbGUgPyBwYXRoLm5vcm1hbGl6ZShjb21tYW5kRmlsZSkgOiBwYXJzZWQuY29tbWFuZCk7XG4gICAgICAgICAgICBwYXJzZWQuYXJncyA9IHBhcnNlZC5hcmdzLm1hcCgoYXJnKSA9PiBlc2NhcGUuYmF0Y2hBcmd1bWVudChhcmcpKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHBhcnNlZC5jb21tYW5kID0gZXNjYXBlLmNvbW1hbmQocGFyc2VkLmNvbW1hbmQpO1xuICAgICAgICAgICAgcGFyc2VkLmFyZ3MgPSBwYXJzZWQuYXJncy5tYXAoKGFyZykgPT4gZXNjYXBlLmFyZ3VtZW50KGFyZykpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2hlbGxDb21tYW5kID0gW3BhcnNlZC5jb21tYW5kXS5jb25jYXQocGFyc2VkLmFyZ3MpLmpvaW4oJyAnKTtcblxuICAgICAgICAvLyBFbmFibGUgY29tbWFuZCBleHRlbnNpb25zIHdpdGggL2U6b24sIG5lZWRlZCBieSB0aGUgJWNkOn4sJSB0cmljaywgYXMgdGhleSBtaWdodCBiZSBkaXNhYmxlZCBpbiB0aGUgcmVnaXN0cnlcbiAgICAgICAgLy8gRGlzYWJsZSBkZWxheWVkIGV4cGFuc2lvbiB3aXRoIC92Om9mZiwgb3RoZXJ3aXNlICFWQVIhIHdvdWxkIGJlIGV4cGFuZGVkIGlmIGVuYWJsZWQgaW4gdGhlIHJlZ2lzdHJ5XG4gICAgICAgIHBhcnNlZC5hcmdzID0gWycvZCcsICcvZTpvbicsICcvdjpvZmYnLCAnL3MnLCAnL2MnLCBgXCIke3NoZWxsQ29tbWFuZH1cImBdO1xuICAgICAgICBwYXJzZWQuY29tbWFuZCA9IHByb2Nlc3MuZW52LmNvbXNwZWMgfHwgJ2NtZC5leGUnO1xuICAgICAgICBwYXJzZWQub3B0aW9ucy53aW5kb3dzVmVyYmF0aW1Bcmd1bWVudHMgPSB0cnVlOyAvLyBUZWxsIG5vZGUncyBzcGF3biB0aGF0IHRoZSBhcmd1bWVudHMgYXJlIGFscmVhZHkgZXNjYXBlZFxuICAgIH1cblxuICAgIHJldHVybiBwYXJzZWQ7XG59XG5cbmZ1bmN0aW9uIHBhcnNlKGNvbW1hbmQsIGFyZ3MsIG9wdGlvbnMpIHtcbiAgICAvLyBOb3JtYWxpemUgYXJndW1lbnRzLCBzaW1pbGFyIHRvIG5vZGVqc1xuICAgIGlmIChhcmdzICYmICFBcnJheS5pc0FycmF5KGFyZ3MpKSB7XG4gICAgICAgIG9wdGlvbnMgPSBhcmdzO1xuICAgICAgICBhcmdzID0gbnVsbDtcbiAgICB9XG5cbiAgICBhcmdzID0gYXJncyA/IGFyZ3Muc2xpY2UoMCkgOiBbXTsgLy8gQ2xvbmUgYXJyYXkgdG8gYXZvaWQgY2hhbmdpbmcgdGhlIG9yaWdpbmFsXG4gICAgb3B0aW9ucyA9IE9iamVjdC5hc3NpZ24oe30sIG9wdGlvbnMpOyAvLyBDbG9uZSBvYmplY3QgdG8gYXZvaWQgY2hhbmdpbmcgdGhlIG9yaWdpbmFsXG5cbiAgICAvLyBCdWlsZCBvdXIgcGFyc2VkIG9iamVjdFxuICAgIGNvbnN0IHBhcnNlZCA9IHtcbiAgICAgICAgY29tbWFuZCxcbiAgICAgICAgYXJncyxcbiAgICAgICAgb3B0aW9ucyxcbiAgICAgICAgZmlsZTogdW5kZWZpbmVkLFxuICAgICAgICBvcmlnaW5hbDoge1xuICAgICAgICAgICAgY29tbWFuZCxcbiAgICAgICAgICAgIGFyZ3MsXG4gICAgICAgIH0sXG4gICAgfTtcblxuICAgIC8vIERlbGVnYXRlIGZ1cnRoZXIgcGFyc2luZyB0byBzaGVsbCBvciBub24tc2hlbGxcbiAgICByZXR1cm4gb3B0aW9ucy5zaGVsbCA/IHBhcnNlZCA6IHBhcnNlTm9uU2hlbGwocGFyc2VkKTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBwYXJzZTtcbiIsICIndXNlIHN0cmljdCc7XG5cbmNvbnN0IGlzV2luID0gcHJvY2Vzcy5wbGF0Zm9ybSA9PT0gJ3dpbjMyJztcblxuZnVuY3Rpb24gbm90Rm91bmRFcnJvcihvcmlnaW5hbCwgc3lzY2FsbCkge1xuICAgIHJldHVybiBPYmplY3QuYXNzaWduKG5ldyBFcnJvcihgJHtzeXNjYWxsfSAke29yaWdpbmFsLmNvbW1hbmR9IEVOT0VOVGApLCB7XG4gICAgICAgIGNvZGU6ICdFTk9FTlQnLFxuICAgICAgICBlcnJubzogJ0VOT0VOVCcsXG4gICAgICAgIHN5c2NhbGw6IGAke3N5c2NhbGx9ICR7b3JpZ2luYWwuY29tbWFuZH1gLFxuICAgICAgICBwYXRoOiBvcmlnaW5hbC5jb21tYW5kLFxuICAgICAgICBzcGF3bmFyZ3M6IG9yaWdpbmFsLmFyZ3MsXG4gICAgfSk7XG59XG5cbmZ1bmN0aW9uIGhvb2tDaGlsZFByb2Nlc3MoY3AsIHBhcnNlZCkge1xuICAgIGlmICghaXNXaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9yaWdpbmFsRW1pdCA9IGNwLmVtaXQ7XG5cbiAgICBjcC5lbWl0ID0gZnVuY3Rpb24gKG5hbWUsIGFyZzEpIHtcbiAgICAgICAgLy8gSWYgZW1pdHRpbmcgXCJleGl0XCIgZXZlbnQgYW5kIGV4aXQgY29kZSBpcyAxLCB3ZSBuZWVkIHRvIGNoZWNrIGlmXG4gICAgICAgIC8vIHRoZSBjb21tYW5kIGV4aXN0cyBhbmQgZW1pdCBhbiBcImVycm9yXCIgaW5zdGVhZFxuICAgICAgICAvLyBTZWUgaHR0cHM6Ly9naXRodWIuY29tL0luZGlnb1VuaXRlZC9ub2RlLWNyb3NzLXNwYXduL2lzc3Vlcy8xNlxuICAgICAgICBpZiAobmFtZSA9PT0gJ2V4aXQnKSB7XG4gICAgICAgICAgICBjb25zdCBlcnIgPSB2ZXJpZnlFTk9FTlQoYXJnMSwgcGFyc2VkKTtcblxuICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgIHJldHVybiBvcmlnaW5hbEVtaXQuY2FsbChjcCwgJ2Vycm9yJywgZXJyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBvcmlnaW5hbEVtaXQuYXBwbHkoY3AsIGFyZ3VtZW50cyk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgcHJlZmVyLXJlc3QtcGFyYW1zXG4gICAgfTtcbn1cblxuZnVuY3Rpb24gdmVyaWZ5RU5PRU5UKHN0YXR1cywgcGFyc2VkKSB7XG4gICAgaWYgKGlzV2luICYmIHN0YXR1cyA9PT0gMSAmJiAhcGFyc2VkLmZpbGUpIHtcbiAgICAgICAgcmV0dXJuIG5vdEZvdW5kRXJyb3IocGFyc2VkLm9yaWdpbmFsLCAnc3Bhd24nKTtcbiAgICB9XG5cbiAgICByZXR1cm4gbnVsbDtcbn1cblxuZnVuY3Rpb24gdmVyaWZ5RU5PRU5UU3luYyhzdGF0dXMsIHBhcnNlZCkge1xuICAgIGlmIChpc1dpbiAmJiBzdGF0dXMgPT09IDEgJiYgIXBhcnNlZC5maWxlKSB7XG4gICAgICAgIHJldHVybiBub3RGb3VuZEVycm9yKHBhcnNlZC5vcmlnaW5hbCwgJ3NwYXduU3luYycpO1xuICAgIH1cblxuICAgIHJldHVybiBudWxsO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgICBob29rQ2hpbGRQcm9jZXNzLFxuICAgIHZlcmlmeUVOT0VOVCxcbiAgICB2ZXJpZnlFTk9FTlRTeW5jLFxuICAgIG5vdEZvdW5kRXJyb3IsXG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgY3AgPSByZXF1aXJlKCdjaGlsZF9wcm9jZXNzJyk7XG5jb25zdCBwYXJzZSA9IHJlcXVpcmUoJy4vbGliL3BhcnNlJyk7XG5jb25zdCBlbm9lbnQgPSByZXF1aXJlKCcuL2xpYi9lbm9lbnQnKTtcblxuZnVuY3Rpb24gc3Bhd24oY29tbWFuZCwgYXJncywgb3B0aW9ucykge1xuICAgIC8vIFBhcnNlIHRoZSBhcmd1bWVudHNcbiAgICBjb25zdCBwYXJzZWQgPSBwYXJzZShjb21tYW5kLCBhcmdzLCBvcHRpb25zKTtcblxuICAgIC8vIFNwYXduIHRoZSBjaGlsZCBwcm9jZXNzXG4gICAgY29uc3Qgc3Bhd25lZCA9IGNwLnNwYXduKHBhcnNlZC5jb21tYW5kLCBwYXJzZWQuYXJncywgcGFyc2VkLm9wdGlvbnMpO1xuXG4gICAgLy8gSG9vayBpbnRvIGNoaWxkIHByb2Nlc3MgXCJleGl0XCIgZXZlbnQgdG8gZW1pdCBhbiBlcnJvciBpZiB0aGUgY29tbWFuZFxuICAgIC8vIGRvZXMgbm90IGV4aXN0cywgc2VlOiBodHRwczovL2dpdGh1Yi5jb20vSW5kaWdvVW5pdGVkL25vZGUtY3Jvc3Mtc3Bhd24vaXNzdWVzLzE2XG4gICAgZW5vZW50Lmhvb2tDaGlsZFByb2Nlc3Moc3Bhd25lZCwgcGFyc2VkKTtcblxuICAgIHJldHVybiBzcGF3bmVkO1xufVxuXG5mdW5jdGlvbiBzcGF3blN5bmMoY29tbWFuZCwgYXJncywgb3B0aW9ucykge1xuICAgIC8vIFBhcnNlIHRoZSBhcmd1bWVudHNcbiAgICBjb25zdCBwYXJzZWQgPSBwYXJzZShjb21tYW5kLCBhcmdzLCBvcHRpb25zKTtcblxuICAgIC8vIFNwYXduIHRoZSBjaGlsZCBwcm9jZXNzXG4gICAgY29uc3QgcmVzdWx0ID0gY3Auc3Bhd25TeW5jKHBhcnNlZC5jb21tYW5kLCBwYXJzZWQuYXJncywgcGFyc2VkLm9wdGlvbnMpO1xuXG4gICAgLy8gQW5hbHl6ZSBpZiB0aGUgY29tbWFuZCBkb2VzIG5vdCBleGlzdCwgc2VlOiBodHRwczovL2dpdGh1Yi5jb20vSW5kaWdvVW5pdGVkL25vZGUtY3Jvc3Mtc3Bhd24vaXNzdWVzLzE2XG4gICAgcmVzdWx0LmVycm9yID0gcmVzdWx0LmVycm9yIHx8IGVub2VudC52ZXJpZnlFTk9FTlRTeW5jKHJlc3VsdC5zdGF0dXMsIHBhcnNlZCk7XG5cbiAgICByZXR1cm4gcmVzdWx0O1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHNwYXduO1xubW9kdWxlLmV4cG9ydHMuc3Bhd24gPSBzcGF3bjtcbm1vZHVsZS5leHBvcnRzLnN5bmMgPSBzcGF3blN5bmM7XG5cbm1vZHVsZS5leHBvcnRzLl9wYXJzZSA9IHBhcnNlO1xubW9kdWxlLmV4cG9ydHMuX2Vub2VudCA9IGVub2VudDtcbiIsICIndXNlIHN0cmljdCc7XG5cbm1vZHVsZS5leHBvcnRzID0gaW5wdXQgPT4ge1xuXHRjb25zdCBMRiA9IHR5cGVvZiBpbnB1dCA9PT0gJ3N0cmluZycgPyAnXFxuJyA6ICdcXG4nLmNoYXJDb2RlQXQoKTtcblx0Y29uc3QgQ1IgPSB0eXBlb2YgaW5wdXQgPT09ICdzdHJpbmcnID8gJ1xccicgOiAnXFxyJy5jaGFyQ29kZUF0KCk7XG5cblx0aWYgKGlucHV0W2lucHV0Lmxlbmd0aCAtIDFdID09PSBMRikge1xuXHRcdGlucHV0ID0gaW5wdXQuc2xpY2UoMCwgaW5wdXQubGVuZ3RoIC0gMSk7XG5cdH1cblxuXHRpZiAoaW5wdXRbaW5wdXQubGVuZ3RoIC0gMV0gPT09IENSKSB7XG5cdFx0aW5wdXQgPSBpbnB1dC5zbGljZSgwLCBpbnB1dC5sZW5ndGggLSAxKTtcblx0fVxuXG5cdHJldHVybiBpbnB1dDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuY29uc3QgcGF0aCA9IHJlcXVpcmUoJ3BhdGgnKTtcbmNvbnN0IHBhdGhLZXkgPSByZXF1aXJlKCdwYXRoLWtleScpO1xuXG5jb25zdCBucG1SdW5QYXRoID0gb3B0aW9ucyA9PiB7XG5cdG9wdGlvbnMgPSB7XG5cdFx0Y3dkOiBwcm9jZXNzLmN3ZCgpLFxuXHRcdHBhdGg6IHByb2Nlc3MuZW52W3BhdGhLZXkoKV0sXG5cdFx0ZXhlY1BhdGg6IHByb2Nlc3MuZXhlY1BhdGgsXG5cdFx0Li4ub3B0aW9uc1xuXHR9O1xuXG5cdGxldCBwcmV2aW91cztcblx0bGV0IGN3ZFBhdGggPSBwYXRoLnJlc29sdmUob3B0aW9ucy5jd2QpO1xuXHRjb25zdCByZXN1bHQgPSBbXTtcblxuXHR3aGlsZSAocHJldmlvdXMgIT09IGN3ZFBhdGgpIHtcblx0XHRyZXN1bHQucHVzaChwYXRoLmpvaW4oY3dkUGF0aCwgJ25vZGVfbW9kdWxlcy8uYmluJykpO1xuXHRcdHByZXZpb3VzID0gY3dkUGF0aDtcblx0XHRjd2RQYXRoID0gcGF0aC5yZXNvbHZlKGN3ZFBhdGgsICcuLicpO1xuXHR9XG5cblx0Ly8gRW5zdXJlIHRoZSBydW5uaW5nIGBub2RlYCBiaW5hcnkgaXMgdXNlZFxuXHRjb25zdCBleGVjUGF0aERpciA9IHBhdGgucmVzb2x2ZShvcHRpb25zLmN3ZCwgb3B0aW9ucy5leGVjUGF0aCwgJy4uJyk7XG5cdHJlc3VsdC5wdXNoKGV4ZWNQYXRoRGlyKTtcblxuXHRyZXR1cm4gcmVzdWx0LmNvbmNhdChvcHRpb25zLnBhdGgpLmpvaW4ocGF0aC5kZWxpbWl0ZXIpO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBucG1SdW5QYXRoO1xuLy8gVE9ETzogUmVtb3ZlIHRoaXMgZm9yIHRoZSBuZXh0IG1ham9yIHJlbGVhc2Vcbm1vZHVsZS5leHBvcnRzLmRlZmF1bHQgPSBucG1SdW5QYXRoO1xuXG5tb2R1bGUuZXhwb3J0cy5lbnYgPSBvcHRpb25zID0+IHtcblx0b3B0aW9ucyA9IHtcblx0XHRlbnY6IHByb2Nlc3MuZW52LFxuXHRcdC4uLm9wdGlvbnNcblx0fTtcblxuXHRjb25zdCBlbnYgPSB7Li4ub3B0aW9ucy5lbnZ9O1xuXHRjb25zdCBwYXRoID0gcGF0aEtleSh7ZW52fSk7XG5cblx0b3B0aW9ucy5wYXRoID0gZW52W3BhdGhdO1xuXHRlbnZbcGF0aF0gPSBtb2R1bGUuZXhwb3J0cyhvcHRpb25zKTtcblxuXHRyZXR1cm4gZW52O1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbmNvbnN0IG1pbWljRm4gPSAodG8sIGZyb20pID0+IHtcblx0Zm9yIChjb25zdCBwcm9wIG9mIFJlZmxlY3Qub3duS2V5cyhmcm9tKSkge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh0bywgcHJvcCwgT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihmcm9tLCBwcm9wKSk7XG5cdH1cblxuXHRyZXR1cm4gdG87XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IG1pbWljRm47XG4vLyBUT0RPOiBSZW1vdmUgdGhpcyBmb3IgdGhlIG5leHQgbWFqb3IgcmVsZWFzZVxubW9kdWxlLmV4cG9ydHMuZGVmYXVsdCA9IG1pbWljRm47XG4iLCAiJ3VzZSBzdHJpY3QnO1xuY29uc3QgbWltaWNGbiA9IHJlcXVpcmUoJ21pbWljLWZuJyk7XG5cbmNvbnN0IGNhbGxlZEZ1bmN0aW9ucyA9IG5ldyBXZWFrTWFwKCk7XG5cbmNvbnN0IG9uZXRpbWUgPSAoZnVuY3Rpb25fLCBvcHRpb25zID0ge30pID0+IHtcblx0aWYgKHR5cGVvZiBmdW5jdGlvbl8gIT09ICdmdW5jdGlvbicpIHtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIGZ1bmN0aW9uJyk7XG5cdH1cblxuXHRsZXQgcmV0dXJuVmFsdWU7XG5cdGxldCBjYWxsQ291bnQgPSAwO1xuXHRjb25zdCBmdW5jdGlvbk5hbWUgPSBmdW5jdGlvbl8uZGlzcGxheU5hbWUgfHwgZnVuY3Rpb25fLm5hbWUgfHwgJzxhbm9ueW1vdXM+JztcblxuXHRjb25zdCBvbmV0aW1lID0gZnVuY3Rpb24gKC4uLmFyZ3VtZW50c18pIHtcblx0XHRjYWxsZWRGdW5jdGlvbnMuc2V0KG9uZXRpbWUsICsrY2FsbENvdW50KTtcblxuXHRcdGlmIChjYWxsQ291bnQgPT09IDEpIHtcblx0XHRcdHJldHVyblZhbHVlID0gZnVuY3Rpb25fLmFwcGx5KHRoaXMsIGFyZ3VtZW50c18pO1xuXHRcdFx0ZnVuY3Rpb25fID0gbnVsbDtcblx0XHR9IGVsc2UgaWYgKG9wdGlvbnMudGhyb3cgPT09IHRydWUpIHtcblx0XHRcdHRocm93IG5ldyBFcnJvcihgRnVuY3Rpb24gXFxgJHtmdW5jdGlvbk5hbWV9XFxgIGNhbiBvbmx5IGJlIGNhbGxlZCBvbmNlYCk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHJldHVyblZhbHVlO1xuXHR9O1xuXG5cdG1pbWljRm4ob25ldGltZSwgZnVuY3Rpb25fKTtcblx0Y2FsbGVkRnVuY3Rpb25zLnNldChvbmV0aW1lLCBjYWxsQ291bnQpO1xuXG5cdHJldHVybiBvbmV0aW1lO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBvbmV0aW1lO1xuLy8gVE9ETzogUmVtb3ZlIHRoaXMgZm9yIHRoZSBuZXh0IG1ham9yIHJlbGVhc2Vcbm1vZHVsZS5leHBvcnRzLmRlZmF1bHQgPSBvbmV0aW1lO1xuXG5tb2R1bGUuZXhwb3J0cy5jYWxsQ291bnQgPSBmdW5jdGlvbl8gPT4ge1xuXHRpZiAoIWNhbGxlZEZ1bmN0aW9ucy5oYXMoZnVuY3Rpb25fKSkge1xuXHRcdHRocm93IG5ldyBFcnJvcihgVGhlIGdpdmVuIGZ1bmN0aW9uIFxcYCR7ZnVuY3Rpb25fLm5hbWV9XFxgIGlzIG5vdCB3cmFwcGVkIGJ5IHRoZSBcXGBvbmV0aW1lXFxgIHBhY2thZ2VgKTtcblx0fVxuXG5cdHJldHVybiBjYWxsZWRGdW5jdGlvbnMuZ2V0KGZ1bmN0aW9uXyk7XG59O1xuIiwgIi8qIGVzbGludC1kaXNhYmxlIG1heC1saW5lcyAqL1xuLy8gTGlzdCBvZiBrbm93biBwcm9jZXNzIHNpZ25hbHMgd2l0aCBpbmZvcm1hdGlvbiBhYm91dCB0aGVtXG5leHBvcnQgY29uc3QgU0lHTkFMUyA9IFtcbiAge1xuICAgIG5hbWU6ICdTSUdIVVAnLFxuICAgIG51bWJlcjogMSxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnVGVybWluYWwgY2xvc2VkJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdJTlQnLFxuICAgIG51bWJlcjogMixcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnVXNlciBpbnRlcnJ1cHRpb24gd2l0aCBDVFJMLUMnLFxuICAgIHN0YW5kYXJkOiAnYW5zaScsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHUVVJVCcsXG4gICAgbnVtYmVyOiAzLFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnVXNlciBpbnRlcnJ1cHRpb24gd2l0aCBDVFJMLVxcXFwnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0lMTCcsXG4gICAgbnVtYmVyOiA0LFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnSW52YWxpZCBtYWNoaW5lIGluc3RydWN0aW9uJyxcbiAgICBzdGFuZGFyZDogJ2Fuc2knLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1RSQVAnLFxuICAgIG51bWJlcjogNSxcbiAgICBhY3Rpb246ICdjb3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0RlYnVnZ2VyIGJyZWFrcG9pbnQnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0FCUlQnLFxuICAgIG51bWJlcjogNixcbiAgICBhY3Rpb246ICdjb3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Fib3J0ZWQnLFxuICAgIHN0YW5kYXJkOiAnYW5zaScsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHSU9UJyxcbiAgICBudW1iZXI6IDYsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246ICdBYm9ydGVkJyxcbiAgICBzdGFuZGFyZDogJ2JzZCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHQlVTJyxcbiAgICBudW1iZXI6IDcsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnQnVzIGVycm9yIGR1ZSB0byBtaXNhbGlnbmVkLCBub24tZXhpc3RpbmcgYWRkcmVzcyBvciBwYWdpbmcgZXJyb3InLFxuICAgIHN0YW5kYXJkOiAnYnNkJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdFTVQnLFxuICAgIG51bWJlcjogNyxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQ29tbWFuZCBzaG91bGQgYmUgZW11bGF0ZWQgYnV0IGlzIG5vdCBpbXBsZW1lbnRlZCcsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHRlBFJyxcbiAgICBudW1iZXI6IDgsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246ICdGbG9hdGluZyBwb2ludCBhcml0aG1ldGljIGVycm9yJyxcbiAgICBzdGFuZGFyZDogJ2Fuc2knLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0tJTEwnLFxuICAgIG51bWJlcjogOSxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnRm9yY2VkIHRlcm1pbmF0aW9uJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgICBmb3JjZWQ6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVVNSMScsXG4gICAgbnVtYmVyOiAxMCxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQXBwbGljYXRpb24tc3BlY2lmaWMgc2lnbmFsJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdTRUdWJyxcbiAgICBudW1iZXI6IDExLFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnU2VnbWVudGF0aW9uIGZhdWx0JyxcbiAgICBzdGFuZGFyZDogJ2Fuc2knLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1VTUjInLFxuICAgIG51bWJlcjogMTIsXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0FwcGxpY2F0aW9uLXNwZWNpZmljIHNpZ25hbCcsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHUElQRScsXG4gICAgbnVtYmVyOiAxMyxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQnJva2VuIHBpcGUgb3Igc29ja2V0JyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdBTFJNJyxcbiAgICBudW1iZXI6IDE0LFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdUaW1lb3V0IG9yIHRpbWVyJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdURVJNJyxcbiAgICBudW1iZXI6IDE1LFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdUZXJtaW5hdGlvbicsXG4gICAgc3RhbmRhcmQ6ICdhbnNpJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdTVEtGTFQnLFxuICAgIG51bWJlcjogMTYsXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1N0YWNrIGlzIGVtcHR5IG9yIG92ZXJmbG93ZWQnLFxuICAgIHN0YW5kYXJkOiAnb3RoZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0NITEQnLFxuICAgIG51bWJlcjogMTcsXG4gICAgYWN0aW9uOiAnaWdub3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NoaWxkIHByb2Nlc3MgdGVybWluYXRlZCwgcGF1c2VkIG9yIHVucGF1c2VkJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdDTEQnLFxuICAgIG51bWJlcjogMTcsXG4gICAgYWN0aW9uOiAnaWdub3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NoaWxkIHByb2Nlc3MgdGVybWluYXRlZCwgcGF1c2VkIG9yIHVucGF1c2VkJyxcbiAgICBzdGFuZGFyZDogJ290aGVyJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdDT05UJyxcbiAgICBudW1iZXI6IDE4LFxuICAgIGFjdGlvbjogJ3VucGF1c2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnVW5wYXVzZWQnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICAgIGZvcmNlZDogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdTVE9QJyxcbiAgICBudW1iZXI6IDE5LFxuICAgIGFjdGlvbjogJ3BhdXNlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1BhdXNlZCcsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gICAgZm9yY2VkOiB0cnVlLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1RTVFAnLFxuICAgIG51bWJlcjogMjAsXG4gICAgYWN0aW9uOiAncGF1c2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnUGF1c2VkIHVzaW5nIENUUkwtWiBvciBcInN1c3BlbmRcIicsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVFRJTicsXG4gICAgbnVtYmVyOiAyMSxcbiAgICBhY3Rpb246ICdwYXVzZScsXG4gICAgZGVzY3JpcHRpb246ICdCYWNrZ3JvdW5kIHByb2Nlc3MgY2Fubm90IHJlYWQgdGVybWluYWwgaW5wdXQnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0JSRUFLJyxcbiAgICBudW1iZXI6IDIxLFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdVc2VyIGludGVycnVwdGlvbiB3aXRoIENUUkwtQlJFQUsnLFxuICAgIHN0YW5kYXJkOiAnb3RoZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1RUT1UnLFxuICAgIG51bWJlcjogMjIsXG4gICAgYWN0aW9uOiAncGF1c2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnQmFja2dyb3VuZCBwcm9jZXNzIGNhbm5vdCB3cml0ZSB0byB0ZXJtaW5hbCBvdXRwdXQnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1VSRycsXG4gICAgbnVtYmVyOiAyMyxcbiAgICBhY3Rpb246ICdpZ25vcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnU29ja2V0IHJlY2VpdmVkIG91dC1vZi1iYW5kIGRhdGEnLFxuICAgIHN0YW5kYXJkOiAnYnNkJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdYQ1BVJyxcbiAgICBudW1iZXI6IDI0LFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnUHJvY2VzcyB0aW1lZCBvdXQnLFxuICAgIHN0YW5kYXJkOiAnYnNkJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdYRlNaJyxcbiAgICBudW1iZXI6IDI1LFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnRmlsZSB0b28gYmlnJyxcbiAgICBzdGFuZGFyZDogJ2JzZCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVlRBTFJNJyxcbiAgICBudW1iZXI6IDI2LFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdUaW1lb3V0IG9yIHRpbWVyJyxcbiAgICBzdGFuZGFyZDogJ2JzZCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHUFJPRicsXG4gICAgbnVtYmVyOiAyNyxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnVGltZW91dCBvciB0aW1lcicsXG4gICAgc3RhbmRhcmQ6ICdic2QnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1dJTkNIJyxcbiAgICBudW1iZXI6IDI4LFxuICAgIGFjdGlvbjogJ2lnbm9yZScsXG4gICAgZGVzY3JpcHRpb246ICdUZXJtaW5hbCB3aW5kb3cgc2l6ZSBjaGFuZ2VkJyxcbiAgICBzdGFuZGFyZDogJ2JzZCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHSU8nLFxuICAgIG51bWJlcjogMjksXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0kvTyBpcyBhdmFpbGFibGUnLFxuICAgIHN0YW5kYXJkOiAnb3RoZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1BPTEwnLFxuICAgIG51bWJlcjogMjksXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1dhdGNoZWQgZXZlbnQnLFxuICAgIHN0YW5kYXJkOiAnb3RoZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0lORk8nLFxuICAgIG51bWJlcjogMjksXG4gICAgYWN0aW9uOiAnaWdub3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1JlcXVlc3QgZm9yIHByb2Nlc3MgaW5mb3JtYXRpb24nLFxuICAgIHN0YW5kYXJkOiAnb3RoZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1BXUicsXG4gICAgbnVtYmVyOiAzMCxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnRGV2aWNlIHJ1bm5pbmcgb3V0IG9mIHBvd2VyJyxcbiAgICBzdGFuZGFyZDogJ3N5c3RlbXYnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1NZUycsXG4gICAgbnVtYmVyOiAzMSxcbiAgICBhY3Rpb246ICdjb3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0ludmFsaWQgc3lzdGVtIGNhbGwnLFxuICAgIHN0YW5kYXJkOiAnb3RoZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1VOVVNFRCcsXG4gICAgbnVtYmVyOiAzMSxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnSW52YWxpZCBzeXN0ZW0gY2FsbCcsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG5dXG4vKiBlc2xpbnQtZW5hYmxlIG1heC1saW5lcyAqL1xuIiwgIi8vIExpc3Qgb2YgcmVhbHRpbWUgc2lnbmFscyB3aXRoIGluZm9ybWF0aW9uIGFib3V0IHRoZW1cbmV4cG9ydCBjb25zdCBnZXRSZWFsdGltZVNpZ25hbHMgPSBmdW5jdGlvbigpIHtcbiAgY29uc3QgbGVuZ3RoID0gU0lHUlRNQVggLSBTSUdSVE1JTiArIDFcbiAgcmV0dXJuIEFycmF5LmZyb20oeyBsZW5ndGggfSwgZ2V0UmVhbHRpbWVTaWduYWwpXG59XG5cbmNvbnN0IGdldFJlYWx0aW1lU2lnbmFsID0gZnVuY3Rpb24odmFsdWUsIGluZGV4KSB7XG4gIHJldHVybiB7XG4gICAgbmFtZTogYFNJR1JUJHtpbmRleCArIDF9YCxcbiAgICBudW1iZXI6IFNJR1JUTUlOICsgaW5kZXgsXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0FwcGxpY2F0aW9uLXNwZWNpZmljIHNpZ25hbCAocmVhbHRpbWUpJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfVxufVxuXG5jb25zdCBTSUdSVE1JTiA9IDM0XG5leHBvcnQgY29uc3QgU0lHUlRNQVggPSA2NFxuIiwgImltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJ29zJ1xuXG5pbXBvcnQgeyBTSUdOQUxTIH0gZnJvbSAnLi9jb3JlLmpzJ1xuaW1wb3J0IHsgZ2V0UmVhbHRpbWVTaWduYWxzIH0gZnJvbSAnLi9yZWFsdGltZS5qcydcblxuLy8gUmV0cmlldmUgbGlzdCBvZiBrbm93IHNpZ25hbHMgKGluY2x1ZGluZyByZWFsdGltZSkgd2l0aCBpbmZvcm1hdGlvbiBhYm91dFxuLy8gdGhlbVxuZXhwb3J0IGNvbnN0IGdldFNpZ25hbHMgPSBmdW5jdGlvbigpIHtcbiAgY29uc3QgcmVhbHRpbWVTaWduYWxzID0gZ2V0UmVhbHRpbWVTaWduYWxzKClcbiAgY29uc3Qgc2lnbmFscyA9IFsuLi5TSUdOQUxTLCAuLi5yZWFsdGltZVNpZ25hbHNdLm1hcChub3JtYWxpemVTaWduYWwpXG4gIHJldHVybiBzaWduYWxzXG59XG5cbi8vIE5vcm1hbGl6ZSBzaWduYWw6XG4vLyAgLSBgbnVtYmVyYDogc2lnbmFsIG51bWJlcnMgYXJlIE9TLXNwZWNpZmljLiBUaGlzIGlzIHRha2VuIGludG8gYWNjb3VudCBieVxuLy8gICAgYG9zLmNvbnN0YW50cy5zaWduYWxzYC4gSG93ZXZlciB3ZSBwcm92aWRlIGEgZGVmYXVsdCBgbnVtYmVyYCBzaW5jZSBzb21lXG4vLyAgICAgc2lnbmFscyBhcmUgbm90IGRlZmluZWQgZm9yIHNvbWUgT1MuXG4vLyAgLSBgZm9yY2VkYDogc2V0IGRlZmF1bHQgdG8gYGZhbHNlYFxuLy8gIC0gYHN1cHBvcnRlZGA6IHNldCB2YWx1ZVxuY29uc3Qgbm9ybWFsaXplU2lnbmFsID0gZnVuY3Rpb24oe1xuICBuYW1lLFxuICBudW1iZXI6IGRlZmF1bHROdW1iZXIsXG4gIGRlc2NyaXB0aW9uLFxuICBhY3Rpb24sXG4gIGZvcmNlZCA9IGZhbHNlLFxuICBzdGFuZGFyZCxcbn0pIHtcbiAgY29uc3Qge1xuICAgIHNpZ25hbHM6IHsgW25hbWVdOiBjb25zdGFudFNpZ25hbCB9LFxuICB9ID0gY29uc3RhbnRzXG4gIGNvbnN0IHN1cHBvcnRlZCA9IGNvbnN0YW50U2lnbmFsICE9PSB1bmRlZmluZWRcbiAgY29uc3QgbnVtYmVyID0gc3VwcG9ydGVkID8gY29uc3RhbnRTaWduYWwgOiBkZWZhdWx0TnVtYmVyXG4gIHJldHVybiB7IG5hbWUsIG51bWJlciwgZGVzY3JpcHRpb24sIHN1cHBvcnRlZCwgYWN0aW9uLCBmb3JjZWQsIHN0YW5kYXJkIH1cbn1cbiIsICJpbXBvcnQgeyBjb25zdGFudHMgfSBmcm9tICdvcydcblxuaW1wb3J0IHsgZ2V0U2lnbmFscyB9IGZyb20gJy4vc2lnbmFscy5qcydcbmltcG9ydCB7IFNJR1JUTUFYIH0gZnJvbSAnLi9yZWFsdGltZS5qcydcblxuLy8gUmV0cmlldmUgYHNpZ25hbHNCeU5hbWVgLCBhbiBvYmplY3QgbWFwcGluZyBzaWduYWwgbmFtZSB0byBzaWduYWwgcHJvcGVydGllcy5cbi8vIFdlIG1ha2Ugc3VyZSB0aGUgb2JqZWN0IGlzIHNvcnRlZCBieSBgbnVtYmVyYC5cbmNvbnN0IGdldFNpZ25hbHNCeU5hbWUgPSBmdW5jdGlvbigpIHtcbiAgY29uc3Qgc2lnbmFscyA9IGdldFNpZ25hbHMoKVxuICByZXR1cm4gc2lnbmFscy5yZWR1Y2UoZ2V0U2lnbmFsQnlOYW1lLCB7fSlcbn1cblxuY29uc3QgZ2V0U2lnbmFsQnlOYW1lID0gZnVuY3Rpb24oXG4gIHNpZ25hbEJ5TmFtZU1lbW8sXG4gIHsgbmFtZSwgbnVtYmVyLCBkZXNjcmlwdGlvbiwgc3VwcG9ydGVkLCBhY3Rpb24sIGZvcmNlZCwgc3RhbmRhcmQgfSxcbikge1xuICByZXR1cm4ge1xuICAgIC4uLnNpZ25hbEJ5TmFtZU1lbW8sXG4gICAgW25hbWVdOiB7IG5hbWUsIG51bWJlciwgZGVzY3JpcHRpb24sIHN1cHBvcnRlZCwgYWN0aW9uLCBmb3JjZWQsIHN0YW5kYXJkIH0sXG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHNpZ25hbHNCeU5hbWUgPSBnZXRTaWduYWxzQnlOYW1lKClcblxuLy8gUmV0cmlldmUgYHNpZ25hbHNCeU51bWJlcmAsIGFuIG9iamVjdCBtYXBwaW5nIHNpZ25hbCBudW1iZXIgdG8gc2lnbmFsXG4vLyBwcm9wZXJ0aWVzLlxuLy8gV2UgbWFrZSBzdXJlIHRoZSBvYmplY3QgaXMgc29ydGVkIGJ5IGBudW1iZXJgLlxuY29uc3QgZ2V0U2lnbmFsc0J5TnVtYmVyID0gZnVuY3Rpb24oKSB7XG4gIGNvbnN0IHNpZ25hbHMgPSBnZXRTaWduYWxzKClcbiAgY29uc3QgbGVuZ3RoID0gU0lHUlRNQVggKyAxXG4gIGNvbnN0IHNpZ25hbHNBID0gQXJyYXkuZnJvbSh7IGxlbmd0aCB9LCAodmFsdWUsIG51bWJlcikgPT5cbiAgICBnZXRTaWduYWxCeU51bWJlcihudW1iZXIsIHNpZ25hbHMpLFxuICApXG4gIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCAuLi5zaWduYWxzQSlcbn1cblxuY29uc3QgZ2V0U2lnbmFsQnlOdW1iZXIgPSBmdW5jdGlvbihudW1iZXIsIHNpZ25hbHMpIHtcbiAgY29uc3Qgc2lnbmFsID0gZmluZFNpZ25hbEJ5TnVtYmVyKG51bWJlciwgc2lnbmFscylcblxuICBpZiAoc2lnbmFsID09PSB1bmRlZmluZWQpIHtcbiAgICByZXR1cm4ge31cbiAgfVxuXG4gIGNvbnN0IHsgbmFtZSwgZGVzY3JpcHRpb24sIHN1cHBvcnRlZCwgYWN0aW9uLCBmb3JjZWQsIHN0YW5kYXJkIH0gPSBzaWduYWxcbiAgcmV0dXJuIHtcbiAgICBbbnVtYmVyXToge1xuICAgICAgbmFtZSxcbiAgICAgIG51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgc3VwcG9ydGVkLFxuICAgICAgYWN0aW9uLFxuICAgICAgZm9yY2VkLFxuICAgICAgc3RhbmRhcmQsXG4gICAgfSxcbiAgfVxufVxuXG4vLyBTZXZlcmFsIHNpZ25hbHMgbWlnaHQgZW5kIHVwIHNoYXJpbmcgdGhlIHNhbWUgbnVtYmVyIGJlY2F1c2Ugb2YgT1Mtc3BlY2lmaWNcbi8vIG51bWJlcnMsIGluIHdoaWNoIGNhc2UgdGhvc2UgcHJldmFpbC5cbmNvbnN0IGZpbmRTaWduYWxCeU51bWJlciA9IGZ1bmN0aW9uKG51bWJlciwgc2lnbmFscykge1xuICBjb25zdCBzaWduYWwgPSBzaWduYWxzLmZpbmQoKHsgbmFtZSB9KSA9PiBjb25zdGFudHMuc2lnbmFsc1tuYW1lXSA9PT0gbnVtYmVyKVxuXG4gIGlmIChzaWduYWwgIT09IHVuZGVmaW5lZCkge1xuICAgIHJldHVybiBzaWduYWxcbiAgfVxuXG4gIHJldHVybiBzaWduYWxzLmZpbmQoc2lnbmFsQSA9PiBzaWduYWxBLm51bWJlciA9PT0gbnVtYmVyKVxufVxuXG5leHBvcnQgY29uc3Qgc2lnbmFsc0J5TnVtYmVyID0gZ2V0U2lnbmFsc0J5TnVtYmVyKClcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCB7c2lnbmFsc0J5TmFtZX0gPSByZXF1aXJlKCdodW1hbi1zaWduYWxzJyk7XG5cbmNvbnN0IGdldEVycm9yUHJlZml4ID0gKHt0aW1lZE91dCwgdGltZW91dCwgZXJyb3JDb2RlLCBzaWduYWwsIHNpZ25hbERlc2NyaXB0aW9uLCBleGl0Q29kZSwgaXNDYW5jZWxlZH0pID0+IHtcblx0aWYgKHRpbWVkT3V0KSB7XG5cdFx0cmV0dXJuIGB0aW1lZCBvdXQgYWZ0ZXIgJHt0aW1lb3V0fSBtaWxsaXNlY29uZHNgO1xuXHR9XG5cblx0aWYgKGlzQ2FuY2VsZWQpIHtcblx0XHRyZXR1cm4gJ3dhcyBjYW5jZWxlZCc7XG5cdH1cblxuXHRpZiAoZXJyb3JDb2RlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gYGZhaWxlZCB3aXRoICR7ZXJyb3JDb2RlfWA7XG5cdH1cblxuXHRpZiAoc2lnbmFsICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gYHdhcyBraWxsZWQgd2l0aCAke3NpZ25hbH0gKCR7c2lnbmFsRGVzY3JpcHRpb259KWA7XG5cdH1cblxuXHRpZiAoZXhpdENvZGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBgZmFpbGVkIHdpdGggZXhpdCBjb2RlICR7ZXhpdENvZGV9YDtcblx0fVxuXG5cdHJldHVybiAnZmFpbGVkJztcbn07XG5cbmNvbnN0IG1ha2VFcnJvciA9ICh7XG5cdHN0ZG91dCxcblx0c3RkZXJyLFxuXHRhbGwsXG5cdGVycm9yLFxuXHRzaWduYWwsXG5cdGV4aXRDb2RlLFxuXHRjb21tYW5kLFxuXHRlc2NhcGVkQ29tbWFuZCxcblx0dGltZWRPdXQsXG5cdGlzQ2FuY2VsZWQsXG5cdGtpbGxlZCxcblx0cGFyc2VkOiB7b3B0aW9uczoge3RpbWVvdXR9fVxufSkgPT4ge1xuXHQvLyBgc2lnbmFsYCBhbmQgYGV4aXRDb2RlYCBlbWl0dGVkIG9uIGBzcGF3bmVkLm9uKCdleGl0JylgIGV2ZW50IGNhbiBiZSBgbnVsbGAuXG5cdC8vIFdlIG5vcm1hbGl6ZSB0aGVtIHRvIGB1bmRlZmluZWRgXG5cdGV4aXRDb2RlID0gZXhpdENvZGUgPT09IG51bGwgPyB1bmRlZmluZWQgOiBleGl0Q29kZTtcblx0c2lnbmFsID0gc2lnbmFsID09PSBudWxsID8gdW5kZWZpbmVkIDogc2lnbmFsO1xuXHRjb25zdCBzaWduYWxEZXNjcmlwdGlvbiA9IHNpZ25hbCA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogc2lnbmFsc0J5TmFtZVtzaWduYWxdLmRlc2NyaXB0aW9uO1xuXG5cdGNvbnN0IGVycm9yQ29kZSA9IGVycm9yICYmIGVycm9yLmNvZGU7XG5cblx0Y29uc3QgcHJlZml4ID0gZ2V0RXJyb3JQcmVmaXgoe3RpbWVkT3V0LCB0aW1lb3V0LCBlcnJvckNvZGUsIHNpZ25hbCwgc2lnbmFsRGVzY3JpcHRpb24sIGV4aXRDb2RlLCBpc0NhbmNlbGVkfSk7XG5cdGNvbnN0IGV4ZWNhTWVzc2FnZSA9IGBDb21tYW5kICR7cHJlZml4fTogJHtjb21tYW5kfWA7XG5cdGNvbnN0IGlzRXJyb3IgPSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoZXJyb3IpID09PSAnW29iamVjdCBFcnJvcl0nO1xuXHRjb25zdCBzaG9ydE1lc3NhZ2UgPSBpc0Vycm9yID8gYCR7ZXhlY2FNZXNzYWdlfVxcbiR7ZXJyb3IubWVzc2FnZX1gIDogZXhlY2FNZXNzYWdlO1xuXHRjb25zdCBtZXNzYWdlID0gW3Nob3J0TWVzc2FnZSwgc3RkZXJyLCBzdGRvdXRdLmZpbHRlcihCb29sZWFuKS5qb2luKCdcXG4nKTtcblxuXHRpZiAoaXNFcnJvcikge1xuXHRcdGVycm9yLm9yaWdpbmFsTWVzc2FnZSA9IGVycm9yLm1lc3NhZ2U7XG5cdFx0ZXJyb3IubWVzc2FnZSA9IG1lc3NhZ2U7XG5cdH0gZWxzZSB7XG5cdFx0ZXJyb3IgPSBuZXcgRXJyb3IobWVzc2FnZSk7XG5cdH1cblxuXHRlcnJvci5zaG9ydE1lc3NhZ2UgPSBzaG9ydE1lc3NhZ2U7XG5cdGVycm9yLmNvbW1hbmQgPSBjb21tYW5kO1xuXHRlcnJvci5lc2NhcGVkQ29tbWFuZCA9IGVzY2FwZWRDb21tYW5kO1xuXHRlcnJvci5leGl0Q29kZSA9IGV4aXRDb2RlO1xuXHRlcnJvci5zaWduYWwgPSBzaWduYWw7XG5cdGVycm9yLnNpZ25hbERlc2NyaXB0aW9uID0gc2lnbmFsRGVzY3JpcHRpb247XG5cdGVycm9yLnN0ZG91dCA9IHN0ZG91dDtcblx0ZXJyb3Iuc3RkZXJyID0gc3RkZXJyO1xuXG5cdGlmIChhbGwgIT09IHVuZGVmaW5lZCkge1xuXHRcdGVycm9yLmFsbCA9IGFsbDtcblx0fVxuXG5cdGlmICgnYnVmZmVyZWREYXRhJyBpbiBlcnJvcikge1xuXHRcdGRlbGV0ZSBlcnJvci5idWZmZXJlZERhdGE7XG5cdH1cblxuXHRlcnJvci5mYWlsZWQgPSB0cnVlO1xuXHRlcnJvci50aW1lZE91dCA9IEJvb2xlYW4odGltZWRPdXQpO1xuXHRlcnJvci5pc0NhbmNlbGVkID0gaXNDYW5jZWxlZDtcblx0ZXJyb3Iua2lsbGVkID0ga2lsbGVkICYmICF0aW1lZE91dDtcblxuXHRyZXR1cm4gZXJyb3I7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IG1ha2VFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCBhbGlhc2VzID0gWydzdGRpbicsICdzdGRvdXQnLCAnc3RkZXJyJ107XG5cbmNvbnN0IGhhc0FsaWFzID0gb3B0aW9ucyA9PiBhbGlhc2VzLnNvbWUoYWxpYXMgPT4gb3B0aW9uc1thbGlhc10gIT09IHVuZGVmaW5lZCk7XG5cbmNvbnN0IG5vcm1hbGl6ZVN0ZGlvID0gb3B0aW9ucyA9PiB7XG5cdGlmICghb3B0aW9ucykge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGNvbnN0IHtzdGRpb30gPSBvcHRpb25zO1xuXG5cdGlmIChzdGRpbyA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGFsaWFzZXMubWFwKGFsaWFzID0+IG9wdGlvbnNbYWxpYXNdKTtcblx0fVxuXG5cdGlmIChoYXNBbGlhcyhvcHRpb25zKSkge1xuXHRcdHRocm93IG5ldyBFcnJvcihgSXQncyBub3QgcG9zc2libGUgdG8gcHJvdmlkZSBcXGBzdGRpb1xcYCBpbiBjb21iaW5hdGlvbiB3aXRoIG9uZSBvZiAke2FsaWFzZXMubWFwKGFsaWFzID0+IGBcXGAke2FsaWFzfVxcYGApLmpvaW4oJywgJyl9YCk7XG5cdH1cblxuXHRpZiAodHlwZW9mIHN0ZGlvID09PSAnc3RyaW5nJykge1xuXHRcdHJldHVybiBzdGRpbztcblx0fVxuXG5cdGlmICghQXJyYXkuaXNBcnJheShzdGRpbykpIHtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKGBFeHBlY3RlZCBcXGBzdGRpb1xcYCB0byBiZSBvZiB0eXBlIFxcYHN0cmluZ1xcYCBvciBcXGBBcnJheVxcYCwgZ290IFxcYCR7dHlwZW9mIHN0ZGlvfVxcYGApO1xuXHR9XG5cblx0Y29uc3QgbGVuZ3RoID0gTWF0aC5tYXgoc3RkaW8ubGVuZ3RoLCBhbGlhc2VzLmxlbmd0aCk7XG5cdHJldHVybiBBcnJheS5mcm9tKHtsZW5ndGh9LCAodmFsdWUsIGluZGV4KSA9PiBzdGRpb1tpbmRleF0pO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBub3JtYWxpemVTdGRpbztcblxuLy8gYGlwY2AgaXMgcHVzaGVkIHVubGVzcyBpdCBpcyBhbHJlYWR5IHByZXNlbnRcbm1vZHVsZS5leHBvcnRzLm5vZGUgPSBvcHRpb25zID0+IHtcblx0Y29uc3Qgc3RkaW8gPSBub3JtYWxpemVTdGRpbyhvcHRpb25zKTtcblxuXHRpZiAoc3RkaW8gPT09ICdpcGMnKSB7XG5cdFx0cmV0dXJuICdpcGMnO1xuXHR9XG5cblx0aWYgKHN0ZGlvID09PSB1bmRlZmluZWQgfHwgdHlwZW9mIHN0ZGlvID09PSAnc3RyaW5nJykge1xuXHRcdHJldHVybiBbc3RkaW8sIHN0ZGlvLCBzdGRpbywgJ2lwYyddO1xuXHR9XG5cblx0aWYgKHN0ZGlvLmluY2x1ZGVzKCdpcGMnKSkge1xuXHRcdHJldHVybiBzdGRpbztcblx0fVxuXG5cdHJldHVybiBbLi4uc3RkaW8sICdpcGMnXTtcbn07XG4iLCAiLy8gVGhpcyBpcyBub3QgdGhlIHNldCBvZiBhbGwgcG9zc2libGUgc2lnbmFscy5cbi8vXG4vLyBJdCBJUywgaG93ZXZlciwgdGhlIHNldCBvZiBhbGwgc2lnbmFscyB0aGF0IHRyaWdnZXJcbi8vIGFuIGV4aXQgb24gZWl0aGVyIExpbnV4IG9yIEJTRCBzeXN0ZW1zLiAgTGludXggaXMgYVxuLy8gc3VwZXJzZXQgb2YgdGhlIHNpZ25hbCBuYW1lcyBzdXBwb3J0ZWQgb24gQlNELCBhbmRcbi8vIHRoZSB1bmtub3duIHNpZ25hbHMganVzdCBmYWlsIHRvIHJlZ2lzdGVyLCBzbyB3ZSBjYW5cbi8vIGNhdGNoIHRoYXQgZWFzaWx5IGVub3VnaC5cbi8vXG4vLyBEb24ndCBib3RoZXIgd2l0aCBTSUdLSUxMLiAgSXQncyB1bmNhdGNoYWJsZSwgd2hpY2hcbi8vIG1lYW5zIHRoYXQgd2UgY2FuJ3QgZmlyZSBhbnkgY2FsbGJhY2tzIGFueXdheS5cbi8vXG4vLyBJZiBhIHVzZXIgZG9lcyBoYXBwZW4gdG8gcmVnaXN0ZXIgYSBoYW5kbGVyIG9uIGEgbm9uLVxuLy8gZmF0YWwgc2lnbmFsIGxpa2UgU0lHV0lOQ0ggb3Igc29tZXRoaW5nLCBhbmQgdGhlblxuLy8gZXhpdCwgaXQnbGwgZW5kIHVwIGZpcmluZyBgcHJvY2Vzcy5lbWl0KCdleGl0JylgLCBzb1xuLy8gdGhlIGhhbmRsZXIgd2lsbCBiZSBmaXJlZCBhbnl3YXkuXG4vL1xuLy8gU0lHQlVTLCBTSUdGUEUsIFNJR1NFR1YgYW5kIFNJR0lMTCwgd2hlbiBub3QgcmFpc2VkXG4vLyBhcnRpZmljaWFsbHksIGluaGVyZW50bHkgbGVhdmUgdGhlIHByb2Nlc3MgaW4gYVxuLy8gc3RhdGUgZnJvbSB3aGljaCBpdCBpcyBub3Qgc2FmZSB0byB0cnkgYW5kIGVudGVyIEpTXG4vLyBsaXN0ZW5lcnMuXG5tb2R1bGUuZXhwb3J0cyA9IFtcbiAgJ1NJR0FCUlQnLFxuICAnU0lHQUxSTScsXG4gICdTSUdIVVAnLFxuICAnU0lHSU5UJyxcbiAgJ1NJR1RFUk0nXG5dXG5cbmlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSAnd2luMzInKSB7XG4gIG1vZHVsZS5leHBvcnRzLnB1c2goXG4gICAgJ1NJR1ZUQUxSTScsXG4gICAgJ1NJR1hDUFUnLFxuICAgICdTSUdYRlNaJyxcbiAgICAnU0lHVVNSMicsXG4gICAgJ1NJR1RSQVAnLFxuICAgICdTSUdTWVMnLFxuICAgICdTSUdRVUlUJyxcbiAgICAnU0lHSU9UJ1xuICAgIC8vIHNob3VsZCBkZXRlY3QgcHJvZmlsZXIgYW5kIGVuYWJsZS9kaXNhYmxlIGFjY29yZGluZ2x5LlxuICAgIC8vIHNlZSAjMjFcbiAgICAvLyAnU0lHUFJPRidcbiAgKVxufVxuXG5pZiAocHJvY2Vzcy5wbGF0Zm9ybSA9PT0gJ2xpbnV4Jykge1xuICBtb2R1bGUuZXhwb3J0cy5wdXNoKFxuICAgICdTSUdJTycsXG4gICAgJ1NJR1BPTEwnLFxuICAgICdTSUdQV1InLFxuICAgICdTSUdTVEtGTFQnLFxuICAgICdTSUdVTlVTRUQnXG4gIClcbn1cbiIsICIvLyBOb3RlOiBzaW5jZSBueWMgdXNlcyB0aGlzIG1vZHVsZSB0byBvdXRwdXQgY292ZXJhZ2UsIGFueSBsaW5lc1xuLy8gdGhhdCBhcmUgaW4gdGhlIGRpcmVjdCBzeW5jIGZsb3cgb2YgbnljJ3Mgb3V0cHV0Q292ZXJhZ2UgYXJlXG4vLyBpZ25vcmVkLCBzaW5jZSB3ZSBjYW4gbmV2ZXIgZ2V0IGNvdmVyYWdlIGZvciB0aGVtLlxuLy8gZ3JhYiBhIHJlZmVyZW5jZSB0byBub2RlJ3MgcmVhbCBwcm9jZXNzIG9iamVjdCByaWdodCBhd2F5XG52YXIgcHJvY2VzcyA9IGdsb2JhbC5wcm9jZXNzXG5cbmNvbnN0IHByb2Nlc3NPayA9IGZ1bmN0aW9uIChwcm9jZXNzKSB7XG4gIHJldHVybiBwcm9jZXNzICYmXG4gICAgdHlwZW9mIHByb2Nlc3MgPT09ICdvYmplY3QnICYmXG4gICAgdHlwZW9mIHByb2Nlc3MucmVtb3ZlTGlzdGVuZXIgPT09ICdmdW5jdGlvbicgJiZcbiAgICB0eXBlb2YgcHJvY2Vzcy5lbWl0ID09PSAnZnVuY3Rpb24nICYmXG4gICAgdHlwZW9mIHByb2Nlc3MucmVhbGx5RXhpdCA9PT0gJ2Z1bmN0aW9uJyAmJlxuICAgIHR5cGVvZiBwcm9jZXNzLmxpc3RlbmVycyA9PT0gJ2Z1bmN0aW9uJyAmJlxuICAgIHR5cGVvZiBwcm9jZXNzLmtpbGwgPT09ICdmdW5jdGlvbicgJiZcbiAgICB0eXBlb2YgcHJvY2Vzcy5waWQgPT09ICdudW1iZXInICYmXG4gICAgdHlwZW9mIHByb2Nlc3Mub24gPT09ICdmdW5jdGlvbidcbn1cblxuLy8gc29tZSBraW5kIG9mIG5vbi1ub2RlIGVudmlyb25tZW50LCBqdXN0IG5vLW9wXG4vKiBpc3RhbmJ1bCBpZ25vcmUgaWYgKi9cbmlmICghcHJvY2Vzc09rKHByb2Nlc3MpKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKCkge1xuICAgIHJldHVybiBmdW5jdGlvbiAoKSB7fVxuICB9XG59IGVsc2Uge1xuICB2YXIgYXNzZXJ0ID0gcmVxdWlyZSgnYXNzZXJ0JylcbiAgdmFyIHNpZ25hbHMgPSByZXF1aXJlKCcuL3NpZ25hbHMuanMnKVxuICB2YXIgaXNXaW4gPSAvXndpbi9pLnRlc3QocHJvY2Vzcy5wbGF0Zm9ybSlcblxuICB2YXIgRUUgPSByZXF1aXJlKCdldmVudHMnKVxuICAvKiBpc3RhbmJ1bCBpZ25vcmUgaWYgKi9cbiAgaWYgKHR5cGVvZiBFRSAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIEVFID0gRUUuRXZlbnRFbWl0dGVyXG4gIH1cblxuICB2YXIgZW1pdHRlclxuICBpZiAocHJvY2Vzcy5fX3NpZ25hbF9leGl0X2VtaXR0ZXJfXykge1xuICAgIGVtaXR0ZXIgPSBwcm9jZXNzLl9fc2lnbmFsX2V4aXRfZW1pdHRlcl9fXG4gIH0gZWxzZSB7XG4gICAgZW1pdHRlciA9IHByb2Nlc3MuX19zaWduYWxfZXhpdF9lbWl0dGVyX18gPSBuZXcgRUUoKVxuICAgIGVtaXR0ZXIuY291bnQgPSAwXG4gICAgZW1pdHRlci5lbWl0dGVkID0ge31cbiAgfVxuXG4gIC8vIEJlY2F1c2UgdGhpcyBlbWl0dGVyIGlzIGEgZ2xvYmFsLCB3ZSBoYXZlIHRvIGNoZWNrIHRvIHNlZSBpZiBhXG4gIC8vIHByZXZpb3VzIHZlcnNpb24gb2YgdGhpcyBsaWJyYXJ5IGZhaWxlZCB0byBlbmFibGUgaW5maW5pdGUgbGlzdGVuZXJzLlxuICAvLyBJIGtub3cgd2hhdCB5b3UncmUgYWJvdXQgdG8gc2F5LiAgQnV0IGxpdGVyYWxseSBldmVyeXRoaW5nIGFib3V0XG4gIC8vIHNpZ25hbC1leGl0IGlzIGEgY29tcHJvbWlzZSB3aXRoIGV2aWwuICBHZXQgdXNlZCB0byBpdC5cbiAgaWYgKCFlbWl0dGVyLmluZmluaXRlKSB7XG4gICAgZW1pdHRlci5zZXRNYXhMaXN0ZW5lcnMoSW5maW5pdHkpXG4gICAgZW1pdHRlci5pbmZpbml0ZSA9IHRydWVcbiAgfVxuXG4gIG1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGNiLCBvcHRzKSB7XG4gICAgLyogaXN0YW5idWwgaWdub3JlIGlmICovXG4gICAgaWYgKCFwcm9jZXNzT2soZ2xvYmFsLnByb2Nlc3MpKSB7XG4gICAgICByZXR1cm4gZnVuY3Rpb24gKCkge31cbiAgICB9XG4gICAgYXNzZXJ0LmVxdWFsKHR5cGVvZiBjYiwgJ2Z1bmN0aW9uJywgJ2EgY2FsbGJhY2sgbXVzdCBiZSBwcm92aWRlZCBmb3IgZXhpdCBoYW5kbGVyJylcblxuICAgIGlmIChsb2FkZWQgPT09IGZhbHNlKSB7XG4gICAgICBsb2FkKClcbiAgICB9XG5cbiAgICB2YXIgZXYgPSAnZXhpdCdcbiAgICBpZiAob3B0cyAmJiBvcHRzLmFsd2F5c0xhc3QpIHtcbiAgICAgIGV2ID0gJ2FmdGVyZXhpdCdcbiAgICB9XG5cbiAgICB2YXIgcmVtb3ZlID0gZnVuY3Rpb24gKCkge1xuICAgICAgZW1pdHRlci5yZW1vdmVMaXN0ZW5lcihldiwgY2IpXG4gICAgICBpZiAoZW1pdHRlci5saXN0ZW5lcnMoJ2V4aXQnKS5sZW5ndGggPT09IDAgJiZcbiAgICAgICAgICBlbWl0dGVyLmxpc3RlbmVycygnYWZ0ZXJleGl0JykubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHVubG9hZCgpXG4gICAgICB9XG4gICAgfVxuICAgIGVtaXR0ZXIub24oZXYsIGNiKVxuXG4gICAgcmV0dXJuIHJlbW92ZVxuICB9XG5cbiAgdmFyIHVubG9hZCA9IGZ1bmN0aW9uIHVubG9hZCAoKSB7XG4gICAgaWYgKCFsb2FkZWQgfHwgIXByb2Nlc3NPayhnbG9iYWwucHJvY2VzcykpIHtcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBsb2FkZWQgPSBmYWxzZVxuXG4gICAgc2lnbmFscy5mb3JFYWNoKGZ1bmN0aW9uIChzaWcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHByb2Nlc3MucmVtb3ZlTGlzdGVuZXIoc2lnLCBzaWdMaXN0ZW5lcnNbc2lnXSlcbiAgICAgIH0gY2F0Y2ggKGVyKSB7fVxuICAgIH0pXG4gICAgcHJvY2Vzcy5lbWl0ID0gb3JpZ2luYWxQcm9jZXNzRW1pdFxuICAgIHByb2Nlc3MucmVhbGx5RXhpdCA9IG9yaWdpbmFsUHJvY2Vzc1JlYWxseUV4aXRcbiAgICBlbWl0dGVyLmNvdW50IC09IDFcbiAgfVxuICBtb2R1bGUuZXhwb3J0cy51bmxvYWQgPSB1bmxvYWRcblxuICB2YXIgZW1pdCA9IGZ1bmN0aW9uIGVtaXQgKGV2ZW50LCBjb2RlLCBzaWduYWwpIHtcbiAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgaWYgKi9cbiAgICBpZiAoZW1pdHRlci5lbWl0dGVkW2V2ZW50XSkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGVtaXR0ZXIuZW1pdHRlZFtldmVudF0gPSB0cnVlXG4gICAgZW1pdHRlci5lbWl0KGV2ZW50LCBjb2RlLCBzaWduYWwpXG4gIH1cblxuICAvLyB7IDxzaWduYWw+OiA8bGlzdGVuZXIgZm4+LCAuLi4gfVxuICB2YXIgc2lnTGlzdGVuZXJzID0ge31cbiAgc2lnbmFscy5mb3JFYWNoKGZ1bmN0aW9uIChzaWcpIHtcbiAgICBzaWdMaXN0ZW5lcnNbc2lnXSA9IGZ1bmN0aW9uIGxpc3RlbmVyICgpIHtcbiAgICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBpZiAqL1xuICAgICAgaWYgKCFwcm9jZXNzT2soZ2xvYmFsLnByb2Nlc3MpKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgLy8gSWYgdGhlcmUgYXJlIG5vIG90aGVyIGxpc3RlbmVycywgYW4gZXhpdCBpcyBjb21pbmchXG4gICAgICAvLyBTaW1wbGVzdCB3YXk6IHJlbW92ZSB1cyBhbmQgdGhlbiByZS1zZW5kIHRoZSBzaWduYWwuXG4gICAgICAvLyBXZSBrbm93IHRoYXQgdGhpcyB3aWxsIGtpbGwgdGhlIHByb2Nlc3MsIHNvIHdlIGNhblxuICAgICAgLy8gc2FmZWx5IGVtaXQgbm93LlxuICAgICAgdmFyIGxpc3RlbmVycyA9IHByb2Nlc3MubGlzdGVuZXJzKHNpZylcbiAgICAgIGlmIChsaXN0ZW5lcnMubGVuZ3RoID09PSBlbWl0dGVyLmNvdW50KSB7XG4gICAgICAgIHVubG9hZCgpXG4gICAgICAgIGVtaXQoJ2V4aXQnLCBudWxsLCBzaWcpXG4gICAgICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICovXG4gICAgICAgIGVtaXQoJ2FmdGVyZXhpdCcsIG51bGwsIHNpZylcbiAgICAgICAgLyogaXN0YW5idWwgaWdub3JlIG5leHQgKi9cbiAgICAgICAgaWYgKGlzV2luICYmIHNpZyA9PT0gJ1NJR0hVUCcpIHtcbiAgICAgICAgICAvLyBcIlNJR0hVUFwiIHRocm93cyBhbiBgRU5PU1lTYCBlcnJvciBvbiBXaW5kb3dzLFxuICAgICAgICAgIC8vIHNvIHVzZSBhIHN1cHBvcnRlZCBzaWduYWwgaW5zdGVhZFxuICAgICAgICAgIHNpZyA9ICdTSUdJTlQnXG4gICAgICAgIH1cbiAgICAgICAgLyogaXN0YW5idWwgaWdub3JlIG5leHQgKi9cbiAgICAgICAgcHJvY2Vzcy5raWxsKHByb2Nlc3MucGlkLCBzaWcpXG4gICAgICB9XG4gICAgfVxuICB9KVxuXG4gIG1vZHVsZS5leHBvcnRzLnNpZ25hbHMgPSBmdW5jdGlvbiAoKSB7XG4gICAgcmV0dXJuIHNpZ25hbHNcbiAgfVxuXG4gIHZhciBsb2FkZWQgPSBmYWxzZVxuXG4gIHZhciBsb2FkID0gZnVuY3Rpb24gbG9hZCAoKSB7XG4gICAgaWYgKGxvYWRlZCB8fCAhcHJvY2Vzc09rKGdsb2JhbC5wcm9jZXNzKSkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGxvYWRlZCA9IHRydWVcblxuICAgIC8vIFRoaXMgaXMgdGhlIG51bWJlciBvZiBvblNpZ25hbEV4aXQncyB0aGF0IGFyZSBpbiBwbGF5LlxuICAgIC8vIEl0J3MgaW1wb3J0YW50IHNvIHRoYXQgd2UgY2FuIGNvdW50IHRoZSBjb3JyZWN0IG51bWJlciBvZlxuICAgIC8vIGxpc3RlbmVycyBvbiBzaWduYWxzLCBhbmQgZG9uJ3Qgd2FpdCBmb3IgdGhlIG90aGVyIG9uZSB0b1xuICAgIC8vIGhhbmRsZSBpdCBpbnN0ZWFkIG9mIHVzLlxuICAgIGVtaXR0ZXIuY291bnQgKz0gMVxuXG4gICAgc2lnbmFscyA9IHNpZ25hbHMuZmlsdGVyKGZ1bmN0aW9uIChzaWcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHByb2Nlc3Mub24oc2lnLCBzaWdMaXN0ZW5lcnNbc2lnXSlcbiAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgIH0gY2F0Y2ggKGVyKSB7XG4gICAgICAgIHJldHVybiBmYWxzZVxuICAgICAgfVxuICAgIH0pXG5cbiAgICBwcm9jZXNzLmVtaXQgPSBwcm9jZXNzRW1pdFxuICAgIHByb2Nlc3MucmVhbGx5RXhpdCA9IHByb2Nlc3NSZWFsbHlFeGl0XG4gIH1cbiAgbW9kdWxlLmV4cG9ydHMubG9hZCA9IGxvYWRcblxuICB2YXIgb3JpZ2luYWxQcm9jZXNzUmVhbGx5RXhpdCA9IHByb2Nlc3MucmVhbGx5RXhpdFxuICB2YXIgcHJvY2Vzc1JlYWxseUV4aXQgPSBmdW5jdGlvbiBwcm9jZXNzUmVhbGx5RXhpdCAoY29kZSkge1xuICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBpZiAqL1xuICAgIGlmICghcHJvY2Vzc09rKGdsb2JhbC5wcm9jZXNzKSkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIHByb2Nlc3MuZXhpdENvZGUgPSBjb2RlIHx8IC8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICovIDBcbiAgICBlbWl0KCdleGl0JywgcHJvY2Vzcy5leGl0Q29kZSwgbnVsbClcbiAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL1xuICAgIGVtaXQoJ2FmdGVyZXhpdCcsIHByb2Nlc3MuZXhpdENvZGUsIG51bGwpXG4gICAgLyogaXN0YW5idWwgaWdub3JlIG5leHQgKi9cbiAgICBvcmlnaW5hbFByb2Nlc3NSZWFsbHlFeGl0LmNhbGwocHJvY2VzcywgcHJvY2Vzcy5leGl0Q29kZSlcbiAgfVxuXG4gIHZhciBvcmlnaW5hbFByb2Nlc3NFbWl0ID0gcHJvY2Vzcy5lbWl0XG4gIHZhciBwcm9jZXNzRW1pdCA9IGZ1bmN0aW9uIHByb2Nlc3NFbWl0IChldiwgYXJnKSB7XG4gICAgaWYgKGV2ID09PSAnZXhpdCcgJiYgcHJvY2Vzc09rKGdsb2JhbC5wcm9jZXNzKSkge1xuICAgICAgLyogaXN0YW5idWwgaWdub3JlIGVsc2UgKi9cbiAgICAgIGlmIChhcmcgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICBwcm9jZXNzLmV4aXRDb2RlID0gYXJnXG4gICAgICB9XG4gICAgICB2YXIgcmV0ID0gb3JpZ2luYWxQcm9jZXNzRW1pdC5hcHBseSh0aGlzLCBhcmd1bWVudHMpXG4gICAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL1xuICAgICAgZW1pdCgnZXhpdCcsIHByb2Nlc3MuZXhpdENvZGUsIG51bGwpXG4gICAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL1xuICAgICAgZW1pdCgnYWZ0ZXJleGl0JywgcHJvY2Vzcy5leGl0Q29kZSwgbnVsbClcbiAgICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICovXG4gICAgICByZXR1cm4gcmV0XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBvcmlnaW5hbFByb2Nlc3NFbWl0LmFwcGx5KHRoaXMsIGFyZ3VtZW50cylcbiAgICB9XG4gIH1cbn1cbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCBvcyA9IHJlcXVpcmUoJ29zJyk7XG5jb25zdCBvbkV4aXQgPSByZXF1aXJlKCdzaWduYWwtZXhpdCcpO1xuXG5jb25zdCBERUZBVUxUX0ZPUkNFX0tJTExfVElNRU9VVCA9IDEwMDAgKiA1O1xuXG4vLyBNb25rZXktcGF0Y2hlcyBgY2hpbGRQcm9jZXNzLmtpbGwoKWAgdG8gYWRkIGBmb3JjZUtpbGxBZnRlclRpbWVvdXRgIGJlaGF2aW9yXG5jb25zdCBzcGF3bmVkS2lsbCA9IChraWxsLCBzaWduYWwgPSAnU0lHVEVSTScsIG9wdGlvbnMgPSB7fSkgPT4ge1xuXHRjb25zdCBraWxsUmVzdWx0ID0ga2lsbChzaWduYWwpO1xuXHRzZXRLaWxsVGltZW91dChraWxsLCBzaWduYWwsIG9wdGlvbnMsIGtpbGxSZXN1bHQpO1xuXHRyZXR1cm4ga2lsbFJlc3VsdDtcbn07XG5cbmNvbnN0IHNldEtpbGxUaW1lb3V0ID0gKGtpbGwsIHNpZ25hbCwgb3B0aW9ucywga2lsbFJlc3VsdCkgPT4ge1xuXHRpZiAoIXNob3VsZEZvcmNlS2lsbChzaWduYWwsIG9wdGlvbnMsIGtpbGxSZXN1bHQpKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgdGltZW91dCA9IGdldEZvcmNlS2lsbEFmdGVyVGltZW91dChvcHRpb25zKTtcblx0Y29uc3QgdCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdGtpbGwoJ1NJR0tJTEwnKTtcblx0fSwgdGltZW91dCk7XG5cblx0Ly8gR3VhcmRlZCBiZWNhdXNlIHRoZXJlJ3Mgbm8gYC51bnJlZigpYCB3aGVuIGBleGVjYWAgaXMgdXNlZCBpbiB0aGUgcmVuZGVyZXJcblx0Ly8gcHJvY2VzcyBpbiBFbGVjdHJvbi4gVGhpcyBjYW5ub3QgYmUgdGVzdGVkIHNpbmNlIHdlIGRvbid0IHJ1biB0ZXN0cyBpblxuXHQvLyBFbGVjdHJvbi5cblx0Ly8gaXN0YW5idWwgaWdub3JlIGVsc2Vcblx0aWYgKHQudW5yZWYpIHtcblx0XHR0LnVucmVmKCk7XG5cdH1cbn07XG5cbmNvbnN0IHNob3VsZEZvcmNlS2lsbCA9IChzaWduYWwsIHtmb3JjZUtpbGxBZnRlclRpbWVvdXR9LCBraWxsUmVzdWx0KSA9PiB7XG5cdHJldHVybiBpc1NpZ3Rlcm0oc2lnbmFsKSAmJiBmb3JjZUtpbGxBZnRlclRpbWVvdXQgIT09IGZhbHNlICYmIGtpbGxSZXN1bHQ7XG59O1xuXG5jb25zdCBpc1NpZ3Rlcm0gPSBzaWduYWwgPT4ge1xuXHRyZXR1cm4gc2lnbmFsID09PSBvcy5jb25zdGFudHMuc2lnbmFscy5TSUdURVJNIHx8XG5cdFx0KHR5cGVvZiBzaWduYWwgPT09ICdzdHJpbmcnICYmIHNpZ25hbC50b1VwcGVyQ2FzZSgpID09PSAnU0lHVEVSTScpO1xufTtcblxuY29uc3QgZ2V0Rm9yY2VLaWxsQWZ0ZXJUaW1lb3V0ID0gKHtmb3JjZUtpbGxBZnRlclRpbWVvdXQgPSB0cnVlfSkgPT4ge1xuXHRpZiAoZm9yY2VLaWxsQWZ0ZXJUaW1lb3V0ID09PSB0cnVlKSB7XG5cdFx0cmV0dXJuIERFRkFVTFRfRk9SQ0VfS0lMTF9USU1FT1VUO1xuXHR9XG5cblx0aWYgKCFOdW1iZXIuaXNGaW5pdGUoZm9yY2VLaWxsQWZ0ZXJUaW1lb3V0KSB8fCBmb3JjZUtpbGxBZnRlclRpbWVvdXQgPCAwKSB7XG5cdFx0dGhyb3cgbmV3IFR5cGVFcnJvcihgRXhwZWN0ZWQgdGhlIFxcYGZvcmNlS2lsbEFmdGVyVGltZW91dFxcYCBvcHRpb24gdG8gYmUgYSBub24tbmVnYXRpdmUgaW50ZWdlciwgZ290IFxcYCR7Zm9yY2VLaWxsQWZ0ZXJUaW1lb3V0fVxcYCAoJHt0eXBlb2YgZm9yY2VLaWxsQWZ0ZXJUaW1lb3V0fSlgKTtcblx0fVxuXG5cdHJldHVybiBmb3JjZUtpbGxBZnRlclRpbWVvdXQ7XG59O1xuXG4vLyBgY2hpbGRQcm9jZXNzLmNhbmNlbCgpYFxuY29uc3Qgc3Bhd25lZENhbmNlbCA9IChzcGF3bmVkLCBjb250ZXh0KSA9PiB7XG5cdGNvbnN0IGtpbGxSZXN1bHQgPSBzcGF3bmVkLmtpbGwoKTtcblxuXHRpZiAoa2lsbFJlc3VsdCkge1xuXHRcdGNvbnRleHQuaXNDYW5jZWxlZCA9IHRydWU7XG5cdH1cbn07XG5cbmNvbnN0IHRpbWVvdXRLaWxsID0gKHNwYXduZWQsIHNpZ25hbCwgcmVqZWN0KSA9PiB7XG5cdHNwYXduZWQua2lsbChzaWduYWwpO1xuXHRyZWplY3QoT2JqZWN0LmFzc2lnbihuZXcgRXJyb3IoJ1RpbWVkIG91dCcpLCB7dGltZWRPdXQ6IHRydWUsIHNpZ25hbH0pKTtcbn07XG5cbi8vIGB0aW1lb3V0YCBvcHRpb24gaGFuZGxpbmdcbmNvbnN0IHNldHVwVGltZW91dCA9IChzcGF3bmVkLCB7dGltZW91dCwga2lsbFNpZ25hbCA9ICdTSUdURVJNJ30sIHNwYXduZWRQcm9taXNlKSA9PiB7XG5cdGlmICh0aW1lb3V0ID09PSAwIHx8IHRpbWVvdXQgPT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBzcGF3bmVkUHJvbWlzZTtcblx0fVxuXG5cdGxldCB0aW1lb3V0SWQ7XG5cdGNvbnN0IHRpbWVvdXRQcm9taXNlID0gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdHRpbWVvdXRJZCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdFx0dGltZW91dEtpbGwoc3Bhd25lZCwga2lsbFNpZ25hbCwgcmVqZWN0KTtcblx0XHR9LCB0aW1lb3V0KTtcblx0fSk7XG5cblx0Y29uc3Qgc2FmZVNwYXduZWRQcm9taXNlID0gc3Bhd25lZFByb21pc2UuZmluYWxseSgoKSA9PiB7XG5cdFx0Y2xlYXJUaW1lb3V0KHRpbWVvdXRJZCk7XG5cdH0pO1xuXG5cdHJldHVybiBQcm9taXNlLnJhY2UoW3RpbWVvdXRQcm9taXNlLCBzYWZlU3Bhd25lZFByb21pc2VdKTtcbn07XG5cbmNvbnN0IHZhbGlkYXRlVGltZW91dCA9ICh7dGltZW91dH0pID0+IHtcblx0aWYgKHRpbWVvdXQgIT09IHVuZGVmaW5lZCAmJiAoIU51bWJlci5pc0Zpbml0ZSh0aW1lb3V0KSB8fCB0aW1lb3V0IDwgMCkpIHtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKGBFeHBlY3RlZCB0aGUgXFxgdGltZW91dFxcYCBvcHRpb24gdG8gYmUgYSBub24tbmVnYXRpdmUgaW50ZWdlciwgZ290IFxcYCR7dGltZW91dH1cXGAgKCR7dHlwZW9mIHRpbWVvdXR9KWApO1xuXHR9XG59O1xuXG4vLyBgY2xlYW51cGAgb3B0aW9uIGhhbmRsaW5nXG5jb25zdCBzZXRFeGl0SGFuZGxlciA9IGFzeW5jIChzcGF3bmVkLCB7Y2xlYW51cCwgZGV0YWNoZWR9LCB0aW1lZFByb21pc2UpID0+IHtcblx0aWYgKCFjbGVhbnVwIHx8IGRldGFjaGVkKSB7XG5cdFx0cmV0dXJuIHRpbWVkUHJvbWlzZTtcblx0fVxuXG5cdGNvbnN0IHJlbW92ZUV4aXRIYW5kbGVyID0gb25FeGl0KCgpID0+IHtcblx0XHRzcGF3bmVkLmtpbGwoKTtcblx0fSk7XG5cblx0cmV0dXJuIHRpbWVkUHJvbWlzZS5maW5hbGx5KCgpID0+IHtcblx0XHRyZW1vdmVFeGl0SGFuZGxlcigpO1xuXHR9KTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuXHRzcGF3bmVkS2lsbCxcblx0c3Bhd25lZENhbmNlbCxcblx0c2V0dXBUaW1lb3V0LFxuXHR2YWxpZGF0ZVRpbWVvdXQsXG5cdHNldEV4aXRIYW5kbGVyXG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgaXNTdHJlYW0gPSBzdHJlYW0gPT5cblx0c3RyZWFtICE9PSBudWxsICYmXG5cdHR5cGVvZiBzdHJlYW0gPT09ICdvYmplY3QnICYmXG5cdHR5cGVvZiBzdHJlYW0ucGlwZSA9PT0gJ2Z1bmN0aW9uJztcblxuaXNTdHJlYW0ud3JpdGFibGUgPSBzdHJlYW0gPT5cblx0aXNTdHJlYW0oc3RyZWFtKSAmJlxuXHRzdHJlYW0ud3JpdGFibGUgIT09IGZhbHNlICYmXG5cdHR5cGVvZiBzdHJlYW0uX3dyaXRlID09PSAnZnVuY3Rpb24nICYmXG5cdHR5cGVvZiBzdHJlYW0uX3dyaXRhYmxlU3RhdGUgPT09ICdvYmplY3QnO1xuXG5pc1N0cmVhbS5yZWFkYWJsZSA9IHN0cmVhbSA9PlxuXHRpc1N0cmVhbShzdHJlYW0pICYmXG5cdHN0cmVhbS5yZWFkYWJsZSAhPT0gZmFsc2UgJiZcblx0dHlwZW9mIHN0cmVhbS5fcmVhZCA9PT0gJ2Z1bmN0aW9uJyAmJlxuXHR0eXBlb2Ygc3RyZWFtLl9yZWFkYWJsZVN0YXRlID09PSAnb2JqZWN0JztcblxuaXNTdHJlYW0uZHVwbGV4ID0gc3RyZWFtID0+XG5cdGlzU3RyZWFtLndyaXRhYmxlKHN0cmVhbSkgJiZcblx0aXNTdHJlYW0ucmVhZGFibGUoc3RyZWFtKTtcblxuaXNTdHJlYW0udHJhbnNmb3JtID0gc3RyZWFtID0+XG5cdGlzU3RyZWFtLmR1cGxleChzdHJlYW0pICYmXG5cdHR5cGVvZiBzdHJlYW0uX3RyYW5zZm9ybSA9PT0gJ2Z1bmN0aW9uJztcblxubW9kdWxlLmV4cG9ydHMgPSBpc1N0cmVhbTtcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCB7UGFzc1Rocm91Z2g6IFBhc3NUaHJvdWdoU3RyZWFtfSA9IHJlcXVpcmUoJ3N0cmVhbScpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IG9wdGlvbnMgPT4ge1xuXHRvcHRpb25zID0gey4uLm9wdGlvbnN9O1xuXG5cdGNvbnN0IHthcnJheX0gPSBvcHRpb25zO1xuXHRsZXQge2VuY29kaW5nfSA9IG9wdGlvbnM7XG5cdGNvbnN0IGlzQnVmZmVyID0gZW5jb2RpbmcgPT09ICdidWZmZXInO1xuXHRsZXQgb2JqZWN0TW9kZSA9IGZhbHNlO1xuXG5cdGlmIChhcnJheSkge1xuXHRcdG9iamVjdE1vZGUgPSAhKGVuY29kaW5nIHx8IGlzQnVmZmVyKTtcblx0fSBlbHNlIHtcblx0XHRlbmNvZGluZyA9IGVuY29kaW5nIHx8ICd1dGY4Jztcblx0fVxuXG5cdGlmIChpc0J1ZmZlcikge1xuXHRcdGVuY29kaW5nID0gbnVsbDtcblx0fVxuXG5cdGNvbnN0IHN0cmVhbSA9IG5ldyBQYXNzVGhyb3VnaFN0cmVhbSh7b2JqZWN0TW9kZX0pO1xuXG5cdGlmIChlbmNvZGluZykge1xuXHRcdHN0cmVhbS5zZXRFbmNvZGluZyhlbmNvZGluZyk7XG5cdH1cblxuXHRsZXQgbGVuZ3RoID0gMDtcblx0Y29uc3QgY2h1bmtzID0gW107XG5cblx0c3RyZWFtLm9uKCdkYXRhJywgY2h1bmsgPT4ge1xuXHRcdGNodW5rcy5wdXNoKGNodW5rKTtcblxuXHRcdGlmIChvYmplY3RNb2RlKSB7XG5cdFx0XHRsZW5ndGggPSBjaHVua3MubGVuZ3RoO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRsZW5ndGggKz0gY2h1bmsubGVuZ3RoO1xuXHRcdH1cblx0fSk7XG5cblx0c3RyZWFtLmdldEJ1ZmZlcmVkVmFsdWUgPSAoKSA9PiB7XG5cdFx0aWYgKGFycmF5KSB7XG5cdFx0XHRyZXR1cm4gY2h1bmtzO1xuXHRcdH1cblxuXHRcdHJldHVybiBpc0J1ZmZlciA/IEJ1ZmZlci5jb25jYXQoY2h1bmtzLCBsZW5ndGgpIDogY2h1bmtzLmpvaW4oJycpO1xuXHR9O1xuXG5cdHN0cmVhbS5nZXRCdWZmZXJlZExlbmd0aCA9ICgpID0+IGxlbmd0aDtcblxuXHRyZXR1cm4gc3RyZWFtO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCB7Y29uc3RhbnRzOiBCdWZmZXJDb25zdGFudHN9ID0gcmVxdWlyZSgnYnVmZmVyJyk7XG5jb25zdCBzdHJlYW0gPSByZXF1aXJlKCdzdHJlYW0nKTtcbmNvbnN0IHtwcm9taXNpZnl9ID0gcmVxdWlyZSgndXRpbCcpO1xuY29uc3QgYnVmZmVyU3RyZWFtID0gcmVxdWlyZSgnLi9idWZmZXItc3RyZWFtJyk7XG5cbmNvbnN0IHN0cmVhbVBpcGVsaW5lUHJvbWlzaWZpZWQgPSBwcm9taXNpZnkoc3RyZWFtLnBpcGVsaW5lKTtcblxuY2xhc3MgTWF4QnVmZmVyRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG5cdGNvbnN0cnVjdG9yKCkge1xuXHRcdHN1cGVyKCdtYXhCdWZmZXIgZXhjZWVkZWQnKTtcblx0XHR0aGlzLm5hbWUgPSAnTWF4QnVmZmVyRXJyb3InO1xuXHR9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGdldFN0cmVhbShpbnB1dFN0cmVhbSwgb3B0aW9ucykge1xuXHRpZiAoIWlucHV0U3RyZWFtKSB7XG5cdFx0dGhyb3cgbmV3IEVycm9yKCdFeHBlY3RlZCBhIHN0cmVhbScpO1xuXHR9XG5cblx0b3B0aW9ucyA9IHtcblx0XHRtYXhCdWZmZXI6IEluZmluaXR5LFxuXHRcdC4uLm9wdGlvbnNcblx0fTtcblxuXHRjb25zdCB7bWF4QnVmZmVyfSA9IG9wdGlvbnM7XG5cdGNvbnN0IHN0cmVhbSA9IGJ1ZmZlclN0cmVhbShvcHRpb25zKTtcblxuXHRhd2FpdCBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0Y29uc3QgcmVqZWN0UHJvbWlzZSA9IGVycm9yID0+IHtcblx0XHRcdC8vIERvbid0IHJldHJpZXZlIGFuIG92ZXJzaXplZCBidWZmZXIuXG5cdFx0XHRpZiAoZXJyb3IgJiYgc3RyZWFtLmdldEJ1ZmZlcmVkTGVuZ3RoKCkgPD0gQnVmZmVyQ29uc3RhbnRzLk1BWF9MRU5HVEgpIHtcblx0XHRcdFx0ZXJyb3IuYnVmZmVyZWREYXRhID0gc3RyZWFtLmdldEJ1ZmZlcmVkVmFsdWUoKTtcblx0XHRcdH1cblxuXHRcdFx0cmVqZWN0KGVycm9yKTtcblx0XHR9O1xuXG5cdFx0KGFzeW5jICgpID0+IHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGF3YWl0IHN0cmVhbVBpcGVsaW5lUHJvbWlzaWZpZWQoaW5wdXRTdHJlYW0sIHN0cmVhbSk7XG5cdFx0XHRcdHJlc29sdmUoKTtcblx0XHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRcdHJlamVjdFByb21pc2UoZXJyb3IpO1xuXHRcdFx0fVxuXHRcdH0pKCk7XG5cblx0XHRzdHJlYW0ub24oJ2RhdGEnLCAoKSA9PiB7XG5cdFx0XHRpZiAoc3RyZWFtLmdldEJ1ZmZlcmVkTGVuZ3RoKCkgPiBtYXhCdWZmZXIpIHtcblx0XHRcdFx0cmVqZWN0UHJvbWlzZShuZXcgTWF4QnVmZmVyRXJyb3IoKSk7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH0pO1xuXG5cdHJldHVybiBzdHJlYW0uZ2V0QnVmZmVyZWRWYWx1ZSgpO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGdldFN0cmVhbTtcbm1vZHVsZS5leHBvcnRzLmJ1ZmZlciA9IChzdHJlYW0sIG9wdGlvbnMpID0+IGdldFN0cmVhbShzdHJlYW0sIHsuLi5vcHRpb25zLCBlbmNvZGluZzogJ2J1ZmZlcid9KTtcbm1vZHVsZS5leHBvcnRzLmFycmF5ID0gKHN0cmVhbSwgb3B0aW9ucykgPT4gZ2V0U3RyZWFtKHN0cmVhbSwgey4uLm9wdGlvbnMsIGFycmF5OiB0cnVlfSk7XG5tb2R1bGUuZXhwb3J0cy5NYXhCdWZmZXJFcnJvciA9IE1heEJ1ZmZlckVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgeyBQYXNzVGhyb3VnaCB9ID0gcmVxdWlyZSgnc3RyZWFtJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKC8qc3RyZWFtcy4uLiovKSB7XG4gIHZhciBzb3VyY2VzID0gW11cbiAgdmFyIG91dHB1dCAgPSBuZXcgUGFzc1Rocm91Z2goe29iamVjdE1vZGU6IHRydWV9KVxuXG4gIG91dHB1dC5zZXRNYXhMaXN0ZW5lcnMoMClcblxuICBvdXRwdXQuYWRkID0gYWRkXG4gIG91dHB1dC5pc0VtcHR5ID0gaXNFbXB0eVxuXG4gIG91dHB1dC5vbigndW5waXBlJywgcmVtb3ZlKVxuXG4gIEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGFyZ3VtZW50cykuZm9yRWFjaChhZGQpXG5cbiAgcmV0dXJuIG91dHB1dFxuXG4gIGZ1bmN0aW9uIGFkZCAoc291cmNlKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkoc291cmNlKSkge1xuICAgICAgc291cmNlLmZvckVhY2goYWRkKVxuICAgICAgcmV0dXJuIHRoaXNcbiAgICB9XG5cbiAgICBzb3VyY2VzLnB1c2goc291cmNlKTtcbiAgICBzb3VyY2Uub25jZSgnZW5kJywgcmVtb3ZlLmJpbmQobnVsbCwgc291cmNlKSlcbiAgICBzb3VyY2Uub25jZSgnZXJyb3InLCBvdXRwdXQuZW1pdC5iaW5kKG91dHB1dCwgJ2Vycm9yJykpXG4gICAgc291cmNlLnBpcGUob3V0cHV0LCB7ZW5kOiBmYWxzZX0pXG4gICAgcmV0dXJuIHRoaXNcbiAgfVxuXG4gIGZ1bmN0aW9uIGlzRW1wdHkgKCkge1xuICAgIHJldHVybiBzb3VyY2VzLmxlbmd0aCA9PSAwO1xuICB9XG5cbiAgZnVuY3Rpb24gcmVtb3ZlIChzb3VyY2UpIHtcbiAgICBzb3VyY2VzID0gc291cmNlcy5maWx0ZXIoZnVuY3Rpb24gKGl0KSB7IHJldHVybiBpdCAhPT0gc291cmNlIH0pXG4gICAgaWYgKCFzb3VyY2VzLmxlbmd0aCAmJiBvdXRwdXQucmVhZGFibGUpIHsgb3V0cHV0LmVuZCgpIH1cbiAgfVxufVxuIiwgIid1c2Ugc3RyaWN0JztcbmNvbnN0IGlzU3RyZWFtID0gcmVxdWlyZSgnaXMtc3RyZWFtJyk7XG5jb25zdCBnZXRTdHJlYW0gPSByZXF1aXJlKCdnZXQtc3RyZWFtJyk7XG5jb25zdCBtZXJnZVN0cmVhbSA9IHJlcXVpcmUoJ21lcmdlLXN0cmVhbScpO1xuXG4vLyBgaW5wdXRgIG9wdGlvblxuY29uc3QgaGFuZGxlSW5wdXQgPSAoc3Bhd25lZCwgaW5wdXQpID0+IHtcblx0Ly8gQ2hlY2tpbmcgZm9yIHN0ZGluIGlzIHdvcmthcm91bmQgZm9yIGh0dHBzOi8vZ2l0aHViLmNvbS9ub2RlanMvbm9kZS9pc3N1ZXMvMjY4NTJcblx0Ly8gQHRvZG8gcmVtb3ZlIGB8fCBzcGF3bmVkLnN0ZGluID09PSB1bmRlZmluZWRgIG9uY2Ugd2UgZHJvcCBzdXBwb3J0IGZvciBOb2RlLmpzIDw9MTIuMi4wXG5cdGlmIChpbnB1dCA9PT0gdW5kZWZpbmVkIHx8IHNwYXduZWQuc3RkaW4gPT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGlmIChpc1N0cmVhbShpbnB1dCkpIHtcblx0XHRpbnB1dC5waXBlKHNwYXduZWQuc3RkaW4pO1xuXHR9IGVsc2Uge1xuXHRcdHNwYXduZWQuc3RkaW4uZW5kKGlucHV0KTtcblx0fVxufTtcblxuLy8gYGFsbGAgaW50ZXJsZWF2ZXMgYHN0ZG91dGAgYW5kIGBzdGRlcnJgXG5jb25zdCBtYWtlQWxsU3RyZWFtID0gKHNwYXduZWQsIHthbGx9KSA9PiB7XG5cdGlmICghYWxsIHx8ICghc3Bhd25lZC5zdGRvdXQgJiYgIXNwYXduZWQuc3RkZXJyKSkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGNvbnN0IG1peGVkID0gbWVyZ2VTdHJlYW0oKTtcblxuXHRpZiAoc3Bhd25lZC5zdGRvdXQpIHtcblx0XHRtaXhlZC5hZGQoc3Bhd25lZC5zdGRvdXQpO1xuXHR9XG5cblx0aWYgKHNwYXduZWQuc3RkZXJyKSB7XG5cdFx0bWl4ZWQuYWRkKHNwYXduZWQuc3RkZXJyKTtcblx0fVxuXG5cdHJldHVybiBtaXhlZDtcbn07XG5cbi8vIE9uIGZhaWx1cmUsIGByZXN1bHQuc3Rkb3V0fHN0ZGVycnxhbGxgIHNob3VsZCBjb250YWluIHRoZSBjdXJyZW50bHkgYnVmZmVyZWQgc3RyZWFtXG5jb25zdCBnZXRCdWZmZXJlZERhdGEgPSBhc3luYyAoc3RyZWFtLCBzdHJlYW1Qcm9taXNlKSA9PiB7XG5cdGlmICghc3RyZWFtKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0c3RyZWFtLmRlc3Ryb3koKTtcblxuXHR0cnkge1xuXHRcdHJldHVybiBhd2FpdCBzdHJlYW1Qcm9taXNlO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdHJldHVybiBlcnJvci5idWZmZXJlZERhdGE7XG5cdH1cbn07XG5cbmNvbnN0IGdldFN0cmVhbVByb21pc2UgPSAoc3RyZWFtLCB7ZW5jb2RpbmcsIGJ1ZmZlciwgbWF4QnVmZmVyfSkgPT4ge1xuXHRpZiAoIXN0cmVhbSB8fCAhYnVmZmVyKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0aWYgKGVuY29kaW5nKSB7XG5cdFx0cmV0dXJuIGdldFN0cmVhbShzdHJlYW0sIHtlbmNvZGluZywgbWF4QnVmZmVyfSk7XG5cdH1cblxuXHRyZXR1cm4gZ2V0U3RyZWFtLmJ1ZmZlcihzdHJlYW0sIHttYXhCdWZmZXJ9KTtcbn07XG5cbi8vIFJldHJpZXZlIHJlc3VsdCBvZiBjaGlsZCBwcm9jZXNzOiBleGl0IGNvZGUsIHNpZ25hbCwgZXJyb3IsIHN0cmVhbXMgKHN0ZG91dC9zdGRlcnIvYWxsKVxuY29uc3QgZ2V0U3Bhd25lZFJlc3VsdCA9IGFzeW5jICh7c3Rkb3V0LCBzdGRlcnIsIGFsbH0sIHtlbmNvZGluZywgYnVmZmVyLCBtYXhCdWZmZXJ9LCBwcm9jZXNzRG9uZSkgPT4ge1xuXHRjb25zdCBzdGRvdXRQcm9taXNlID0gZ2V0U3RyZWFtUHJvbWlzZShzdGRvdXQsIHtlbmNvZGluZywgYnVmZmVyLCBtYXhCdWZmZXJ9KTtcblx0Y29uc3Qgc3RkZXJyUHJvbWlzZSA9IGdldFN0cmVhbVByb21pc2Uoc3RkZXJyLCB7ZW5jb2RpbmcsIGJ1ZmZlciwgbWF4QnVmZmVyfSk7XG5cdGNvbnN0IGFsbFByb21pc2UgPSBnZXRTdHJlYW1Qcm9taXNlKGFsbCwge2VuY29kaW5nLCBidWZmZXIsIG1heEJ1ZmZlcjogbWF4QnVmZmVyICogMn0pO1xuXG5cdHRyeSB7XG5cdFx0cmV0dXJuIGF3YWl0IFByb21pc2UuYWxsKFtwcm9jZXNzRG9uZSwgc3Rkb3V0UHJvbWlzZSwgc3RkZXJyUHJvbWlzZSwgYWxsUHJvbWlzZV0pO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdHJldHVybiBQcm9taXNlLmFsbChbXG5cdFx0XHR7ZXJyb3IsIHNpZ25hbDogZXJyb3Iuc2lnbmFsLCB0aW1lZE91dDogZXJyb3IudGltZWRPdXR9LFxuXHRcdFx0Z2V0QnVmZmVyZWREYXRhKHN0ZG91dCwgc3Rkb3V0UHJvbWlzZSksXG5cdFx0XHRnZXRCdWZmZXJlZERhdGEoc3RkZXJyLCBzdGRlcnJQcm9taXNlKSxcblx0XHRcdGdldEJ1ZmZlcmVkRGF0YShhbGwsIGFsbFByb21pc2UpXG5cdFx0XSk7XG5cdH1cbn07XG5cbmNvbnN0IHZhbGlkYXRlSW5wdXRTeW5jID0gKHtpbnB1dH0pID0+IHtcblx0aWYgKGlzU3RyZWFtKGlucHV0KSkge1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBgaW5wdXRgIG9wdGlvbiBjYW5ub3QgYmUgYSBzdHJlYW0gaW4gc3luYyBtb2RlJyk7XG5cdH1cbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuXHRoYW5kbGVJbnB1dCxcblx0bWFrZUFsbFN0cmVhbSxcblx0Z2V0U3Bhd25lZFJlc3VsdCxcblx0dmFsaWRhdGVJbnB1dFN5bmNcbn07XG5cbiIsICIndXNlIHN0cmljdCc7XG5cbmNvbnN0IG5hdGl2ZVByb21pc2VQcm90b3R5cGUgPSAoYXN5bmMgKCkgPT4ge30pKCkuY29uc3RydWN0b3IucHJvdG90eXBlO1xuY29uc3QgZGVzY3JpcHRvcnMgPSBbJ3RoZW4nLCAnY2F0Y2gnLCAnZmluYWxseSddLm1hcChwcm9wZXJ0eSA9PiBbXG5cdHByb3BlcnR5LFxuXHRSZWZsZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihuYXRpdmVQcm9taXNlUHJvdG90eXBlLCBwcm9wZXJ0eSlcbl0pO1xuXG4vLyBUaGUgcmV0dXJuIHZhbHVlIGlzIGEgbWl4aW4gb2YgYGNoaWxkUHJvY2Vzc2AgYW5kIGBQcm9taXNlYFxuY29uc3QgbWVyZ2VQcm9taXNlID0gKHNwYXduZWQsIHByb21pc2UpID0+IHtcblx0Zm9yIChjb25zdCBbcHJvcGVydHksIGRlc2NyaXB0b3JdIG9mIGRlc2NyaXB0b3JzKSB7XG5cdFx0Ly8gU3RhcnRpbmcgdGhlIG1haW4gYHByb21pc2VgIGlzIGRlZmVycmVkIHRvIGF2b2lkIGNvbnN1bWluZyBzdHJlYW1zXG5cdFx0Y29uc3QgdmFsdWUgPSB0eXBlb2YgcHJvbWlzZSA9PT0gJ2Z1bmN0aW9uJyA/XG5cdFx0XHQoLi4uYXJncykgPT4gUmVmbGVjdC5hcHBseShkZXNjcmlwdG9yLnZhbHVlLCBwcm9taXNlKCksIGFyZ3MpIDpcblx0XHRcdGRlc2NyaXB0b3IudmFsdWUuYmluZChwcm9taXNlKTtcblxuXHRcdFJlZmxlY3QuZGVmaW5lUHJvcGVydHkoc3Bhd25lZCwgcHJvcGVydHksIHsuLi5kZXNjcmlwdG9yLCB2YWx1ZX0pO1xuXHR9XG5cblx0cmV0dXJuIHNwYXduZWQ7XG59O1xuXG4vLyBVc2UgcHJvbWlzZXMgaW5zdGVhZCBvZiBgY2hpbGRfcHJvY2Vzc2AgZXZlbnRzXG5jb25zdCBnZXRTcGF3bmVkUHJvbWlzZSA9IHNwYXduZWQgPT4ge1xuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdHNwYXduZWQub24oJ2V4aXQnLCAoZXhpdENvZGUsIHNpZ25hbCkgPT4ge1xuXHRcdFx0cmVzb2x2ZSh7ZXhpdENvZGUsIHNpZ25hbH0pO1xuXHRcdH0pO1xuXG5cdFx0c3Bhd25lZC5vbignZXJyb3InLCBlcnJvciA9PiB7XG5cdFx0XHRyZWplY3QoZXJyb3IpO1xuXHRcdH0pO1xuXG5cdFx0aWYgKHNwYXduZWQuc3RkaW4pIHtcblx0XHRcdHNwYXduZWQuc3RkaW4ub24oJ2Vycm9yJywgZXJyb3IgPT4ge1xuXHRcdFx0XHRyZWplY3QoZXJyb3IpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHR9KTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuXHRtZXJnZVByb21pc2UsXG5cdGdldFNwYXduZWRQcm9taXNlXG59O1xuXG4iLCAiJ3VzZSBzdHJpY3QnO1xuY29uc3Qgbm9ybWFsaXplQXJncyA9IChmaWxlLCBhcmdzID0gW10pID0+IHtcblx0aWYgKCFBcnJheS5pc0FycmF5KGFyZ3MpKSB7XG5cdFx0cmV0dXJuIFtmaWxlXTtcblx0fVxuXG5cdHJldHVybiBbZmlsZSwgLi4uYXJnc107XG59O1xuXG5jb25zdCBOT19FU0NBUEVfUkVHRVhQID0gL15bXFx3Li1dKyQvO1xuY29uc3QgRE9VQkxFX1FVT1RFU19SRUdFWFAgPSAvXCIvZztcblxuY29uc3QgZXNjYXBlQXJnID0gYXJnID0+IHtcblx0aWYgKHR5cGVvZiBhcmcgIT09ICdzdHJpbmcnIHx8IE5PX0VTQ0FQRV9SRUdFWFAudGVzdChhcmcpKSB7XG5cdFx0cmV0dXJuIGFyZztcblx0fVxuXG5cdHJldHVybiBgXCIke2FyZy5yZXBsYWNlKERPVUJMRV9RVU9URVNfUkVHRVhQLCAnXFxcXFwiJyl9XCJgO1xufTtcblxuY29uc3Qgam9pbkNvbW1hbmQgPSAoZmlsZSwgYXJncykgPT4ge1xuXHRyZXR1cm4gbm9ybWFsaXplQXJncyhmaWxlLCBhcmdzKS5qb2luKCcgJyk7XG59O1xuXG5jb25zdCBnZXRFc2NhcGVkQ29tbWFuZCA9IChmaWxlLCBhcmdzKSA9PiB7XG5cdHJldHVybiBub3JtYWxpemVBcmdzKGZpbGUsIGFyZ3MpLm1hcChhcmcgPT4gZXNjYXBlQXJnKGFyZykpLmpvaW4oJyAnKTtcbn07XG5cbmNvbnN0IFNQQUNFU19SRUdFWFAgPSAvICsvZztcblxuLy8gSGFuZGxlIGBleGVjYS5jb21tYW5kKClgXG5jb25zdCBwYXJzZUNvbW1hbmQgPSBjb21tYW5kID0+IHtcblx0Y29uc3QgdG9rZW5zID0gW107XG5cdGZvciAoY29uc3QgdG9rZW4gb2YgY29tbWFuZC50cmltKCkuc3BsaXQoU1BBQ0VTX1JFR0VYUCkpIHtcblx0XHQvLyBBbGxvdyBzcGFjZXMgdG8gYmUgZXNjYXBlZCBieSBhIGJhY2tzbGFzaCBpZiBub3QgbWVhbnQgYXMgYSBkZWxpbWl0ZXJcblx0XHRjb25zdCBwcmV2aW91c1Rva2VuID0gdG9rZW5zW3Rva2Vucy5sZW5ndGggLSAxXTtcblx0XHRpZiAocHJldmlvdXNUb2tlbiAmJiBwcmV2aW91c1Rva2VuLmVuZHNXaXRoKCdcXFxcJykpIHtcblx0XHRcdC8vIE1lcmdlIHByZXZpb3VzIHRva2VuIHdpdGggY3VycmVudCBvbmVcblx0XHRcdHRva2Vuc1t0b2tlbnMubGVuZ3RoIC0gMV0gPSBgJHtwcmV2aW91c1Rva2VuLnNsaWNlKDAsIC0xKX0gJHt0b2tlbn1gO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0b2tlbnMucHVzaCh0b2tlbik7XG5cdFx0fVxuXHR9XG5cblx0cmV0dXJuIHRva2Vucztcbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuXHRqb2luQ29tbWFuZCxcblx0Z2V0RXNjYXBlZENvbW1hbmQsXG5cdHBhcnNlQ29tbWFuZFxufTtcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCBwYXRoID0gcmVxdWlyZSgncGF0aCcpO1xuY29uc3QgY2hpbGRQcm9jZXNzID0gcmVxdWlyZSgnY2hpbGRfcHJvY2VzcycpO1xuY29uc3QgY3Jvc3NTcGF3biA9IHJlcXVpcmUoJ2Nyb3NzLXNwYXduJyk7XG5jb25zdCBzdHJpcEZpbmFsTmV3bGluZSA9IHJlcXVpcmUoJ3N0cmlwLWZpbmFsLW5ld2xpbmUnKTtcbmNvbnN0IG5wbVJ1blBhdGggPSByZXF1aXJlKCducG0tcnVuLXBhdGgnKTtcbmNvbnN0IG9uZXRpbWUgPSByZXF1aXJlKCdvbmV0aW1lJyk7XG5jb25zdCBtYWtlRXJyb3IgPSByZXF1aXJlKCcuL2xpYi9lcnJvcicpO1xuY29uc3Qgbm9ybWFsaXplU3RkaW8gPSByZXF1aXJlKCcuL2xpYi9zdGRpbycpO1xuY29uc3Qge3NwYXduZWRLaWxsLCBzcGF3bmVkQ2FuY2VsLCBzZXR1cFRpbWVvdXQsIHZhbGlkYXRlVGltZW91dCwgc2V0RXhpdEhhbmRsZXJ9ID0gcmVxdWlyZSgnLi9saWIva2lsbCcpO1xuY29uc3Qge2hhbmRsZUlucHV0LCBnZXRTcGF3bmVkUmVzdWx0LCBtYWtlQWxsU3RyZWFtLCB2YWxpZGF0ZUlucHV0U3luY30gPSByZXF1aXJlKCcuL2xpYi9zdHJlYW0nKTtcbmNvbnN0IHttZXJnZVByb21pc2UsIGdldFNwYXduZWRQcm9taXNlfSA9IHJlcXVpcmUoJy4vbGliL3Byb21pc2UnKTtcbmNvbnN0IHtqb2luQ29tbWFuZCwgcGFyc2VDb21tYW5kLCBnZXRFc2NhcGVkQ29tbWFuZH0gPSByZXF1aXJlKCcuL2xpYi9jb21tYW5kJyk7XG5cbmNvbnN0IERFRkFVTFRfTUFYX0JVRkZFUiA9IDEwMDAgKiAxMDAwICogMTAwO1xuXG5jb25zdCBnZXRFbnYgPSAoe2VudjogZW52T3B0aW9uLCBleHRlbmRFbnYsIHByZWZlckxvY2FsLCBsb2NhbERpciwgZXhlY1BhdGh9KSA9PiB7XG5cdGNvbnN0IGVudiA9IGV4dGVuZEVudiA/IHsuLi5wcm9jZXNzLmVudiwgLi4uZW52T3B0aW9ufSA6IGVudk9wdGlvbjtcblxuXHRpZiAocHJlZmVyTG9jYWwpIHtcblx0XHRyZXR1cm4gbnBtUnVuUGF0aC5lbnYoe2VudiwgY3dkOiBsb2NhbERpciwgZXhlY1BhdGh9KTtcblx0fVxuXG5cdHJldHVybiBlbnY7XG59O1xuXG5jb25zdCBoYW5kbGVBcmd1bWVudHMgPSAoZmlsZSwgYXJncywgb3B0aW9ucyA9IHt9KSA9PiB7XG5cdGNvbnN0IHBhcnNlZCA9IGNyb3NzU3Bhd24uX3BhcnNlKGZpbGUsIGFyZ3MsIG9wdGlvbnMpO1xuXHRmaWxlID0gcGFyc2VkLmNvbW1hbmQ7XG5cdGFyZ3MgPSBwYXJzZWQuYXJncztcblx0b3B0aW9ucyA9IHBhcnNlZC5vcHRpb25zO1xuXG5cdG9wdGlvbnMgPSB7XG5cdFx0bWF4QnVmZmVyOiBERUZBVUxUX01BWF9CVUZGRVIsXG5cdFx0YnVmZmVyOiB0cnVlLFxuXHRcdHN0cmlwRmluYWxOZXdsaW5lOiB0cnVlLFxuXHRcdGV4dGVuZEVudjogdHJ1ZSxcblx0XHRwcmVmZXJMb2NhbDogZmFsc2UsXG5cdFx0bG9jYWxEaXI6IG9wdGlvbnMuY3dkIHx8IHByb2Nlc3MuY3dkKCksXG5cdFx0ZXhlY1BhdGg6IHByb2Nlc3MuZXhlY1BhdGgsXG5cdFx0ZW5jb2Rpbmc6ICd1dGY4Jyxcblx0XHRyZWplY3Q6IHRydWUsXG5cdFx0Y2xlYW51cDogdHJ1ZSxcblx0XHRhbGw6IGZhbHNlLFxuXHRcdHdpbmRvd3NIaWRlOiB0cnVlLFxuXHRcdC4uLm9wdGlvbnNcblx0fTtcblxuXHRvcHRpb25zLmVudiA9IGdldEVudihvcHRpb25zKTtcblxuXHRvcHRpb25zLnN0ZGlvID0gbm9ybWFsaXplU3RkaW8ob3B0aW9ucyk7XG5cblx0aWYgKHByb2Nlc3MucGxhdGZvcm0gPT09ICd3aW4zMicgJiYgcGF0aC5iYXNlbmFtZShmaWxlLCAnLmV4ZScpID09PSAnY21kJykge1xuXHRcdC8vICMxMTZcblx0XHRhcmdzLnVuc2hpZnQoJy9xJyk7XG5cdH1cblxuXHRyZXR1cm4ge2ZpbGUsIGFyZ3MsIG9wdGlvbnMsIHBhcnNlZH07XG59O1xuXG5jb25zdCBoYW5kbGVPdXRwdXQgPSAob3B0aW9ucywgdmFsdWUsIGVycm9yKSA9PiB7XG5cdGlmICh0eXBlb2YgdmFsdWUgIT09ICdzdHJpbmcnICYmICFCdWZmZXIuaXNCdWZmZXIodmFsdWUpKSB7XG5cdFx0Ly8gV2hlbiBgZXhlY2Euc3luYygpYCBlcnJvcnMsIHdlIG5vcm1hbGl6ZSBpdCB0byAnJyB0byBtaW1pYyBgZXhlY2EoKWBcblx0XHRyZXR1cm4gZXJyb3IgPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6ICcnO1xuXHR9XG5cblx0aWYgKG9wdGlvbnMuc3RyaXBGaW5hbE5ld2xpbmUpIHtcblx0XHRyZXR1cm4gc3RyaXBGaW5hbE5ld2xpbmUodmFsdWUpO1xuXHR9XG5cblx0cmV0dXJuIHZhbHVlO1xufTtcblxuY29uc3QgZXhlY2EgPSAoZmlsZSwgYXJncywgb3B0aW9ucykgPT4ge1xuXHRjb25zdCBwYXJzZWQgPSBoYW5kbGVBcmd1bWVudHMoZmlsZSwgYXJncywgb3B0aW9ucyk7XG5cdGNvbnN0IGNvbW1hbmQgPSBqb2luQ29tbWFuZChmaWxlLCBhcmdzKTtcblx0Y29uc3QgZXNjYXBlZENvbW1hbmQgPSBnZXRFc2NhcGVkQ29tbWFuZChmaWxlLCBhcmdzKTtcblxuXHR2YWxpZGF0ZVRpbWVvdXQocGFyc2VkLm9wdGlvbnMpO1xuXG5cdGxldCBzcGF3bmVkO1xuXHR0cnkge1xuXHRcdHNwYXduZWQgPSBjaGlsZFByb2Nlc3Muc3Bhd24ocGFyc2VkLmZpbGUsIHBhcnNlZC5hcmdzLCBwYXJzZWQub3B0aW9ucyk7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0Ly8gRW5zdXJlIHRoZSByZXR1cm5lZCBlcnJvciBpcyBhbHdheXMgYm90aCBhIHByb21pc2UgYW5kIGEgY2hpbGQgcHJvY2Vzc1xuXHRcdGNvbnN0IGR1bW15U3Bhd25lZCA9IG5ldyBjaGlsZFByb2Nlc3MuQ2hpbGRQcm9jZXNzKCk7XG5cdFx0Y29uc3QgZXJyb3JQcm9taXNlID0gUHJvbWlzZS5yZWplY3QobWFrZUVycm9yKHtcblx0XHRcdGVycm9yLFxuXHRcdFx0c3Rkb3V0OiAnJyxcblx0XHRcdHN0ZGVycjogJycsXG5cdFx0XHRhbGw6ICcnLFxuXHRcdFx0Y29tbWFuZCxcblx0XHRcdGVzY2FwZWRDb21tYW5kLFxuXHRcdFx0cGFyc2VkLFxuXHRcdFx0dGltZWRPdXQ6IGZhbHNlLFxuXHRcdFx0aXNDYW5jZWxlZDogZmFsc2UsXG5cdFx0XHRraWxsZWQ6IGZhbHNlXG5cdFx0fSkpO1xuXHRcdHJldHVybiBtZXJnZVByb21pc2UoZHVtbXlTcGF3bmVkLCBlcnJvclByb21pc2UpO1xuXHR9XG5cblx0Y29uc3Qgc3Bhd25lZFByb21pc2UgPSBnZXRTcGF3bmVkUHJvbWlzZShzcGF3bmVkKTtcblx0Y29uc3QgdGltZWRQcm9taXNlID0gc2V0dXBUaW1lb3V0KHNwYXduZWQsIHBhcnNlZC5vcHRpb25zLCBzcGF3bmVkUHJvbWlzZSk7XG5cdGNvbnN0IHByb2Nlc3NEb25lID0gc2V0RXhpdEhhbmRsZXIoc3Bhd25lZCwgcGFyc2VkLm9wdGlvbnMsIHRpbWVkUHJvbWlzZSk7XG5cblx0Y29uc3QgY29udGV4dCA9IHtpc0NhbmNlbGVkOiBmYWxzZX07XG5cblx0c3Bhd25lZC5raWxsID0gc3Bhd25lZEtpbGwuYmluZChudWxsLCBzcGF3bmVkLmtpbGwuYmluZChzcGF3bmVkKSk7XG5cdHNwYXduZWQuY2FuY2VsID0gc3Bhd25lZENhbmNlbC5iaW5kKG51bGwsIHNwYXduZWQsIGNvbnRleHQpO1xuXG5cdGNvbnN0IGhhbmRsZVByb21pc2UgPSBhc3luYyAoKSA9PiB7XG5cdFx0Y29uc3QgW3tlcnJvciwgZXhpdENvZGUsIHNpZ25hbCwgdGltZWRPdXR9LCBzdGRvdXRSZXN1bHQsIHN0ZGVyclJlc3VsdCwgYWxsUmVzdWx0XSA9IGF3YWl0IGdldFNwYXduZWRSZXN1bHQoc3Bhd25lZCwgcGFyc2VkLm9wdGlvbnMsIHByb2Nlc3NEb25lKTtcblx0XHRjb25zdCBzdGRvdXQgPSBoYW5kbGVPdXRwdXQocGFyc2VkLm9wdGlvbnMsIHN0ZG91dFJlc3VsdCk7XG5cdFx0Y29uc3Qgc3RkZXJyID0gaGFuZGxlT3V0cHV0KHBhcnNlZC5vcHRpb25zLCBzdGRlcnJSZXN1bHQpO1xuXHRcdGNvbnN0IGFsbCA9IGhhbmRsZU91dHB1dChwYXJzZWQub3B0aW9ucywgYWxsUmVzdWx0KTtcblxuXHRcdGlmIChlcnJvciB8fCBleGl0Q29kZSAhPT0gMCB8fCBzaWduYWwgIT09IG51bGwpIHtcblx0XHRcdGNvbnN0IHJldHVybmVkRXJyb3IgPSBtYWtlRXJyb3Ioe1xuXHRcdFx0XHRlcnJvcixcblx0XHRcdFx0ZXhpdENvZGUsXG5cdFx0XHRcdHNpZ25hbCxcblx0XHRcdFx0c3Rkb3V0LFxuXHRcdFx0XHRzdGRlcnIsXG5cdFx0XHRcdGFsbCxcblx0XHRcdFx0Y29tbWFuZCxcblx0XHRcdFx0ZXNjYXBlZENvbW1hbmQsXG5cdFx0XHRcdHBhcnNlZCxcblx0XHRcdFx0dGltZWRPdXQsXG5cdFx0XHRcdGlzQ2FuY2VsZWQ6IGNvbnRleHQuaXNDYW5jZWxlZCxcblx0XHRcdFx0a2lsbGVkOiBzcGF3bmVkLmtpbGxlZFxuXHRcdFx0fSk7XG5cblx0XHRcdGlmICghcGFyc2VkLm9wdGlvbnMucmVqZWN0KSB7XG5cdFx0XHRcdHJldHVybiByZXR1cm5lZEVycm9yO1xuXHRcdFx0fVxuXG5cdFx0XHR0aHJvdyByZXR1cm5lZEVycm9yO1xuXHRcdH1cblxuXHRcdHJldHVybiB7XG5cdFx0XHRjb21tYW5kLFxuXHRcdFx0ZXNjYXBlZENvbW1hbmQsXG5cdFx0XHRleGl0Q29kZTogMCxcblx0XHRcdHN0ZG91dCxcblx0XHRcdHN0ZGVycixcblx0XHRcdGFsbCxcblx0XHRcdGZhaWxlZDogZmFsc2UsXG5cdFx0XHR0aW1lZE91dDogZmFsc2UsXG5cdFx0XHRpc0NhbmNlbGVkOiBmYWxzZSxcblx0XHRcdGtpbGxlZDogZmFsc2Vcblx0XHR9O1xuXHR9O1xuXG5cdGNvbnN0IGhhbmRsZVByb21pc2VPbmNlID0gb25ldGltZShoYW5kbGVQcm9taXNlKTtcblxuXHRoYW5kbGVJbnB1dChzcGF3bmVkLCBwYXJzZWQub3B0aW9ucy5pbnB1dCk7XG5cblx0c3Bhd25lZC5hbGwgPSBtYWtlQWxsU3RyZWFtKHNwYXduZWQsIHBhcnNlZC5vcHRpb25zKTtcblxuXHRyZXR1cm4gbWVyZ2VQcm9taXNlKHNwYXduZWQsIGhhbmRsZVByb21pc2VPbmNlKTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZXhlY2E7XG5cbm1vZHVsZS5leHBvcnRzLnN5bmMgPSAoZmlsZSwgYXJncywgb3B0aW9ucykgPT4ge1xuXHRjb25zdCBwYXJzZWQgPSBoYW5kbGVBcmd1bWVudHMoZmlsZSwgYXJncywgb3B0aW9ucyk7XG5cdGNvbnN0IGNvbW1hbmQgPSBqb2luQ29tbWFuZChmaWxlLCBhcmdzKTtcblx0Y29uc3QgZXNjYXBlZENvbW1hbmQgPSBnZXRFc2NhcGVkQ29tbWFuZChmaWxlLCBhcmdzKTtcblxuXHR2YWxpZGF0ZUlucHV0U3luYyhwYXJzZWQub3B0aW9ucyk7XG5cblx0bGV0IHJlc3VsdDtcblx0dHJ5IHtcblx0XHRyZXN1bHQgPSBjaGlsZFByb2Nlc3Muc3Bhd25TeW5jKHBhcnNlZC5maWxlLCBwYXJzZWQuYXJncywgcGFyc2VkLm9wdGlvbnMpO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdHRocm93IG1ha2VFcnJvcih7XG5cdFx0XHRlcnJvcixcblx0XHRcdHN0ZG91dDogJycsXG5cdFx0XHRzdGRlcnI6ICcnLFxuXHRcdFx0YWxsOiAnJyxcblx0XHRcdGNvbW1hbmQsXG5cdFx0XHRlc2NhcGVkQ29tbWFuZCxcblx0XHRcdHBhcnNlZCxcblx0XHRcdHRpbWVkT3V0OiBmYWxzZSxcblx0XHRcdGlzQ2FuY2VsZWQ6IGZhbHNlLFxuXHRcdFx0a2lsbGVkOiBmYWxzZVxuXHRcdH0pO1xuXHR9XG5cblx0Y29uc3Qgc3Rkb3V0ID0gaGFuZGxlT3V0cHV0KHBhcnNlZC5vcHRpb25zLCByZXN1bHQuc3Rkb3V0LCByZXN1bHQuZXJyb3IpO1xuXHRjb25zdCBzdGRlcnIgPSBoYW5kbGVPdXRwdXQocGFyc2VkLm9wdGlvbnMsIHJlc3VsdC5zdGRlcnIsIHJlc3VsdC5lcnJvcik7XG5cblx0aWYgKHJlc3VsdC5lcnJvciB8fCByZXN1bHQuc3RhdHVzICE9PSAwIHx8IHJlc3VsdC5zaWduYWwgIT09IG51bGwpIHtcblx0XHRjb25zdCBlcnJvciA9IG1ha2VFcnJvcih7XG5cdFx0XHRzdGRvdXQsXG5cdFx0XHRzdGRlcnIsXG5cdFx0XHRlcnJvcjogcmVzdWx0LmVycm9yLFxuXHRcdFx0c2lnbmFsOiByZXN1bHQuc2lnbmFsLFxuXHRcdFx0ZXhpdENvZGU6IHJlc3VsdC5zdGF0dXMsXG5cdFx0XHRjb21tYW5kLFxuXHRcdFx0ZXNjYXBlZENvbW1hbmQsXG5cdFx0XHRwYXJzZWQsXG5cdFx0XHR0aW1lZE91dDogcmVzdWx0LmVycm9yICYmIHJlc3VsdC5lcnJvci5jb2RlID09PSAnRVRJTUVET1VUJyxcblx0XHRcdGlzQ2FuY2VsZWQ6IGZhbHNlLFxuXHRcdFx0a2lsbGVkOiByZXN1bHQuc2lnbmFsICE9PSBudWxsXG5cdFx0fSk7XG5cblx0XHRpZiAoIXBhcnNlZC5vcHRpb25zLnJlamVjdCkge1xuXHRcdFx0cmV0dXJuIGVycm9yO1xuXHRcdH1cblxuXHRcdHRocm93IGVycm9yO1xuXHR9XG5cblx0cmV0dXJuIHtcblx0XHRjb21tYW5kLFxuXHRcdGVzY2FwZWRDb21tYW5kLFxuXHRcdGV4aXRDb2RlOiAwLFxuXHRcdHN0ZG91dCxcblx0XHRzdGRlcnIsXG5cdFx0ZmFpbGVkOiBmYWxzZSxcblx0XHR0aW1lZE91dDogZmFsc2UsXG5cdFx0aXNDYW5jZWxlZDogZmFsc2UsXG5cdFx0a2lsbGVkOiBmYWxzZVxuXHR9O1xufTtcblxubW9kdWxlLmV4cG9ydHMuY29tbWFuZCA9IChjb21tYW5kLCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IFtmaWxlLCAuLi5hcmdzXSA9IHBhcnNlQ29tbWFuZChjb21tYW5kKTtcblx0cmV0dXJuIGV4ZWNhKGZpbGUsIGFyZ3MsIG9wdGlvbnMpO1xufTtcblxubW9kdWxlLmV4cG9ydHMuY29tbWFuZFN5bmMgPSAoY29tbWFuZCwgb3B0aW9ucykgPT4ge1xuXHRjb25zdCBbZmlsZSwgLi4uYXJnc10gPSBwYXJzZUNvbW1hbmQoY29tbWFuZCk7XG5cdHJldHVybiBleGVjYS5zeW5jKGZpbGUsIGFyZ3MsIG9wdGlvbnMpO1xufTtcblxubW9kdWxlLmV4cG9ydHMubm9kZSA9IChzY3JpcHRQYXRoLCBhcmdzLCBvcHRpb25zID0ge30pID0+IHtcblx0aWYgKGFyZ3MgJiYgIUFycmF5LmlzQXJyYXkoYXJncykgJiYgdHlwZW9mIGFyZ3MgPT09ICdvYmplY3QnKSB7XG5cdFx0b3B0aW9ucyA9IGFyZ3M7XG5cdFx0YXJncyA9IFtdO1xuXHR9XG5cblx0Y29uc3Qgc3RkaW8gPSBub3JtYWxpemVTdGRpby5ub2RlKG9wdGlvbnMpO1xuXHRjb25zdCBkZWZhdWx0RXhlY0FyZ3YgPSBwcm9jZXNzLmV4ZWNBcmd2LmZpbHRlcihhcmcgPT4gIWFyZy5zdGFydHNXaXRoKCctLWluc3BlY3QnKSk7XG5cblx0Y29uc3Qge1xuXHRcdG5vZGVQYXRoID0gcHJvY2Vzcy5leGVjUGF0aCxcblx0XHRub2RlT3B0aW9ucyA9IGRlZmF1bHRFeGVjQXJndlxuXHR9ID0gb3B0aW9ucztcblxuXHRyZXR1cm4gZXhlY2EoXG5cdFx0bm9kZVBhdGgsXG5cdFx0W1xuXHRcdFx0Li4ubm9kZU9wdGlvbnMsXG5cdFx0XHRzY3JpcHRQYXRoLFxuXHRcdFx0Li4uKEFycmF5LmlzQXJyYXkoYXJncykgPyBhcmdzIDogW10pXG5cdFx0XSxcblx0XHR7XG5cdFx0XHQuLi5vcHRpb25zLFxuXHRcdFx0c3RkaW46IHVuZGVmaW5lZCxcblx0XHRcdHN0ZG91dDogdW5kZWZpbmVkLFxuXHRcdFx0c3RkZXJyOiB1bmRlZmluZWQsXG5cdFx0XHRzdGRpbyxcblx0XHRcdHNoZWxsOiBmYWxzZVxuXHRcdH1cblx0KTtcbn07XG4iLCAiaW1wb3J0IHBhdGggZnJvbSAnbm9kZTpwYXRoJztcblxuLyoqXG4gKiBQcmVwZW5kcyBwYXRoIGVudHJpZXMgd2hpbGUgcHJlc2VydmluZyBleGlzdGluZyBlbnRyaWVzIGFuZCBvcmRlci5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHByZXBlbmRQYXRoRW50cmllcyhcbiAgcGF0aFZhbHVlOiBzdHJpbmcsXG4gIGRpcmVjdG9yaWVzOiBzdHJpbmdbXVxuKTogc3RyaW5nIHtcbiAgY29uc3QgcGF0aFBhcnRzID0gcGF0aFZhbHVlLnNwbGl0KHBhdGguZGVsaW1pdGVyKS5maWx0ZXIoQm9vbGVhbik7XG4gIGNvbnN0IHByZXBlbmRlZDogc3RyaW5nW10gPSBbXTtcblxuICBmb3IgKGNvbnN0IGRpcmVjdG9yeSBvZiBkaXJlY3Rvcmllcykge1xuICAgIGlmICghcGF0aFBhcnRzLmluY2x1ZGVzKGRpcmVjdG9yeSkgJiYgIXByZXBlbmRlZC5pbmNsdWRlcyhkaXJlY3RvcnkpKSB7XG4gICAgICBwcmVwZW5kZWQucHVzaChkaXJlY3RvcnkpO1xuICAgIH1cbiAgfVxuXG4gIGlmIChwcmVwZW5kZWQubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuIHBhdGhWYWx1ZTtcbiAgfVxuXG4gIHJldHVybiBwYXRoVmFsdWUgPT09ICcnIHx8IHBhdGhWYWx1ZSA9PT0gcGF0aC5kZWxpbWl0ZXJcbiAgICA/IGAke3ByZXBlbmRlZC5qb2luKHBhdGguZGVsaW1pdGVyKX0ke3BhdGhWYWx1ZX1gXG4gICAgOiBbLi4ucHJlcGVuZGVkLCBwYXRoVmFsdWVdLmpvaW4ocGF0aC5kZWxpbWl0ZXIpO1xufVxuXG4vKipcbiAqIFNwbGl0cyBhIFBBVEggdmFsdWUgaW50byBub24tZW1wdHkgZGlyZWN0b3J5IGVudHJpZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzcGxpdFBhdGgocGF0aFZhbHVlOiBzdHJpbmcpOiBzdHJpbmdbXSB7XG4gIHJldHVybiBwYXRoVmFsdWUuc3BsaXQocGF0aC5kZWxpbWl0ZXIpLmZpbHRlcihCb29sZWFuKTtcbn1cblxuLyoqXG4gKiBSZWFkcyBQQVRIIGZyb20gYW4gZW52aXJvbm1lbnQgb2JqZWN0IHdpdGggV2luZG93cyBjYXNpbmcgY29tcGF0aWJpbGl0eS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEVudlBhdGgoZW52OiBOb2RlSlMuUHJvY2Vzc0VudiA9IHByb2Nlc3MuZW52KTogc3RyaW5nIHtcbiAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09ICd3aW4zMicpIHtcbiAgICByZXR1cm4gZW52LlBBVEggPz8gJyc7XG4gIH1cblxuICBjb25zdCBwYXRoS2V5cyA9IE9iamVjdC5rZXlzKGVudikuZmlsdGVyKGtleSA9PiBrZXkudG9Mb3dlckNhc2UoKSA9PT0gJ3BhdGgnKTtcblxuICBmb3IgKGxldCBpbmRleCA9IHBhdGhLZXlzLmxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCB2YWx1ZSA9IGVudltwYXRoS2V5c1tpbmRleF1dO1xuICAgIGlmICh2YWx1ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICByZXR1cm4gdmFsdWU7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuICcnO1xufVxuXG4vKipcbiAqIFdyaXRlcyBQQVRIIHRvIGFuIGVudmlyb25tZW50IG9iamVjdCB3aXRoIG5vcm1hbGl6ZWQgV2luZG93cyBjYXNpbmcuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRFbnZQYXRoKFxuICBlbnY6IE5vZGVKUy5Qcm9jZXNzRW52ID0gcHJvY2Vzcy5lbnYsXG4gIHBhdGhWYWx1ZTogc3RyaW5nXG4pOiBOb2RlSlMuUHJvY2Vzc0VudiB7XG4gIGlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSAnd2luMzInKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmVudixcbiAgICAgIFBBVEg6IHBhdGhWYWx1ZSxcbiAgICB9O1xuICB9XG5cbiAgY29uc3Qgbm9ybWFsaXplZEVudiA9IHsgLi4uZW52IH07XG5cbiAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMobm9ybWFsaXplZEVudikpIHtcbiAgICBpZiAoa2V5ICE9PSAnUEFUSCcgJiYga2V5LnRvTG93ZXJDYXNlKCkgPT09ICdwYXRoJykge1xuICAgICAgZGVsZXRlIG5vcm1hbGl6ZWRFbnZba2V5XTtcbiAgICB9XG4gIH1cblxuICBub3JtYWxpemVkRW52LlBBVEggPSBwYXRoVmFsdWU7XG4gIHJldHVybiBub3JtYWxpemVkRW52O1xufVxuIiwgIi8qKlxuICogQ29udmVydHMgYW55IHRocm93biB2YWx1ZSBpbnRvIGEgbWVzc2FnZSBzdWl0YWJsZSBmb3IgZGlhZ25vc3RpY3MuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRFcnJvck1lc3NhZ2UoZXJyb3I6IHVua25vd24pOiBzdHJpbmcge1xuICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBFcnJvcikge1xuICAgIHJldHVybiBlcnJvci5tZXNzYWdlO1xuICB9XG5cbiAgcmV0dXJuIFN0cmluZyhlcnJvcik7XG59XG5cbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIGEgZmlsZXN5c3RlbSBlcnJvciBtZWFucyB0aGUgcmVxdWVzdGVkIHBhdGggaXMgYWJzZW50LlxuICovXG5leHBvcnQgZnVuY3Rpb24gaXNNaXNzaW5nUGF0aEVycm9yKGVycm9yOiB1bmtub3duKTogYm9vbGVhbiB7XG4gIHJldHVybiAoXG4gICAgdHlwZW9mIGVycm9yID09PSAnb2JqZWN0JyAmJlxuICAgIGVycm9yICE9PSBudWxsICYmXG4gICAgJ2NvZGUnIGluIGVycm9yICYmXG4gICAgKGVycm9yLmNvZGUgPT09ICdFTk9FTlQnIHx8IGVycm9yLmNvZGUgPT09ICdFTk9URElSJylcbiAgKTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IFN0YXRzIH0gZnJvbSAnbm9kZTpmcyc7XG5pbXBvcnQgeyByZWFscGF0aCwgc3RhdCB9IGZyb20gJ25vZGU6ZnMvcHJvbWlzZXMnO1xuaW1wb3J0IHBhdGggZnJvbSAnbm9kZTpwYXRoJztcbmltcG9ydCB7IGdldEVycm9yTWVzc2FnZSwgaXNNaXNzaW5nUGF0aEVycm9yIH0gZnJvbSAnLi9lcnJ1dGlscyc7XG5cbi8qKlxuICogUmVzdWx0IG9mIHJlYWRpbmcgZmlsZXN5c3RlbSBtZXRhZGF0YSBmb3IgYSBwYXRoIHRoYXQgbWF5IG5vdCBleGlzdC5cbiAqL1xudHlwZSBNYXliZVN0YXRzUmVzdWx0ID1cbiAgfCB7IHN0YXRzOiBTdGF0cyB9XG4gIHwgeyBtaXNzaW5nOiB0cnVlIH1cbiAgfCB7IHJlYXNvbjogc3RyaW5nIH07XG5cbi8qKlxuICogUmVzb2x2ZXMgYSBwYXRoIHRocm91Z2ggc3ltbGlua3MsIGZhbGxpbmcgYmFjayB0byB0aGUgb3JpZ2luYWwgcGF0aCBvbiBtaXNzLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0Q2Fub25pY2FsUGF0aChmaWxlUGF0aDogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gYXdhaXQgcmVhbHBhdGgoZmlsZVBhdGgpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmlsZVBhdGg7XG4gIH1cbn1cblxuLyoqXG4gKiBSZXR1cm5zIHRoZSBpbmNsdXNpdmUgZGlyZWN0b3J5IGNoYWluIGZyb20gYHBhcmVudGAgdG8gYGNoaWxkYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldERpcmVjdG9yaWVzQmV0d2VlbihwYXJlbnQ6IHN0cmluZywgY2hpbGQ6IHN0cmluZyk6IHN0cmluZ1tdIHtcbiAgY29uc3QgZGlyZWN0b3JpZXMgPSBbXTtcbiAgbGV0IGN1cnJlbnQgPSBwYXRoLnJlc29sdmUoY2hpbGQpO1xuICBjb25zdCByZXNvbHZlZFBhcmVudCA9IHBhdGgucmVzb2x2ZShwYXJlbnQpO1xuXG4gIHdoaWxlICh0cnVlKSB7XG4gICAgZGlyZWN0b3JpZXMucHVzaChjdXJyZW50KTtcblxuICAgIGlmIChjdXJyZW50ID09PSByZXNvbHZlZFBhcmVudCkge1xuICAgICAgcmV0dXJuIGRpcmVjdG9yaWVzLnJldmVyc2UoKTtcbiAgICB9XG5cbiAgICBjb25zdCBuZXh0ID0gcGF0aC5kaXJuYW1lKGN1cnJlbnQpO1xuICAgIGlmIChuZXh0ID09PSBjdXJyZW50KSB7XG4gICAgICByZXR1cm4gW107XG4gICAgfVxuXG4gICAgY3VycmVudCA9IG5leHQ7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBzdGF0IG1ldGFkYXRhIHdoaWxlIGRpc3Rpbmd1aXNoaW5nIGFic2VudCBwYXRocyBmcm9tIGluc3BlY3Rpb24gZXJyb3JzLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc3RhdElmRXhpc3RzKFxuICBmaWxlUGF0aDogc3RyaW5nXG4pOiBQcm9taXNlPE1heWJlU3RhdHNSZXN1bHQ+IHtcbiAgdHJ5IHtcbiAgICByZXR1cm4geyBzdGF0czogYXdhaXQgc3RhdChmaWxlUGF0aCkgfTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBpZiAoaXNNaXNzaW5nUGF0aEVycm9yKGVycm9yKSkge1xuICAgICAgcmV0dXJuIHsgbWlzc2luZzogdHJ1ZSB9O1xuICAgIH1cblxuICAgIHJldHVybiB7IHJlYXNvbjogYGNvdWxkIG5vdCBpbnNwZWN0OiAke2dldEVycm9yTWVzc2FnZShlcnJvcil9YCB9O1xuICB9XG59XG5cbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIGEgcmVzb2x2ZWQgZXhlY3V0YWJsZSBzaG91bGQgYmUgaW52b2tlZCB0aHJvdWdoIE5vZGUuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc05vZGVTY3JpcHQoZmlsZVBhdGg6IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gWycuanMnLCAnLmNqcycsICcubWpzJ10uaW5jbHVkZXMocGF0aC5leHRuYW1lKGZpbGVQYXRoKSk7XG59XG5cbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIGBjaGlsZGAgaXMgZXF1YWwgdG8gb3IgbmVzdGVkIGJlbG93IGBwYXJlbnRgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gaXNTdWJwYXRoKHBhcmVudDogc3RyaW5nLCBjaGlsZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IHJlbGF0aXZlUGF0aCA9IHBhdGgucmVsYXRpdmUocGFyZW50LCBjaGlsZCk7XG5cbiAgcmV0dXJuIChcbiAgICByZWxhdGl2ZVBhdGggPT09ICcnIHx8XG4gICAgKHJlbGF0aXZlUGF0aCAhPT0gJycgJiZcbiAgICAgICFyZWxhdGl2ZVBhdGguc3RhcnRzV2l0aCgnLi4nKSAmJlxuICAgICAgIXBhdGguaXNBYnNvbHV0ZShyZWxhdGl2ZVBhdGgpKVxuICApO1xufVxuXG4vKipcbiAqIFN0cmlwcyBXaW5kb3dzIGV4ZWN1dGFibGUgZXh0ZW5zaW9ucyBiZWZvcmUgbWF0Y2hpbmcgcGFja2FnZSBiaW4gbmFtZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRDb21tYW5kQmFzZShjb21tYW5kOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCBleHRlbnNpb24gPSBwYXRoLmV4dG5hbWUoY29tbWFuZCkudG9Mb3dlckNhc2UoKTtcblxuICBpZiAocHJvY2Vzcy5wbGF0Zm9ybSA9PT0gJ3dpbjMyJyAmJiBbJy5jbWQnLCAnLmV4ZSddLmluY2x1ZGVzKGV4dGVuc2lvbikpIHtcbiAgICByZXR1cm4gcGF0aC5iYXNlbmFtZShjb21tYW5kLCBleHRlbnNpb24pO1xuICB9XG5cbiAgcmV0dXJuIHBhdGguYmFzZW5hbWUoY29tbWFuZCk7XG59XG4iLCAiaW1wb3J0IHsgc3RhdCB9IGZyb20gJ25vZGU6ZnMvcHJvbWlzZXMnO1xuaW1wb3J0IHBhdGggZnJvbSAnbm9kZTpwYXRoJztcbmltcG9ydCB7IGdldEVycm9yTWVzc2FnZSB9IGZyb20gJy4vZXJydXRpbHMnO1xuaW1wb3J0IHsgZ2V0RGlyZWN0b3JpZXNCZXR3ZWVuLCBzdGF0SWZFeGlzdHMgfSBmcm9tICcuL2ZzdXRpbHMnO1xuXG4vKipcbiAqIEV4cGxhaW5zIHdoeSBhIGBub2RlX21vZHVsZXNgIGRpcmVjdG9yeSBzaG91bGQgYmUgc2tpcHBlZCwgb3IgYG51bGxgIGlmIHNhZmUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRTa2lwcGVkTm9kZU1vZHVsZXNSZWFzb24oXG4gIG5vZGVNb2R1bGVzRGlyZWN0b3J5OiBzdHJpbmcsXG4gIHBhcmVudERpcmVjdG9yaWVzPzogc3RyaW5nW11cbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBjb25zdCBwYXJlbnREaXJlY3RvcnkgPSBwYXRoLmRpcm5hbWUobm9kZU1vZHVsZXNEaXJlY3RvcnkpO1xuICBwYXJlbnREaXJlY3RvcmllcyA/Pz0gW3BhcmVudERpcmVjdG9yeV07XG5cbiAgZm9yIChjb25zdCBkaXJlY3Rvcnkgb2YgcGFyZW50RGlyZWN0b3JpZXMpIHtcbiAgICBsZXQgdW5zYWZlUGFyZW50UmVhc29uOiBzdHJpbmcgfCBudWxsO1xuXG4gICAgdHJ5IHtcbiAgICAgIHVuc2FmZVBhcmVudFJlYXNvbiA9IGF3YWl0IGdldFVuc2FmZURpcmVjdG9yeVJlYXNvbihkaXJlY3RvcnkpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB1bnNhZmVQYXJlbnRSZWFzb24gPSBgY291bGQgbm90IGluc3BlY3Q6ICR7Z2V0RXJyb3JNZXNzYWdlKGVycm9yKX1gO1xuICAgIH1cblxuICAgIGlmICh1bnNhZmVQYXJlbnRSZWFzb24pIHtcbiAgICAgIHJldHVybiBgJHtkaXJlY3Rvcnl9IGlzICR7dW5zYWZlUGFyZW50UmVhc29ufWA7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgcmVzdWx0ID0gYXdhaXQgc3RhdElmRXhpc3RzKG5vZGVNb2R1bGVzRGlyZWN0b3J5KTtcblxuICBpZiAoJ21pc3NpbmcnIGluIHJlc3VsdCkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgaWYgKCdyZWFzb24nIGluIHJlc3VsdCkge1xuICAgIHJldHVybiByZXN1bHQucmVhc29uO1xuICB9XG5cbiAgaWYgKCFyZXN1bHQuc3RhdHMuaXNEaXJlY3RvcnkoKSkge1xuICAgIHJldHVybiAnbm90IGEgZGlyZWN0b3J5JztcbiAgfVxuXG4gIGNvbnN0IHVuc2FmZU5vZGVNb2R1bGVzUmVhc29uID0gZ2V0VW5zYWZlU3RhdHNSZWFzb24ocmVzdWx0LnN0YXRzKTtcblxuICBpZiAodW5zYWZlTm9kZU1vZHVsZXNSZWFzb24pIHtcbiAgICByZXR1cm4gdW5zYWZlTm9kZU1vZHVsZXNSZWFzb247XG4gIH1cblxuICByZXR1cm4gYXdhaXQgZ2V0U2tpcHBlZExvY2FsQmluRGlyZWN0b3J5UmVhc29uKFxuICAgIHBhdGguam9pbihub2RlTW9kdWxlc0RpcmVjdG9yeSwgJy5iaW4nKVxuICApO1xufVxuXG4vKipcbiAqIEV4cGxhaW5zIHdoeSBhIGAuYmluYCBkaXJlY3Rvcnkgc2hvdWxkIGJlIHNraXBwZWQsIG9yIGBudWxsYCBpZiBzYWZlLlxuICovXG5hc3luYyBmdW5jdGlvbiBnZXRTa2lwcGVkTG9jYWxCaW5EaXJlY3RvcnlSZWFzb24oXG4gIGxvY2FsQmluRGlyZWN0b3J5OiBzdHJpbmdcbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBjb25zdCByZXN1bHQgPSBhd2FpdCBzdGF0SWZFeGlzdHMobG9jYWxCaW5EaXJlY3RvcnkpO1xuXG4gIGlmICgnbWlzc2luZycgaW4gcmVzdWx0KSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBpZiAoJ3JlYXNvbicgaW4gcmVzdWx0KSB7XG4gICAgcmV0dXJuIGAke2xvY2FsQmluRGlyZWN0b3J5fSAke3Jlc3VsdC5yZWFzb259YDtcbiAgfVxuXG4gIGlmICghcmVzdWx0LnN0YXRzLmlzRGlyZWN0b3J5KCkpIHtcbiAgICByZXR1cm4gYCR7bG9jYWxCaW5EaXJlY3Rvcnl9IGlzIG5vdCBhIGRpcmVjdG9yeWA7XG4gIH1cblxuICBjb25zdCB1bnNhZmVMb2NhbEJpblJlYXNvbiA9IGdldFVuc2FmZVN0YXRzUmVhc29uKHJlc3VsdC5zdGF0cyk7XG5cbiAgcmV0dXJuIHVuc2FmZUxvY2FsQmluUmVhc29uXG4gICAgPyBgJHtsb2NhbEJpbkRpcmVjdG9yeX0gaXMgJHt1bnNhZmVMb2NhbEJpblJlYXNvbn1gXG4gICAgOiBudWxsO1xufVxuXG4vKipcbiAqIFZhbGlkYXRlcyBwYWNrYWdlIGFuZCBmaWxlIHBhdGhzIGZvciBhIGRlY2xhcmVkIHBhY2thZ2UgYmluIHRhcmdldC5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFVuc2FmZVBhY2thZ2VCaW5SZWFzb24oXG4gIG5vZGVNb2R1bGVzRGlyZWN0b3J5OiBzdHJpbmcsXG4gIHBhY2thZ2VEaXJlY3Rvcnk6IHN0cmluZyxcbiAgYmluUGF0aDogc3RyaW5nXG4pOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgY29uc3QgdW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbiA9IGF3YWl0IGdldFVuc2FmZVBhY2thZ2VEaXJlY3RvcnlSZWFzb24oXG4gICAgbm9kZU1vZHVsZXNEaXJlY3RvcnksXG4gICAgcGFja2FnZURpcmVjdG9yeVxuICApO1xuXG4gIGlmICh1bnNhZmVQYWNrYWdlRGlyZWN0b3J5UmVhc29uKSB7XG4gICAgcmV0dXJuIHVuc2FmZVBhY2thZ2VEaXJlY3RvcnlSZWFzb247XG4gIH1cblxuICByZXR1cm4gYXdhaXQgZ2V0VW5zYWZlUGFja2FnZUZpbGVSZWFzb24ocGFja2FnZURpcmVjdG9yeSwgYmluUGF0aCk7XG59XG5cbi8qKlxuICogVmFsaWRhdGVzIHRoYXQgZWFjaCBwYWNrYWdlIGRpcmVjdG9yeSBzZWdtZW50IGlzIHNhZmUgYW5kIHVuZGVyIG5vZGVfbW9kdWxlcy5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFVuc2FmZVBhY2thZ2VEaXJlY3RvcnlSZWFzb24oXG4gIG5vZGVNb2R1bGVzRGlyZWN0b3J5OiBzdHJpbmcsXG4gIHBhY2thZ2VEaXJlY3Rvcnk6IHN0cmluZ1xuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IGRpcmVjdG9yaWVzVG9DaGVjayA9IGdldERpcmVjdG9yaWVzQmV0d2VlbihcbiAgICBub2RlTW9kdWxlc0RpcmVjdG9yeSxcbiAgICBwYWNrYWdlRGlyZWN0b3J5XG4gICk7XG5cbiAgaWYgKGRpcmVjdG9yaWVzVG9DaGVjay5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4gYCR7cGFja2FnZURpcmVjdG9yeX0gcmVzb2x2ZXMgb3V0c2lkZSBsb2NhbCBub2RlX21vZHVsZXNgO1xuICB9XG5cbiAgZm9yIChjb25zdCBkaXJlY3Rvcnkgb2YgZGlyZWN0b3JpZXNUb0NoZWNrKSB7XG4gICAgY29uc3QgcmVhc29uID0gYXdhaXQgZ2V0VW5zYWZlRGlyZWN0b3J5UmVhc29uKGRpcmVjdG9yeSk7XG5cbiAgICBpZiAocmVhc29uKSB7XG4gICAgICByZXR1cm4gYCR7ZGlyZWN0b3J5fSBpcyAke3JlYXNvbn1gO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG4vKipcbiAqIFZhbGlkYXRlcyB0aGF0IHBhY2thZ2UgZmlsZSBhbmNlc3RvcnMgYW5kIHRoZSBmaWxlIGl0c2VsZiBhcmUgc2FmZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFVuc2FmZVBhY2thZ2VGaWxlUmVhc29uKFxuICBwYWNrYWdlRGlyZWN0b3J5OiBzdHJpbmcsXG4gIGZpbGVQYXRoOiBzdHJpbmdcbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBjb25zdCBkaXJlY3Rvcmllc1RvQ2hlY2sgPSBnZXREaXJlY3Rvcmllc0JldHdlZW4oXG4gICAgcGFja2FnZURpcmVjdG9yeSxcbiAgICBwYXRoLmRpcm5hbWUoZmlsZVBhdGgpXG4gICk7XG5cbiAgaWYgKGRpcmVjdG9yaWVzVG9DaGVjay5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4gYCR7ZmlsZVBhdGh9IHJlc29sdmVzIG91dHNpZGUgcGFja2FnZWA7XG4gIH1cblxuICBmb3IgKGNvbnN0IGRpcmVjdG9yeSBvZiBkaXJlY3Rvcmllc1RvQ2hlY2spIHtcbiAgICBjb25zdCByZWFzb24gPSBhd2FpdCBnZXRVbnNhZmVEaXJlY3RvcnlSZWFzb24oZGlyZWN0b3J5KTtcblxuICAgIGlmIChyZWFzb24pIHtcbiAgICAgIHJldHVybiBgJHtkaXJlY3Rvcnl9IGlzICR7cmVhc29ufWA7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgcmVhc29uID0gYXdhaXQgZ2V0VW5zYWZlRmlsZVJlYXNvbihmaWxlUGF0aCk7XG5cbiAgcmV0dXJuIHJlYXNvbiA/IGAke2ZpbGVQYXRofSBpcyAke3JlYXNvbn1gIDogbnVsbDtcbn1cblxuLyoqXG4gKiBSZXBvcnRzIHVuc2FmZSBvd25lcnNoaXAgb3Igd3JpdGUgcGVybWlzc2lvbnMgZm9yIGEgZGlyZWN0b3J5IHBhdGguXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRVbnNhZmVEaXJlY3RvcnlSZWFzb24oXG4gIGRpcmVjdG9yeTogc3RyaW5nXG4pOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgY29uc3Qgc3RhdHMgPSBhd2FpdCBzdGF0KGRpcmVjdG9yeSk7XG5cbiAgaWYgKCFzdGF0cy5pc0RpcmVjdG9yeSgpKSB7XG4gICAgcmV0dXJuICdub3QgYSBkaXJlY3RvcnknO1xuICB9XG5cbiAgcmV0dXJuIGdldFVuc2FmZVN0YXRzUmVhc29uKHN0YXRzKTtcbn1cblxuLyoqXG4gKiBSZXBvcnRzIHVuc2FmZSBvd25lcnNoaXAgb3Igd3JpdGUgcGVybWlzc2lvbnMgZm9yIGEgZmlsZSBwYXRoLlxuICovXG5hc3luYyBmdW5jdGlvbiBnZXRVbnNhZmVGaWxlUmVhc29uKGZpbGVQYXRoOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgY29uc3Qgc3RhdHMgPSBhd2FpdCBzdGF0KGZpbGVQYXRoKTtcblxuICBpZiAoIXN0YXRzLmlzRmlsZSgpKSB7XG4gICAgcmV0dXJuICdub3QgYSBmaWxlJztcbiAgfVxuXG4gIHJldHVybiBnZXRVbnNhZmVTdGF0c1JlYXNvbihzdGF0cyk7XG59XG5cbi8qKlxuICogUmVwb3J0cyB1bnNhZmUgb3duZXJzaGlwIG9yIHdyaXRlIHBlcm1pc3Npb25zIGZyb20gZmlsZXN5c3RlbSBtZXRhZGF0YS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFVuc2FmZVN0YXRzUmVhc29uKHN0YXRzOiB7XG4gIG1vZGU6IG51bWJlcjtcbiAgdWlkOiBudW1iZXI7XG59KTogc3RyaW5nIHwgbnVsbCB7XG4gIGNvbnN0IGdldHVpZCA9IHByb2Nlc3MuZ2V0ZXVpZCA/PyBwcm9jZXNzLmdldHVpZDtcblxuICBpZiAodHlwZW9mIGdldHVpZCAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgY29uc3QgdWlkID0gZ2V0dWlkKCk7XG5cbiAgaWYgKChzdGF0cy5tb2RlICYgMG8wMjIpICE9PSAwKSB7XG4gICAgaWYgKChzdGF0cy5tb2RlICYgMG8wMDIpICE9PSAwKSB7XG4gICAgICByZXR1cm4gJ3dvcmxkLXdyaXRhYmxlJztcbiAgICB9XG5cbiAgICByZXR1cm4gJ2dyb3VwLXdyaXRhYmxlJztcbiAgfVxuXG4gIGlmIChzdGF0cy51aWQgIT09IHVpZCkge1xuICAgIHJldHVybiBgb3duZWQgYnkgdWlkICR7c3RhdHMudWlkfSwgY3VycmVudCB1aWQgaXMgJHt1aWR9YDtcbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuIiwgImltcG9ydCB7IGFjY2VzcywgY29uc3RhbnRzLCByZWFkRmlsZSwgcmVhbHBhdGgsIHN0YXQgfSBmcm9tICdub2RlOmZzL3Byb21pc2VzJztcbmltcG9ydCBwYXRoIGZyb20gJ25vZGU6cGF0aCc7XG5pbXBvcnQgdHlwZSB7XG4gIExvY2FsQmluU2VhcmNoRGlhZ25vc3RpY3MsXG4gIFJlc29sdXRpb25EaWFnbm9zdGljcyxcbiAgU2tpcHBlZE5vZGVNb2R1bGVzLFxufSBmcm9tICcuL2RpYWdub3N0aWNzJztcbmltcG9ydCB7IGdldEVudlBhdGgsIHByZXBlbmRQYXRoRW50cmllcywgc3BsaXRQYXRoIH0gZnJvbSAnLi9lbnZwYXRoJztcbmltcG9ydCB7IGdldEVycm9yTWVzc2FnZSwgaXNNaXNzaW5nUGF0aEVycm9yIH0gZnJvbSAnLi9lcnJ1dGlscyc7XG5pbXBvcnQge1xuICBnZXRDYW5vbmljYWxQYXRoLFxuICBnZXRDb21tYW5kQmFzZSxcbiAgZ2V0RGlyZWN0b3JpZXNCZXR3ZWVuLFxuICBpc05vZGVTY3JpcHQsXG4gIGlzU3VicGF0aCxcbn0gZnJvbSAnLi9mc3V0aWxzJztcbmltcG9ydCB7XG4gIGdldFNraXBwZWROb2RlTW9kdWxlc1JlYXNvbixcbiAgZ2V0VW5zYWZlUGFja2FnZUJpblJlYXNvbixcbiAgZ2V0VW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbixcbiAgZ2V0VW5zYWZlUGFja2FnZUZpbGVSZWFzb24sXG59IGZyb20gJy4vc2FmZXR5JztcbmltcG9ydCB0eXBlIHsgRmluZFZlcmNlbENsaU9wdGlvbnMsIFZlcmNlbENsaUludm9jYXRpb24gfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiBSZXNvbHZlZCBleGVjdXRhYmxlIHBhdGggYW5kIHNvdXJjZSBiZWZvcmUgY29udmVyc2lvbiB0byBpbnZvY2F0aW9uIGFyZ3MuXG4gKi9cbmludGVyZmFjZSBSZXNvbHZlZENvbW1hbmQge1xuICByZWFsUGF0aDogc3RyaW5nO1xuICBzb3VyY2U6IFZlcmNlbENsaUludm9jYXRpb25bJ3NvdXJjZSddO1xufVxuXG4vKipcbiAqIEludGVybmFsIHJlc3VsdCBvZiBDTEkgcmVzb2x1dGlvbiwgaW5jbHVkaW5nIHN1Y2Nlc3NmdWwgYW5kIG1pc3NpbmcgbG9va3Vwcy5cbiAqL1xudHlwZSBWZXJjZWxDbGlSZXNvbHV0aW9uID0gUmVzb2x2ZWRWZXJjZWxDbGlJbnZvY2F0aW9uIHwgTWlzc2luZ1ZlcmNlbENsaTtcblxuLyoqXG4gKiBTdWNjZXNzZnVsIENMSSBsb29rdXAgcmVzdWx0IHdpdGggZGlhZ25vc3RpY3MgcHJlc2VydmVkIGZvciBjYWxsZXJzIHVwc3RyZWFtLlxuICovXG5pbnRlcmZhY2UgUmVzb2x2ZWRWZXJjZWxDbGlJbnZvY2F0aW9uIGV4dGVuZHMgVmVyY2VsQ2xpSW52b2NhdGlvbiB7XG4gIGZvdW5kOiB0cnVlO1xuICBkaWFnbm9zdGljczogUmVzb2x1dGlvbkRpYWdub3N0aWNzO1xufVxuXG4vKipcbiAqIE1pc3NpbmcgQ0xJIGxvb2t1cCByZXN1bHQgd2l0aCBkaWFnbm9zdGljcyBleHBsYWluaW5nIHNraXBwZWQgY2FuZGlkYXRlcy5cbiAqL1xuaW50ZXJmYWNlIE1pc3NpbmdWZXJjZWxDbGkge1xuICBmb3VuZDogZmFsc2U7XG4gIGRpYWdub3N0aWNzOiBSZXNvbHV0aW9uRGlhZ25vc3RpY3M7XG59XG5cbi8qKlxuICogVHJ1c3RlZCBsb2NhbCBiaW4gZGlyZWN0b3JpZXMgYW5kIHRoZSBkaWFnbm9zdGljcyBjb2xsZWN0ZWQgd2hpbGUgZmluZGluZyB0aGVtLlxuICovXG5pbnRlcmZhY2UgTG9jYWxCaW5TZWFyY2gge1xuICBkaXJlY3Rvcmllczogc3RyaW5nW107XG4gIGRpYWdub3N0aWNzOiBMb2NhbEJpblNlYXJjaERpYWdub3N0aWNzO1xufVxuXG4vKipcbiAqIEFuY2VzdG9yIGRpcmVjdG9yeSB3YWxrIHJlc3VsdCBhbmQgdGhlIGJvdW5kYXJ5IHRoYXQgc3RvcHBlZCB0cmF2ZXJzYWwuXG4gKi9cbmludGVyZmFjZSBBbmNlc3RvckRpcmVjdG9yeVNlYXJjaCB7XG4gIGRpcmVjdG9yaWVzOiBzdHJpbmdbXTtcbiAgc3RvcHBlZEF0OiBzdHJpbmc7XG4gIHN0b3BSZWFzb246IExvY2FsQmluU2VhcmNoRGlhZ25vc3RpY3NbJ3N0b3BSZWFzb24nXTtcbiAgbWFya2VyUGF0aD86IHN0cmluZztcbn1cblxuLyoqXG4gKiBQcm9qZWN0IHJvb3QgbWFya2VyIHVzZWQgdG8gc3RvcCBsb2NhbCBiaW4gdHJhdmVyc2FsLlxuICovXG5pbnRlcmZhY2UgUHJvamVjdFJvb3RNYXJrZXIge1xuICBwYXRoOiBzdHJpbmc7XG59XG5cbi8qKlxuICogUmVzdWx0IG9mIHZhbGlkYXRpbmcgdGhlIGB2ZXJjZWxgIHBhY2thZ2UgYmluIGRlY2xhcmF0aW9uLlxuICovXG50eXBlIExvY2FsVmVyY2VsUGFja2FnZUJpblJlc3VsdCA9IHsgYmluUGF0aDogc3RyaW5nIH0gfCB7IHJlYXNvbjogc3RyaW5nIH07XG5cbi8qKlxuICogVmVyaWZpZWQgbG9jYWwgcGFja2FnZSBtZXRhZGF0YSBuZWVkZWQgdG8gcmVzb2x2ZSB0aGUgZGVjbGFyZWQgYmluLlxuICovXG5pbnRlcmZhY2UgTG9jYWxWZXJjZWxQYWNrYWdlIHtcbiAgcmVhbE5vZGVNb2R1bGVzRGlyZWN0b3J5OiBzdHJpbmc7XG4gIHJlYWxQYWNrYWdlRGlyZWN0b3J5OiBzdHJpbmc7XG4gIHBhY2thZ2VKc29uOiB7IG5hbWU/OiB1bmtub3duOyBiaW4/OiB1bmtub3duIH07XG59XG5cbi8qKlxuICogQ2xhc3NpZmljYXRpb24gZm9yIGEgY29uY3JldGUgUEFUSCBoaXQgdGhhdCBtYXkgYmUgYSBsb2NhbCBiaW4gY2FuZGlkYXRlLlxuICovXG50eXBlIFBhdGhMb2NhbEJpbkNhbmRpZGF0ZSA9IHsgZGlyZWN0b3J5OiBzdHJpbmcgfSB8IHsgcmVhc29uOiBzdHJpbmcgfSB8IG51bGw7XG5cbi8qKlxuICogQSBQQVRIIGVudHJ5IHRoYXQgaXMgbm90IHNlYXJjaGVkIGJlY2F1c2UgdGhlIGNoZWNrb3V0IGNvdWxkIHN1cHBseSBpdC5cbiAqL1xuaW50ZXJmYWNlIFNraXBwZWRQYXRoRW50cnkge1xuICBkaXJlY3Rvcnk6IHN0cmluZztcbiAgcmVhc29uOiBzdHJpbmc7XG59XG5cbi8vIENhY2hlIG1pc3NlcyB0b28gc28gcmVwZWF0ZWQgY2FsbHMgZG8gbm90IGtlZXAgcmVzY2FubmluZyBQQVRIIGluIGxvbmctbGl2ZWRcbi8vIHByb2Nlc3Nlcy4gQ2FsbGVycyBjYW4gY2xlYXIgdGhlIGNhY2hlIHRvIGZvcmNlIHJlLXJlc29sdXRpb24gYWZ0ZXIgaW5zdGFsbHMuXG5jb25zdCBjbGlJbnZvY2F0aW9uQ2FjaGUgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxWZXJjZWxDbGlSZXNvbHV0aW9uPj4oKTtcblxuLyoqXG4gKiBSZXNvbHZlcyB0aGUgVmVyY2VsIENMSSBmcm9tIHRoZSBuZWFyZXN0IGBub2RlX21vZHVsZXMvLmJpbmAgZGlyZWN0b3JpZXNcbiAqIGZpcnN0LCB0aGVuIGZhbGxzIGJhY2sgdG8gdGhlIHByb3ZpZGVkIGBQQVRIYC5cbiAqXG4gKiBSZXR1cm5zIGBudWxsYCB3aGVuIG5vIHVzYWJsZSBDTEkgZXhlY3V0YWJsZSBjYW4gYmUgZm91bmQuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBmaW5kVmVyY2VsQ2xpKFxuICBvcHRpb25zOiBGaW5kVmVyY2VsQ2xpT3B0aW9ucyA9IHt9XG4pOiBQcm9taXNlPFZlcmNlbENsaUludm9jYXRpb24gfCBudWxsPiB7XG4gIGNvbnN0IGN3ZCA9IHBhdGgucmVzb2x2ZShvcHRpb25zLmN3ZCA/PyBwcm9jZXNzLmN3ZCgpKTtcbiAgY29uc3QgcGF0aFZhbHVlID0gb3B0aW9ucy5wYXRoID8/IGdldEVudlBhdGgocHJvY2Vzcy5lbnYpO1xuICBjb25zdCBsb2NhbEJpbiA9IG9wdGlvbnMubG9jYWxCaW4gIT09IGZhbHNlO1xuICBjb25zdCByZXNvbHV0aW9uID0gYXdhaXQgcmVzb2x2ZUNhY2hlZENsaUludm9jYXRpb24oY3dkLCBwYXRoVmFsdWUsIGxvY2FsQmluKTtcblxuICByZXR1cm4gcmVzb2x1dGlvbi5mb3VuZCA/IHRvVmVyY2VsQ2xpSW52b2NhdGlvbihyZXNvbHV0aW9uKSA6IG51bGw7XG59XG5cbi8qKlxuICogUmVzb2x2ZXMgYW5kIGNhY2hlcyB0aGUgZnVsbCBDTEkgcmVzb2x1dGlvbiwgaW5jbHVkaW5nIG1pc3MgZGlhZ25vc3RpY3MuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlQ2FjaGVkQ2xpSW52b2NhdGlvbihcbiAgY3dkOiBzdHJpbmcsXG4gIHBhdGhWYWx1ZTogc3RyaW5nLFxuICBsb2NhbEJpbiA9IHRydWVcbik6IFByb21pc2U8XG4gIHwgUmVzb2x2ZWRWZXJjZWxDbGlJbnZvY2F0aW9uXG4gIHwge1xuICAgICAgZm91bmQ6IGZhbHNlO1xuICAgICAgZGlhZ25vc3RpY3M6IFJlc29sdXRpb25EaWFnbm9zdGljcztcbiAgICB9XG4+IHtcbiAgY29uc3QgY2FjaGVLZXkgPSBnZXRDbGlJbnZvY2F0aW9uQ2FjaGVLZXkoY3dkLCBwYXRoVmFsdWUsIGxvY2FsQmluKTtcblxuICBpZiAoY2xpSW52b2NhdGlvbkNhY2hlLmhhcyhjYWNoZUtleSkpIHtcbiAgICByZXR1cm4gY2xpSW52b2NhdGlvbkNhY2hlLmdldChjYWNoZUtleSkhO1xuICB9XG5cbiAgY29uc3QgcmVzb2x1dGlvbiA9IHJlc29sdmVDbGlJbnZvY2F0aW9uKGN3ZCwgcGF0aFZhbHVlLCBsb2NhbEJpbikuY2F0Y2goXG4gICAgZXJyb3IgPT4ge1xuICAgICAgY2xpSW52b2NhdGlvbkNhY2hlLmRlbGV0ZShjYWNoZUtleSk7XG4gICAgICB0aHJvdyBlcnJvcjtcbiAgICB9XG4gICk7XG5cbiAgY2xpSW52b2NhdGlvbkNhY2hlLnNldChjYWNoZUtleSwgcmVzb2x1dGlvbik7XG4gIHJldHVybiByZXNvbHV0aW9uO1xufVxuXG4vKipcbiAqIFJlbW92ZXMgaW50ZXJuYWwgcmVzb2x1dGlvbiBkaWFnbm9zdGljcyBmcm9tIGEgc3VjY2Vzc2Z1bCBDTEkgbG9va3VwIHJlc3VsdC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRvVmVyY2VsQ2xpSW52b2NhdGlvbihcbiAgcmVzb2x1dGlvbjogUmVzb2x2ZWRWZXJjZWxDbGlJbnZvY2F0aW9uXG4pOiBWZXJjZWxDbGlJbnZvY2F0aW9uIHtcbiAgcmV0dXJuIHtcbiAgICBjb21tYW5kOiByZXNvbHV0aW9uLmNvbW1hbmQsXG4gICAgY29tbWFuZEFyZ3M6IHJlc29sdXRpb24uY29tbWFuZEFyZ3MsXG4gICAgc291cmNlOiByZXNvbHV0aW9uLnNvdXJjZSxcbiAgfTtcbn1cblxuLyoqXG4gKiBDbGVhcnMgY2FjaGVkIHBvc2l0aXZlIGFuZCBuZWdhdGl2ZSBDTEkgcmVzb2x1dGlvbnMuXG4gKlxuICogQ2FsbCB0aGlzIGFmdGVyIGluc3RhbGxpbmcgb3IgcmVtb3ZpbmcgdGhlIENMSSBpbiBhIGxvbmctbGl2ZWQgcHJvY2VzcyB0aGF0XG4gKiBuZWVkcyB0byByZS1yZXNvbHZlIHRoZSBleGVjdXRhYmxlIGZyb20gZGlzay5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyVmVyY2VsQ2xpTG9va3VwQ2FjaGUoKSB7XG4gIGNsaUludm9jYXRpb25DYWNoZS5jbGVhcigpO1xufVxuXG4vKipcbiAqIENsZWFycyBvbmUgY2FjaGVkIENMSSByZXNvbHV0aW9uIGZvciByZXRyeSBhZnRlciBhIHN0YWxlIGV4ZWN1dGFibGUgZmFpbGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY2xlYXJDYWNoZWRDbGlJbnZvY2F0aW9uKFxuICBjd2Q6IHN0cmluZyxcbiAgcGF0aFZhbHVlOiBzdHJpbmcsXG4gIGxvY2FsQmluID0gdHJ1ZVxuKSB7XG4gIGNsaUludm9jYXRpb25DYWNoZS5kZWxldGUoZ2V0Q2xpSW52b2NhdGlvbkNhY2hlS2V5KGN3ZCwgcGF0aFZhbHVlLCBsb2NhbEJpbikpO1xufVxuXG4vKipcbiAqIFJlc29sdmVzIHRoZSBDTEkgaW52b2NhdGlvbiBmcm9tIGxvY2FsIGJpbnMgZmlyc3QsIHRoZW4gdGhlIHByb3ZpZGVkIFBBVEguXG4gKiBXaXRob3V0IGxvY2FsIGJpbnMsIFBBVEggZW50cmllcyB0aGUgY2hlY2tvdXQgY291bGQgc3VwcGx5IGFyZSBub3Qgc2VhcmNoZWRcbiAqIGVpdGhlci5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUNsaUludm9jYXRpb24oXG4gIGN3ZDogc3RyaW5nLFxuICBwYXRoVmFsdWU6IHN0cmluZyxcbiAgbG9jYWxCaW46IGJvb2xlYW5cbik6IFByb21pc2U8VmVyY2VsQ2xpUmVzb2x1dGlvbj4ge1xuICBjb25zdCBsb2NhbEJpblNlYXJjaCA9IGF3YWl0IGdldExvY2FsQmluU2VhcmNoKGN3ZCk7XG4gIGNvbnN0IHRydXN0ZWRMb2NhbEJpbnM6IExvY2FsQmluU2VhcmNoID0gbG9jYWxCaW5cbiAgICA/IGxvY2FsQmluU2VhcmNoXG4gICAgOiB7IGRpcmVjdG9yaWVzOiBbXSwgZGlhZ25vc3RpY3M6IGxvY2FsQmluU2VhcmNoLmRpYWdub3N0aWNzIH07XG4gIGNvbnN0IGRpYWdub3N0aWNzOiBSZXNvbHV0aW9uRGlhZ25vc3RpY3MgPSB7XG4gICAgbG9jYWxCaW5TZWFyY2g6IGxvY2FsQmluU2VhcmNoLmRpYWdub3N0aWNzLFxuICAgIHNraXBwZWRMb2NhbEJpbnM6IFtdLFxuICB9O1xuICBsZXQgcmVzb2x2ZWRQYXRoID0gcHJlcGVuZFBhdGhFbnRyaWVzKFxuICAgIHBhdGhWYWx1ZSxcbiAgICB0cnVzdGVkTG9jYWxCaW5zLmRpcmVjdG9yaWVzXG4gICk7XG5cbiAgaWYgKCFsb2NhbEJpbikge1xuICAgIGNvbnN0IHN0cmlwcGVkID0gYXdhaXQgc3RyaXBDaGVja291dFBhdGhFbnRyaWVzKFxuICAgICAgY3dkLFxuICAgICAgcGF0aFZhbHVlLFxuICAgICAgbG9jYWxCaW5TZWFyY2guZGlhZ25vc3RpY3NcbiAgICApO1xuXG4gICAgcmVzb2x2ZWRQYXRoID0gc3RyaXBwZWQucGF0aFZhbHVlO1xuICAgIGZvciAoY29uc3Qgc2tpcHBlZCBvZiBzdHJpcHBlZC5za2lwcGVkRW50cmllcykge1xuICAgICAgcmVjb3JkU2tpcHBlZExvY2FsQmluKGRpYWdub3N0aWNzLCBza2lwcGVkLmRpcmVjdG9yeSwgc2tpcHBlZC5yZWFzb24pO1xuICAgIH1cbiAgfVxuXG4gIGZvciAoY29uc3QgY29tbWFuZCBvZiBnZXRWZXJjZWxDb21tYW5kTmFtZXMoKSkge1xuICAgIGNvbnN0IHJlc29sdmVkQ29tbWFuZCA9IGF3YWl0IGZpbmRDb21tYW5kSW5QYXRoKFxuICAgICAgY29tbWFuZCxcbiAgICAgIHJlc29sdmVkUGF0aCxcbiAgICAgIGN3ZCxcbiAgICAgIHRydXN0ZWRMb2NhbEJpbnMsXG4gICAgICBkaWFnbm9zdGljc1xuICAgICk7XG4gICAgaWYgKCFyZXNvbHZlZENvbW1hbmQpIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGlmIChpc05vZGVTY3JpcHQocmVzb2x2ZWRDb21tYW5kLnJlYWxQYXRoKSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgZm91bmQ6IHRydWUsXG4gICAgICAgIGNvbW1hbmQ6IHByb2Nlc3MuZXhlY1BhdGgsXG4gICAgICAgIGNvbW1hbmRBcmdzOiBbcmVzb2x2ZWRDb21tYW5kLnJlYWxQYXRoXSxcbiAgICAgICAgc291cmNlOiByZXNvbHZlZENvbW1hbmQuc291cmNlLFxuICAgICAgICBkaWFnbm9zdGljcyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIGZvdW5kOiB0cnVlLFxuICAgICAgY29tbWFuZDogcmVzb2x2ZWRDb21tYW5kLnJlYWxQYXRoLFxuICAgICAgY29tbWFuZEFyZ3M6IFtdLFxuICAgICAgc291cmNlOiByZXNvbHZlZENvbW1hbmQuc291cmNlLFxuICAgICAgZGlhZ25vc3RpY3MsXG4gICAgfTtcbiAgfVxuXG4gIHJldHVybiB7IGZvdW5kOiBmYWxzZSwgZGlhZ25vc3RpY3MgfTtcbn1cblxuLyoqXG4gKiBSZXNvbHZlcyB0aGUgZmlyc3QgdXNhYmxlIGNvbW1hbmQgZnJvbSBQQVRILCB2YWxpZGF0aW5nIGxvY2FsIGJpbnMgc3BlY2lhbGx5LlxuICovXG5hc3luYyBmdW5jdGlvbiBmaW5kQ29tbWFuZEluUGF0aChcbiAgY29tbWFuZDogc3RyaW5nLFxuICBwYXRoVmFsdWU6IHN0cmluZyxcbiAgY3dkOiBzdHJpbmcsXG4gIGxvY2FsQmluU2VhcmNoOiBMb2NhbEJpblNlYXJjaCxcbiAgZGlhZ25vc3RpY3M6IFJlc29sdXRpb25EaWFnbm9zdGljc1xuKTogUHJvbWlzZTxSZXNvbHZlZENvbW1hbmQgfCBudWxsPiB7XG4gIGZvciAoY29uc3QgZGlyZWN0b3J5IG9mIHNwbGl0UGF0aChwYXRoVmFsdWUpKSB7XG4gICAgY29uc3QgY2FuZGlkYXRlID0gZ2V0UGF0aENvbW1hbmRDYW5kaWRhdGUoZGlyZWN0b3J5LCBjb21tYW5kLCBjd2QpO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGNhbkFjY2VzcyA9IGF3YWl0IGNhbkFjY2Vzc0NvbW1hbmRDYW5kaWRhdGUoXG4gICAgICAgIGNhbmRpZGF0ZSxcbiAgICAgICAgbG9jYWxCaW5TZWFyY2gsXG4gICAgICAgIGRpYWdub3N0aWNzXG4gICAgICApO1xuXG4gICAgICBpZiAoY2FuQWNjZXNzKSB7XG4gICAgICAgIGNvbnN0IHJlc29sdmVkQ29tbWFuZCA9IGF3YWl0IHJlc29sdmVDb21tYW5kQ2FuZGlkYXRlKFxuICAgICAgICAgIGNvbW1hbmQsXG4gICAgICAgICAgY2FuZGlkYXRlLFxuICAgICAgICAgIGxvY2FsQmluU2VhcmNoLFxuICAgICAgICAgIGRpYWdub3N0aWNzXG4gICAgICAgICk7XG5cbiAgICAgICAgaWYgKHJlc29sdmVkQ29tbWFuZCkge1xuICAgICAgICAgIHJldHVybiByZXNvbHZlZENvbW1hbmQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFRoZSBjYW5kaWRhdGUgY2FuIGNoYW5nZSBiZXR3ZWVuIGFjY2Vzcywgc3RhdCwgYW5kIHJlYWxwYXRoLiBUcmVhdCBpdFxuICAgICAgLy8gbGlrZSBhbiB1bnVzYWJsZSBQQVRIIGVudHJ5IGFuZCBrZWVwIHNlYXJjaGluZy5cbiAgICB9XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuLyoqXG4gKiBCdWlsZHMgYW4gYWJzb2x1dGUgY2FuZGlkYXRlIHBhdGggZm9yIG9uZSBQQVRIIGVudHJ5IGFuZCBjb21tYW5kIG5hbWUuXG4gKi9cbmZ1bmN0aW9uIGdldFBhdGhDb21tYW5kQ2FuZGlkYXRlKFxuICBkaXJlY3Rvcnk6IHN0cmluZyxcbiAgY29tbWFuZDogc3RyaW5nLFxuICBjd2Q6IHN0cmluZ1xuKTogc3RyaW5nIHtcbiAgY29uc3QgY2FuZGlkYXRlRGlyZWN0b3J5ID0gcGF0aC5pc0Fic29sdXRlKGRpcmVjdG9yeSlcbiAgICA/IGRpcmVjdG9yeVxuICAgIDogcGF0aC5yZXNvbHZlKGN3ZCwgZGlyZWN0b3J5KTtcblxuICByZXR1cm4gcGF0aC5qb2luKGNhbmRpZGF0ZURpcmVjdG9yeSwgY29tbWFuZCk7XG59XG5cbi8qKlxuICogUEFUSCBwcm9iaW5nIHRyZWF0cyBhYnNlbnQgY2FuZGlkYXRlcyBhcyBub3JtYWwuIFBlcm1pc3Npb24gZmFpbHVyZXMgYXJlIG9ubHlcbiAqIHVzZWZ1bCB3aGVuIHRoZXkgZXhwbGFpbiB3aHkgYSBsb2NhbCBwcm9qZWN0IGJpbiB3YXMgcmVqZWN0ZWQuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGNhbkFjY2Vzc0NvbW1hbmRDYW5kaWRhdGUoXG4gIGNhbmRpZGF0ZTogc3RyaW5nLFxuICBsb2NhbEJpblNlYXJjaDogTG9jYWxCaW5TZWFyY2gsXG4gIGRpYWdub3N0aWNzOiBSZXNvbHV0aW9uRGlhZ25vc3RpY3Ncbik6IFByb21pc2U8Ym9vbGVhbj4ge1xuICB0cnkge1xuICAgIGF3YWl0IGFjY2VzcyhcbiAgICAgIGNhbmRpZGF0ZSxcbiAgICAgIHByb2Nlc3MucGxhdGZvcm0gPT09ICd3aW4zMidcbiAgICAgICAgPyBjb25zdGFudHMuRl9PS1xuICAgICAgICA6IGNvbnN0YW50cy5GX09LIHwgY29uc3RhbnRzLlhfT0tcbiAgICApO1xuICAgIHJldHVybiB0cnVlO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGlmICghaXNNaXNzaW5nUGF0aEVycm9yKGVycm9yKSkge1xuICAgICAgYXdhaXQgcmVjb3JkSW5hY2Nlc3NpYmxlTG9jYWxCaW5DYW5kaWRhdGUoXG4gICAgICAgIGNhbmRpZGF0ZSxcbiAgICAgICAgZXJyb3IsXG4gICAgICAgIGxvY2FsQmluU2VhcmNoLFxuICAgICAgICBkaWFnbm9zdGljc1xuICAgICAgKTtcbiAgICB9XG5cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuLyoqXG4gKiBQcmVzZXJ2ZSBsb2NhbC1iaW4gYWNjZXNzIGZhaWx1cmVzIGFzIGRpYWdub3N0aWNzLiBHbG9iYWwgUEFUSCBlbnRyaWVzIGtlZXBcbiAqIHRoZSB1c3VhbCBzaGVsbCBsb29rdXAgYmVoYXZpb3IgYW5kIGFyZSBpZ25vcmVkIHdoZW4gdGhleSBjYW5ub3QgYmUgdXNlZC5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gcmVjb3JkSW5hY2Nlc3NpYmxlTG9jYWxCaW5DYW5kaWRhdGUoXG4gIGNhbmRpZGF0ZTogc3RyaW5nLFxuICBlcnJvcjogdW5rbm93bixcbiAgbG9jYWxCaW5TZWFyY2g6IExvY2FsQmluU2VhcmNoLFxuICBkaWFnbm9zdGljczogUmVzb2x1dGlvbkRpYWdub3N0aWNzXG4pIHtcbiAgY29uc3QgbG9jYWxCaW5DYW5kaWRhdGUgPSBhd2FpdCBjbGFzc2lmeVBhdGhMb2NhbEJpbkNhbmRpZGF0ZShcbiAgICBjYW5kaWRhdGUsXG4gICAgbG9jYWxCaW5TZWFyY2guZGlyZWN0b3JpZXNcbiAgKTtcblxuICBpZiAoIWxvY2FsQmluQ2FuZGlkYXRlKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgcmVjb3JkU2tpcHBlZExvY2FsQmluKFxuICAgIGRpYWdub3N0aWNzLFxuICAgIGNhbmRpZGF0ZSxcbiAgICAncmVhc29uJyBpbiBsb2NhbEJpbkNhbmRpZGF0ZVxuICAgICAgPyBsb2NhbEJpbkNhbmRpZGF0ZS5yZWFzb25cbiAgICAgIDogYGxvY2FsIGJpbiBpcyBub3QgYWNjZXNzaWJsZTogJHtnZXRFcnJvck1lc3NhZ2UoZXJyb3IpfWBcbiAgKTtcbn1cblxuLyoqXG4gKiBHbG9iYWwgY2FuZGlkYXRlcyBjYW4gYmUgcmV0dXJuZWQgZGlyZWN0bHkuIExvY2FsIGJpbnMgbXVzdCByZXNvbHZlIHRocm91Z2hcbiAqIHRoZSBpbnN0YWxsZWQgYHZlcmNlbGAgcGFja2FnZSBzbyBhIHNwb29mZWQgc2hpbSBjYW5ub3QgYmUgaW52b2tlZC5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUNvbW1hbmRDYW5kaWRhdGUoXG4gIGNvbW1hbmQ6IHN0cmluZyxcbiAgY2FuZGlkYXRlOiBzdHJpbmcsXG4gIGxvY2FsQmluU2VhcmNoOiBMb2NhbEJpblNlYXJjaCxcbiAgZGlhZ25vc3RpY3M6IFJlc29sdXRpb25EaWFnbm9zdGljc1xuKTogUHJvbWlzZTxSZXNvbHZlZENvbW1hbmQgfCBudWxsPiB7XG4gIGlmICghKGF3YWl0IHN0YXQoY2FuZGlkYXRlKSkuaXNGaWxlKCkpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGNvbnN0IHJlYWxQYXRoID0gYXdhaXQgcmVhbHBhdGgoY2FuZGlkYXRlKTtcbiAgY29uc3QgbG9jYWxCaW5DYW5kaWRhdGUgPSBhd2FpdCBjbGFzc2lmeVBhdGhMb2NhbEJpbkNhbmRpZGF0ZShcbiAgICBjYW5kaWRhdGUsXG4gICAgbG9jYWxCaW5TZWFyY2guZGlyZWN0b3JpZXNcbiAgKTtcblxuICBpZiAoIWxvY2FsQmluQ2FuZGlkYXRlKSB7XG4gICAgcmV0dXJuIHsgcmVhbFBhdGgsIHNvdXJjZTogJ3BhdGgnIH07XG4gIH1cblxuICBpZiAoJ3JlYXNvbicgaW4gbG9jYWxCaW5DYW5kaWRhdGUpIHtcbiAgICByZWNvcmRTa2lwcGVkTG9jYWxCaW4oZGlhZ25vc3RpY3MsIGNhbmRpZGF0ZSwgbG9jYWxCaW5DYW5kaWRhdGUucmVhc29uKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGNvbnN0IGxvY2FsUGFja2FnZUJpblJlc3VsdCA9IGF3YWl0IGdldExvY2FsVmVyY2VsUGFja2FnZUJpbihcbiAgICBjb21tYW5kLFxuICAgIGxvY2FsQmluQ2FuZGlkYXRlLmRpcmVjdG9yeVxuICApO1xuXG4gIGlmICgncmVhc29uJyBpbiBsb2NhbFBhY2thZ2VCaW5SZXN1bHQpIHtcbiAgICByZWNvcmRTa2lwcGVkTG9jYWxCaW4oZGlhZ25vc3RpY3MsIGNhbmRpZGF0ZSwgbG9jYWxQYWNrYWdlQmluUmVzdWx0LnJlYXNvbik7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICByZXR1cm4geyByZWFsUGF0aDogbG9jYWxQYWNrYWdlQmluUmVzdWx0LmJpblBhdGgsIHNvdXJjZTogJ2xvY2FsLWJpbicgfTtcbn1cblxuLyoqXG4gKiBBZGRzIGEgcmVqZWN0ZWQgbG9jYWwgYmluIGNhbmRpZGF0ZSB0byBsb29rdXAgZGlhZ25vc3RpY3MuXG4gKi9cbmZ1bmN0aW9uIHJlY29yZFNraXBwZWRMb2NhbEJpbihcbiAgZGlhZ25vc3RpY3M6IFJlc29sdXRpb25EaWFnbm9zdGljcyxcbiAgY2FuZGlkYXRlOiBzdHJpbmcsXG4gIHJlYXNvbjogc3RyaW5nXG4pIHtcbiAgZGlhZ25vc3RpY3Muc2tpcHBlZExvY2FsQmlucy5wdXNoKHsgY2FuZGlkYXRlLCByZWFzb24gfSk7XG59XG5cbi8qKlxuICogUmV0dXJucyBwbGF0Zm9ybS1zcGVjaWZpYyBleGVjdXRhYmxlIG5hbWVzIGZvciB0aGUgY2Fub25pY2FsIFZlcmNlbCBjb21tYW5kLlxuICovXG5mdW5jdGlvbiBnZXRWZXJjZWxDb21tYW5kTmFtZXMoKTogc3RyaW5nW10ge1xuICAvLyBJbnRlbnRpb25hbGx5IHJlc29sdmUgb25seSB0aGUgY2Fub25pY2FsIGB2ZXJjZWxgIGJpbmFyeS4gYHZjYCBpcyBhXG4gIC8vIGNvbnZlbmllbmNlIGFsaWFzIGZvciBpbnRlcmFjdGl2ZSB1c2UsIGJ1dCBjYWxsZXJzIHNob3VsZCBub3QgZGVwZW5kIG9uIGl0XG4gIC8vIGJlaW5nIHByZXNlbnQgaW4gZXZlcnkgaW5zdGFsbGF0aW9uIGxheW91dC5cbiAgY29uc3QgY29tbWFuZEJhc2VzID0gWyd2ZXJjZWwnXTtcblxuICBpZiAocHJvY2Vzcy5wbGF0Zm9ybSAhPT0gJ3dpbjMyJykge1xuICAgIHJldHVybiBjb21tYW5kQmFzZXM7XG4gIH1cblxuICBjb25zdCBleHRlbnNpb25zID0gWycuY21kJywgJy5leGUnLCAnJ107XG4gIHJldHVybiBjb21tYW5kQmFzZXMuZmxhdE1hcChjb21tYW5kID0+XG4gICAgZXh0ZW5zaW9ucy5tYXAoZXh0ZW5zaW9uID0+IGAke2NvbW1hbmR9JHtleHRlbnNpb259YClcbiAgKTtcbn1cblxuLyoqXG4gKiBCdWlsZHMgdGhlIHRydXN0ZWQgbG9jYWwgYC5iaW5gIGRpcmVjdG9yaWVzIHRvIHByZXBlbmQgYmVmb3JlIHNjYW5uaW5nIFBBVEguXG4gKiBVbnNhZmUgYW5jZXN0b3IgYG5vZGVfbW9kdWxlc2AgZGlyZWN0b3JpZXMgYXJlIHJlamVjdGVkIGF0IHRoaXMgZGlzY292ZXJ5XG4gKiBwaGFzZSBhbmQga2VwdCBhcyBkaWFnbm9zdGljcyBmb3Igbm90LWZvdW5kIGVycm9ycy5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldExvY2FsQmluU2VhcmNoKGN3ZDogc3RyaW5nKTogUHJvbWlzZTxMb2NhbEJpblNlYXJjaD4ge1xuICBjb25zdCBzZWFyY2hSb290ID0gYXdhaXQgZ2V0Q2Fub25pY2FsUGF0aChwYXRoLnJlc29sdmUoY3dkKSk7XG4gIGNvbnN0IGFuY2VzdG9yU2VhcmNoID0gYXdhaXQgZ2V0QW5jZXN0b3JEaXJlY3RvcnlTZWFyY2goc2VhcmNoUm9vdCk7XG4gIGNvbnN0IHNraXBwZWROb2RlTW9kdWxlczogU2tpcHBlZE5vZGVNb2R1bGVzW10gPSBbXTtcbiAgY29uc3QgZGlyZWN0b3JpZXM6IHN0cmluZ1tdID0gW107XG5cbiAgZm9yIChjb25zdCBkaXJlY3Rvcnkgb2YgYW5jZXN0b3JTZWFyY2guZGlyZWN0b3JpZXMpIHtcbiAgICBjb25zdCBub2RlTW9kdWxlc0RpcmVjdG9yeSA9IHBhdGguam9pbihkaXJlY3RvcnksICdub2RlX21vZHVsZXMnKTtcbiAgICBjb25zdCBwYXJlbnREaXJlY3RvcmllcyA9XG4gICAgICBhbmNlc3RvclNlYXJjaC5zdG9wUmVhc29uID09PSAncHJvamVjdC1yb290LW1hcmtlcidcbiAgICAgICAgPyBnZXREaXJlY3Rvcmllc0JldHdlZW4oYW5jZXN0b3JTZWFyY2guc3RvcHBlZEF0LCBkaXJlY3RvcnkpXG4gICAgICAgIDogZ2V0RGlyZWN0b3JpZXNCZXR3ZWVuKGRpcmVjdG9yeSwgc2VhcmNoUm9vdCk7XG4gICAgY29uc3Qgc2tpcHBlZFJlYXNvbiA9IGF3YWl0IGdldFNraXBwZWROb2RlTW9kdWxlc1JlYXNvbihcbiAgICAgIG5vZGVNb2R1bGVzRGlyZWN0b3J5LFxuICAgICAgcGFyZW50RGlyZWN0b3JpZXNcbiAgICApO1xuXG4gICAgaWYgKHNraXBwZWRSZWFzb24pIHtcbiAgICAgIHNraXBwZWROb2RlTW9kdWxlcy5wdXNoKHtcbiAgICAgICAgZGlyZWN0b3J5OiBub2RlTW9kdWxlc0RpcmVjdG9yeSxcbiAgICAgICAgcmVhc29uOiBza2lwcGVkUmVhc29uLFxuICAgICAgfSk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBkaXJlY3Rvcmllcy5wdXNoKHBhdGguam9pbihub2RlTW9kdWxlc0RpcmVjdG9yeSwgJy5iaW4nKSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGRpcmVjdG9yaWVzLFxuICAgIGRpYWdub3N0aWNzOiB7XG4gICAgICBzZWFyY2hSb290LFxuICAgICAgc3RvcHBlZEF0OiBhbmNlc3RvclNlYXJjaC5zdG9wcGVkQXQsXG4gICAgICBzdG9wUmVhc29uOiBhbmNlc3RvclNlYXJjaC5zdG9wUmVhc29uLFxuICAgICAgbWFya2VyUGF0aDogYW5jZXN0b3JTZWFyY2gubWFya2VyUGF0aCxcbiAgICAgIHNraXBwZWROb2RlTW9kdWxlcyxcbiAgICB9LFxuICB9O1xufVxuXG4vKipcbiAqIERyb3BzIHRoZSBQQVRIIGVudHJpZXMgYSBjaGVja291dCBjb3VsZCBzdXBwbHksIHNvIGl0IGNhbm5vdCBwcm92aWRlXG4gKiBleGVjdXRhYmxlcywgbmVpdGhlciBhcyB0aGUgcmVzb2x2ZWQgQ0xJIG5vciBvbiB0aGUgY2hpbGQgcHJvY2VzcyBQQVRIOlxuICogZW50cmllcyBpbnNpZGUgdGhlIGNoZWNrb3V0LCBhbnkgYG5vZGVfbW9kdWxlcy8uYmluYCBkaXJlY3RvcnksIGFuZCByZWxhdGl2ZVxuICogZW50cmllcy4gT25seSB0aGUgZmlyc3Qga2luZCBkZXBlbmRzIG9uIHdoZXJlIHRoZSBjaGVja291dCBlbmRzLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc3RyaXBDaGVja291dFBhdGhFbnRyaWVzKFxuICBjd2Q6IHN0cmluZyxcbiAgcGF0aFZhbHVlOiBzdHJpbmcsXG4gIGRpYWdub3N0aWNzOiBMb2NhbEJpblNlYXJjaERpYWdub3N0aWNzXG4pOiBQcm9taXNlPHsgcGF0aFZhbHVlOiBzdHJpbmc7IHNraXBwZWRFbnRyaWVzOiBTa2lwcGVkUGF0aEVudHJ5W10gfT4ge1xuICAvLyBUaGUgd2hvbGUgY2hlY2tvdXQgc3RheXMgZXhjbHVkZWQsIGV2ZW4gd2hlbiBpdCBjb250YWlucyB0aGUgaG9tZVxuICAvLyBkaXJlY3Rvcnkgb3IgdGhlIHJ1bm5pbmcgTm9kZSBleGVjdXRhYmxlLiBOZWl0aGVyIG1ha2VzIGEgZGlyZWN0b3J5IGluXG4gIC8vIGl0IHRydXN0ZWQ6IGEgZmlsZSBuZXh0IHRvIHRoZW0gY2FuIHN0aWxsIGNvbWUgZnJvbSB0aGUgY2hlY2tvdXQuXG4gIGNvbnN0IGNoZWNrb3V0Um9vdCA9XG4gICAgZGlhZ25vc3RpY3Muc3RvcFJlYXNvbiA9PT0gJ3Byb2plY3Qtcm9vdC1tYXJrZXInXG4gICAgICA/IGRpYWdub3N0aWNzLnN0b3BwZWRBdFxuICAgICAgOiBkaWFnbm9zdGljcy5zZWFyY2hSb290O1xuICBjb25zdCBlbnRyaWVzOiBzdHJpbmdbXSA9IFtdO1xuICBjb25zdCBza2lwcGVkRW50cmllczogU2tpcHBlZFBhdGhFbnRyeVtdID0gW107XG5cbiAgZm9yIChjb25zdCBlbnRyeSBvZiBzcGxpdFBhdGgocGF0aFZhbHVlKSkge1xuICAgIGNvbnN0IGRpcmVjdG9yeSA9IHBhdGgucmVzb2x2ZShjd2QsIGVudHJ5KTtcbiAgICBjb25zdCBjYW5vbmljYWxEaXJlY3RvcnkgPSBhd2FpdCBnZXRDYW5vbmljYWxQYXRoKGRpcmVjdG9yeSk7XG4gICAgY29uc3QgcmVhc29uID0gZ2V0U2tpcHBlZFBhdGhFbnRyeVJlYXNvbihcbiAgICAgIGVudHJ5LFxuICAgICAgZGlyZWN0b3J5LFxuICAgICAgY2Fub25pY2FsRGlyZWN0b3J5LFxuICAgICAgY2hlY2tvdXRSb290XG4gICAgKTtcblxuICAgIGlmIChyZWFzb24pIHtcbiAgICAgIHNraXBwZWRFbnRyaWVzLnB1c2goeyBkaXJlY3RvcnksIHJlYXNvbiB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgZW50cmllcy5wdXNoKGVudHJ5KTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4geyBwYXRoVmFsdWU6IGVudHJpZXMuam9pbihwYXRoLmRlbGltaXRlciksIHNraXBwZWRFbnRyaWVzIH07XG59XG5cbi8qKlxuICogUmV0dXJucyB3aHkgYSBQQVRIIGVudHJ5IGlzIG5vdCB0cnVzdGVkIHdpdGhvdXQgbG9jYWwgYmlucywgaWYgaXQgaXMgbm90LlxuICovXG5mdW5jdGlvbiBnZXRTa2lwcGVkUGF0aEVudHJ5UmVhc29uKFxuICBlbnRyeTogc3RyaW5nLFxuICBkaXJlY3Rvcnk6IHN0cmluZyxcbiAgY2Fub25pY2FsRGlyZWN0b3J5OiBzdHJpbmcsXG4gIGNoZWNrb3V0Um9vdDogc3RyaW5nXG4pOiBzdHJpbmcgfCBudWxsIHtcbiAgaWYgKGlzU3VicGF0aChjaGVja291dFJvb3QsIGNhbm9uaWNhbERpcmVjdG9yeSkpIHtcbiAgICByZXR1cm4gJ1BBVEggZW50cnkgaXMgaW5zaWRlIHRoZSBwcm9qZWN0JztcbiAgfVxuXG4gIGlmIChpc05vZGVNb2R1bGVzQmluKGRpcmVjdG9yeSkgfHwgaXNOb2RlTW9kdWxlc0JpbihjYW5vbmljYWxEaXJlY3RvcnkpKSB7XG4gICAgcmV0dXJuICdQQVRIIGVudHJ5IGlzIGEgbm9kZV9tb2R1bGVzLy5iaW4gZGlyZWN0b3J5JztcbiAgfVxuXG4gIGlmICghcGF0aC5pc0Fic29sdXRlKGVudHJ5KSkge1xuICAgIHJldHVybiAnUEFUSCBlbnRyeSBpcyByZWxhdGl2ZSc7XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHdoZXRoZXIgYGRpcmVjdG9yeWAgaXMgYSBgbm9kZV9tb2R1bGVzLy5iaW5gIGRpcmVjdG9yeS5cbiAqL1xuZnVuY3Rpb24gaXNOb2RlTW9kdWxlc0JpbihkaXJlY3Rvcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gKFxuICAgIHBhdGguYmFzZW5hbWUoZGlyZWN0b3J5KSA9PT0gJy5iaW4nICYmXG4gICAgcGF0aC5iYXNlbmFtZShwYXRoLmRpcm5hbWUoZGlyZWN0b3J5KSkgPT09ICdub2RlX21vZHVsZXMnXG4gICk7XG59XG5cbi8qKlxuICogV2Fsa3MgYW5jZXN0b3IgZGlyZWN0b3JpZXMgdW50aWwgYSBwcm9qZWN0IG1hcmtlciBvciBmaWxlc3lzdGVtIHJvb3QgaXMgaGl0LlxuICovXG5hc3luYyBmdW5jdGlvbiBnZXRBbmNlc3RvckRpcmVjdG9yeVNlYXJjaChcbiAgY3dkOiBzdHJpbmdcbik6IFByb21pc2U8QW5jZXN0b3JEaXJlY3RvcnlTZWFyY2g+IHtcbiAgY29uc3QgZGlyZWN0b3JpZXMgPSBbXTtcbiAgbGV0IGN1cnJlbnQgPSBwYXRoLnJlc29sdmUoY3dkKTtcblxuICB3aGlsZSAodHJ1ZSkge1xuICAgIGRpcmVjdG9yaWVzLnB1c2goY3VycmVudCk7XG5cbiAgICBjb25zdCBtYXJrZXIgPSBhd2FpdCBnZXRQcm9qZWN0Um9vdE1hcmtlcihjdXJyZW50KTtcblxuICAgIGlmIChtYXJrZXIpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGRpcmVjdG9yaWVzLFxuICAgICAgICBzdG9wcGVkQXQ6IGN1cnJlbnQsXG4gICAgICAgIHN0b3BSZWFzb246ICdwcm9qZWN0LXJvb3QtbWFya2VyJyxcbiAgICAgICAgbWFya2VyUGF0aDogbWFya2VyLnBhdGgsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNvbnN0IHBhcmVudCA9IHBhdGguZGlybmFtZShjdXJyZW50KTtcbiAgICBpZiAocGFyZW50ID09PSBjdXJyZW50KSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBkaXJlY3RvcmllcyxcbiAgICAgICAgc3RvcHBlZEF0OiBjdXJyZW50LFxuICAgICAgICBzdG9wUmVhc29uOiAnZmlsZXN5c3RlbS1yb290JyxcbiAgICAgIH07XG4gICAgfVxuICAgIGN1cnJlbnQgPSBwYXJlbnQ7XG4gIH1cbn1cblxuLyoqXG4gKiBSZXR1cm5zIHRoZSBwcm9qZWN0IHJvb3QgbWFya2VyIHVzZWQgdG8gc3RvcCBsb2NhbCBiaW4gdHJhdmVyc2FsLlxuICovXG5hc3luYyBmdW5jdGlvbiBnZXRQcm9qZWN0Um9vdE1hcmtlcihcbiAgZGlyZWN0b3J5OiBzdHJpbmdcbik6IFByb21pc2U8UHJvamVjdFJvb3RNYXJrZXIgfCBudWxsPiB7XG4gIGNvbnN0IGdpdFBhdGggPSBwYXRoLmpvaW4oZGlyZWN0b3J5LCAnLmdpdCcpO1xuXG4gIHRyeSB7XG4gICAgYXdhaXQgc3RhdChnaXRQYXRoKTtcbiAgICByZXR1cm4geyBwYXRoOiBnaXRQYXRoIH07XG4gIH0gY2F0Y2gge31cblxuICByZXR1cm4gbnVsbDtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHRoZSB0cnVzdGVkIGxvY2FsIGJpbiBkaXJlY3RvcnkgdGhhdCBjb250YWlucyBgZmlsZVBhdGhgLCBpZiBhbnkuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldExvY2FsQmluRGlyZWN0b3J5KFxuICBmaWxlUGF0aDogc3RyaW5nLFxuICBsb2NhbEJpbkRpcmVjdG9yaWVzOiBzdHJpbmdbXVxuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IHJlc29sdmVkRmlsZVBhdGggPSBwYXRoLnJlc29sdmUoZmlsZVBhdGgpO1xuICBsZXQgY2Fub25pY2FsRmlsZVBhdGggPSByZXNvbHZlZEZpbGVQYXRoO1xuXG4gIHRyeSB7XG4gICAgY2Fub25pY2FsRmlsZVBhdGggPSBwYXRoLmpvaW4oXG4gICAgICBhd2FpdCByZWFscGF0aChwYXRoLmRpcm5hbWUocmVzb2x2ZWRGaWxlUGF0aCkpLFxuICAgICAgcGF0aC5iYXNlbmFtZShyZXNvbHZlZEZpbGVQYXRoKVxuICAgICk7XG4gIH0gY2F0Y2gge31cblxuICBmb3IgKGxldCBsb2NhbEJpbkRpcmVjdG9yeSBvZiBsb2NhbEJpbkRpcmVjdG9yaWVzKSB7XG4gICAgdHJ5IHtcbiAgICAgIGxvY2FsQmluRGlyZWN0b3J5ID0gYXdhaXQgcmVhbHBhdGgobG9jYWxCaW5EaXJlY3RvcnkpO1xuICAgIH0gY2F0Y2gge31cblxuICAgIGlmIChjYW5vbmljYWxGaWxlUGF0aC5zdGFydHNXaXRoKGAke2xvY2FsQmluRGlyZWN0b3J5fSR7cGF0aC5zZXB9YCkpIHtcbiAgICAgIHJldHVybiBsb2NhbEJpbkRpcmVjdG9yeTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuLyoqXG4gKiBEZXRlY3RzIHdoZXRoZXIgYGZpbGVQYXRoYCBpcyBsb2NhdGVkIGluc2lkZSBhIGBub2RlX21vZHVsZXMvLmJpbmAgZGlyZWN0b3J5LlxuICovXG5hc3luYyBmdW5jdGlvbiBnZXROb2RlTW9kdWxlc0JpbkRpcmVjdG9yeShcbiAgZmlsZVBhdGg6IHN0cmluZ1xuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IGNhbmRpZGF0ZURpcmVjdG9yeSA9IHBhdGgucmVzb2x2ZShwYXRoLmRpcm5hbWUoZmlsZVBhdGgpKTtcbiAgY29uc3QgZGlyZWN0b3JpZXMgPSBbY2FuZGlkYXRlRGlyZWN0b3J5XTtcblxuICB0cnkge1xuICAgIGNvbnN0IGNhbm9uaWNhbERpcmVjdG9yeSA9IGF3YWl0IHJlYWxwYXRoKGNhbmRpZGF0ZURpcmVjdG9yeSk7XG5cbiAgICBpZiAoIWRpcmVjdG9yaWVzLmluY2x1ZGVzKGNhbm9uaWNhbERpcmVjdG9yeSkpIHtcbiAgICAgIGRpcmVjdG9yaWVzLnB1c2goY2Fub25pY2FsRGlyZWN0b3J5KTtcbiAgICB9XG4gIH0gY2F0Y2gge31cblxuICBmb3IgKGNvbnN0IGRpcmVjdG9yeSBvZiBkaXJlY3Rvcmllcykge1xuICAgIGlmIChcbiAgICAgIHBhdGguYmFzZW5hbWUoZGlyZWN0b3J5KSA9PT0gJy5iaW4nICYmXG4gICAgICBwYXRoLmJhc2VuYW1lKHBhdGguZGlybmFtZShkaXJlY3RvcnkpKSA9PT0gJ25vZGVfbW9kdWxlcydcbiAgICApIHtcbiAgICAgIHJldHVybiBkaXJlY3Rvcnk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG5cbi8qKlxuICogQ2xhc3NpZmllcyBhIGNvbmNyZXRlIFBBVEggaGl0IGFmdGVyIGNvbW1hbmQgbG9va3VwLiBUaGlzIGNhdGNoZXMgbG9jYWxcbiAqIGBub2RlX21vZHVsZXMvLmJpbmAgZW50cmllcyB0aGF0IGFycml2ZWQgZnJvbSB0aGUgdXNlcidzIFBBVEggaW5zdGVhZCBvZiB0aGVcbiAqIHRydXN0ZWQgbG9jYWwtYmluIGRpc2NvdmVyeSBwaGFzZSBhYm92ZS5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gY2xhc3NpZnlQYXRoTG9jYWxCaW5DYW5kaWRhdGUoXG4gIGZpbGVQYXRoOiBzdHJpbmcsXG4gIGxvY2FsQmluRGlyZWN0b3JpZXM6IHN0cmluZ1tdXG4pOiBQcm9taXNlPFBhdGhMb2NhbEJpbkNhbmRpZGF0ZT4ge1xuICBjb25zdCBsb2NhbEJpbkRpcmVjdG9yeSA9IGF3YWl0IGdldExvY2FsQmluRGlyZWN0b3J5KFxuICAgIGZpbGVQYXRoLFxuICAgIGxvY2FsQmluRGlyZWN0b3JpZXNcbiAgKTtcblxuICBpZiAobG9jYWxCaW5EaXJlY3RvcnkpIHtcbiAgICByZXR1cm4geyBkaXJlY3Rvcnk6IGxvY2FsQmluRGlyZWN0b3J5IH07XG4gIH1cblxuICBjb25zdCBub2RlTW9kdWxlc0JpbkRpcmVjdG9yeSA9IGF3YWl0IGdldE5vZGVNb2R1bGVzQmluRGlyZWN0b3J5KGZpbGVQYXRoKTtcblxuICBpZiAoIW5vZGVNb2R1bGVzQmluRGlyZWN0b3J5KSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBjb25zdCBub2RlTW9kdWxlc0RpcmVjdG9yeSA9IHBhdGguZGlybmFtZShub2RlTW9kdWxlc0JpbkRpcmVjdG9yeSk7XG4gIGNvbnN0IHNraXBwZWRSZWFzb24gPSBhd2FpdCBnZXRTa2lwcGVkTm9kZU1vZHVsZXNSZWFzb24obm9kZU1vZHVsZXNEaXJlY3RvcnkpO1xuXG4gIGlmIChza2lwcGVkUmVhc29uKSB7XG4gICAgcmV0dXJuIHsgcmVhc29uOiBgbG9jYWwgbm9kZV9tb2R1bGVzIGlzICR7c2tpcHBlZFJlYXNvbn1gIH07XG4gIH1cblxuICByZXR1cm4geyByZWFzb246ICdsb2NhbCBiaW4gaXMgb3V0c2lkZSBwcm9qZWN0IGxvb2t1cCBib3VuZGFyeScgfTtcbn1cblxuLyoqXG4gKiBWYWxpZGF0ZXMgdGhhdCBhIGxvY2FsIGJpbiByZXNvbHZlcyB0byB0aGUgaW5zdGFsbGVkIGB2ZXJjZWxgIHBhY2thZ2UgYmluLlxuICovXG5hc3luYyBmdW5jdGlvbiBnZXRMb2NhbFZlcmNlbFBhY2thZ2VCaW4oXG4gIGNvbW1hbmQ6IHN0cmluZyxcbiAgbG9jYWxCaW5EaXJlY3Rvcnk6IHN0cmluZ1xuKTogUHJvbWlzZTxMb2NhbFZlcmNlbFBhY2thZ2VCaW5SZXN1bHQ+IHtcbiAgY29uc3QgY29tbWFuZEJhc2UgPSBnZXRDb21tYW5kQmFzZShjb21tYW5kKTtcbiAgY29uc3Qgbm9kZU1vZHVsZXNEaXJlY3RvcnkgPSBwYXRoLmRpcm5hbWUobG9jYWxCaW5EaXJlY3RvcnkpO1xuXG4gIGlmIChcbiAgICBjb21tYW5kQmFzZSAhPT0gJ3ZlcmNlbCcgfHxcbiAgICBwYXRoLmJhc2VuYW1lKG5vZGVNb2R1bGVzRGlyZWN0b3J5KSAhPT0gJ25vZGVfbW9kdWxlcydcbiAgKSB7XG4gICAgcmV0dXJuIHsgcmVhc29uOiAnbm90IGEgbG9jYWwgdmVyY2VsIGJpbicgfTtcbiAgfVxuXG4gIHRyeSB7XG4gICAgY29uc3QgbG9jYWxQYWNrYWdlID0gYXdhaXQgZ2V0TG9jYWxWZXJjZWxQYWNrYWdlKG5vZGVNb2R1bGVzRGlyZWN0b3J5KTtcblxuICAgIGlmICgncmVhc29uJyBpbiBsb2NhbFBhY2thZ2UpIHtcbiAgICAgIHJldHVybiBsb2NhbFBhY2thZ2U7XG4gICAgfVxuXG4gICAgY29uc3QgcGFja2FnZUpzb25SZXN1bHQgPSBhd2FpdCByZWFkTG9jYWxWZXJjZWxQYWNrYWdlSnNvbihcbiAgICAgIGxvY2FsUGFja2FnZS5yZWFsUGFja2FnZURpcmVjdG9yeVxuICAgICk7XG5cbiAgICBpZiAoJ3JlYXNvbicgaW4gcGFja2FnZUpzb25SZXN1bHQpIHtcbiAgICAgIHJldHVybiBwYWNrYWdlSnNvblJlc3VsdDtcbiAgICB9XG5cbiAgICBsb2NhbFBhY2thZ2UucGFja2FnZUpzb24gPSBwYWNrYWdlSnNvblJlc3VsdC5wYWNrYWdlSnNvbjtcblxuICAgIHJldHVybiBhd2FpdCBnZXREZWNsYXJlZExvY2FsVmVyY2VsUGFja2FnZUJpbihsb2NhbFBhY2thZ2UsIGNvbW1hbmRCYXNlKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcmVhc29uOiBgY291bGQgbm90IHZhbGlkYXRlIGxvY2FsIHZlcmNlbCBwYWNrYWdlOiAke2dldEVycm9yTWVzc2FnZShlcnJvcil9YCxcbiAgICB9O1xuICB9XG59XG5cbi8qKlxuICogUmVzb2x2ZXMgYW5kIHZhbGlkYXRlcyB0aGUgbG9jYWwgYHZlcmNlbGAgcGFja2FnZSBkaXJlY3RvcnkuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldExvY2FsVmVyY2VsUGFja2FnZShcbiAgbm9kZU1vZHVsZXNEaXJlY3Rvcnk6IHN0cmluZ1xuKTogUHJvbWlzZTxMb2NhbFZlcmNlbFBhY2thZ2UgfCB7IHJlYXNvbjogc3RyaW5nIH0+IHtcbiAgY29uc3QgcGFja2FnZURpcmVjdG9yeSA9IHBhdGguam9pbihub2RlTW9kdWxlc0RpcmVjdG9yeSwgJ3ZlcmNlbCcpO1xuICBjb25zdCByZWFsTm9kZU1vZHVsZXNEaXJlY3RvcnkgPSBhd2FpdCByZWFscGF0aChub2RlTW9kdWxlc0RpcmVjdG9yeSk7XG4gIGNvbnN0IHJlYWxQYWNrYWdlRGlyZWN0b3J5ID0gYXdhaXQgcmVhbHBhdGgocGFja2FnZURpcmVjdG9yeSk7XG5cbiAgaWYgKCFpc1N1YnBhdGgocmVhbE5vZGVNb2R1bGVzRGlyZWN0b3J5LCByZWFsUGFja2FnZURpcmVjdG9yeSkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcmVhc29uOiAnbG9jYWwgdmVyY2VsIHBhY2thZ2UgcmVzb2x2ZXMgb3V0c2lkZSBsb2NhbCBub2RlX21vZHVsZXMnLFxuICAgIH07XG4gIH1cblxuICBjb25zdCB1bnNhZmVQYWNrYWdlRGlyZWN0b3J5UmVhc29uID0gYXdhaXQgZ2V0VW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbihcbiAgICByZWFsTm9kZU1vZHVsZXNEaXJlY3RvcnksXG4gICAgcmVhbFBhY2thZ2VEaXJlY3RvcnlcbiAgKTtcblxuICBpZiAodW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbikge1xuICAgIHJldHVybiB7XG4gICAgICByZWFzb246IGBsb2NhbCB2ZXJjZWwgcGFja2FnZSBpcyB1bnNhZmU6ICR7dW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbn1gLFxuICAgIH07XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHJlYWxOb2RlTW9kdWxlc0RpcmVjdG9yeSxcbiAgICByZWFsUGFja2FnZURpcmVjdG9yeSxcbiAgICBwYWNrYWdlSnNvbjoge30sXG4gIH07XG59XG5cbi8qKlxuICogUmVhZHMgYW5kIHZhbGlkYXRlcyB0aGUgbG9jYWwgYHZlcmNlbGAgcGFja2FnZSBtZXRhZGF0YSBmaWxlLlxuICovXG5hc3luYyBmdW5jdGlvbiByZWFkTG9jYWxWZXJjZWxQYWNrYWdlSnNvbihcbiAgcmVhbFBhY2thZ2VEaXJlY3Rvcnk6IHN0cmluZ1xuKTogUHJvbWlzZTxcbiAgeyBwYWNrYWdlSnNvbjogeyBuYW1lPzogdW5rbm93bjsgYmluPzogdW5rbm93biB9IH0gfCB7IHJlYXNvbjogc3RyaW5nIH1cbj4ge1xuICBjb25zdCBwYWNrYWdlSnNvblBhdGggPSBwYXRoLmpvaW4ocmVhbFBhY2thZ2VEaXJlY3RvcnksICdwYWNrYWdlLmpzb24nKTtcbiAgY29uc3QgcmVhbFBhY2thZ2VKc29uUGF0aCA9IGF3YWl0IHJlYWxwYXRoKHBhY2thZ2VKc29uUGF0aCk7XG5cbiAgaWYgKCFpc1N1YnBhdGgocmVhbFBhY2thZ2VEaXJlY3RvcnksIHJlYWxQYWNrYWdlSnNvblBhdGgpKSB7XG4gICAgcmV0dXJuIHsgcmVhc29uOiAnbG9jYWwgdmVyY2VsIHBhY2thZ2UuanNvbiByZXNvbHZlcyBvdXRzaWRlIHBhY2thZ2UnIH07XG4gIH1cblxuICBjb25zdCB1bnNhZmVQYWNrYWdlSnNvblJlYXNvbiA9IGF3YWl0IGdldFVuc2FmZVBhY2thZ2VGaWxlUmVhc29uKFxuICAgIHJlYWxQYWNrYWdlRGlyZWN0b3J5LFxuICAgIHJlYWxQYWNrYWdlSnNvblBhdGhcbiAgKTtcblxuICBpZiAodW5zYWZlUGFja2FnZUpzb25SZWFzb24pIHtcbiAgICByZXR1cm4ge1xuICAgICAgcmVhc29uOiBgbG9jYWwgdmVyY2VsIHBhY2thZ2UuanNvbiBpcyB1bnNhZmU6ICR7dW5zYWZlUGFja2FnZUpzb25SZWFzb259YCxcbiAgICB9O1xuICB9XG5cbiAgY29uc3QgcGFja2FnZUpzb24gPSBKU09OLnBhcnNlKFxuICAgIGF3YWl0IHJlYWRGaWxlKHJlYWxQYWNrYWdlSnNvblBhdGgsICd1dGY4JylcbiAgKSBhcyB7XG4gICAgbmFtZT86IHVua25vd247XG4gICAgYmluPzogdW5rbm93bjtcbiAgfTtcblxuICBpZiAocGFja2FnZUpzb24ubmFtZSAhPT0gJ3ZlcmNlbCcpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcmVhc29uOiAnbG9jYWwgdmVyY2VsIHBhY2thZ2UuanNvbiBkb2VzIG5vdCBoYXZlIG5hbWUgXCJ2ZXJjZWxcIicsXG4gICAgfTtcbiAgfVxuXG4gIHJldHVybiB7IHBhY2thZ2VKc29uIH07XG59XG5cbi8qKlxuICogUmVzb2x2ZXMgYW5kIHZhbGlkYXRlcyB0aGUgYmluIGRlY2xhcmVkIGJ5IHRoZSBsb2NhbCBgdmVyY2VsYCBwYWNrYWdlLlxuICovXG5hc3luYyBmdW5jdGlvbiBnZXREZWNsYXJlZExvY2FsVmVyY2VsUGFja2FnZUJpbihcbiAgbG9jYWxQYWNrYWdlOiBMb2NhbFZlcmNlbFBhY2thZ2UsXG4gIGNvbW1hbmRCYXNlOiBzdHJpbmdcbik6IFByb21pc2U8TG9jYWxWZXJjZWxQYWNrYWdlQmluUmVzdWx0PiB7XG4gIGNvbnN0IHsgcGFja2FnZUpzb24sIHJlYWxOb2RlTW9kdWxlc0RpcmVjdG9yeSwgcmVhbFBhY2thZ2VEaXJlY3RvcnkgfSA9XG4gICAgbG9jYWxQYWNrYWdlO1xuXG4gIGNvbnN0IGJpblRhcmdldCA9IGdldFBhY2thZ2VCaW5UYXJnZXQocGFja2FnZUpzb24sIGNvbW1hbmRCYXNlKTtcblxuICBpZiAoIWJpblRhcmdldCkge1xuICAgIHJldHVybiB7IHJlYXNvbjogJ2xvY2FsIHZlcmNlbCBwYWNrYWdlIGRvZXMgbm90IGRlY2xhcmUgYmluLnZlcmNlbCcgfTtcbiAgfVxuXG4gIGNvbnN0IGRlY2xhcmVkQmluUGF0aCA9IHBhdGgucmVzb2x2ZShyZWFsUGFja2FnZURpcmVjdG9yeSwgYmluVGFyZ2V0KTtcbiAgY29uc3QgcmVhbERlY2xhcmVkQmluUGF0aCA9IGF3YWl0IHJlYWxwYXRoKGRlY2xhcmVkQmluUGF0aCk7XG5cbiAgaWYgKCFpc1N1YnBhdGgocmVhbFBhY2thZ2VEaXJlY3RvcnksIHJlYWxEZWNsYXJlZEJpblBhdGgpKSB7XG4gICAgcmV0dXJuIHsgcmVhc29uOiAnbG9jYWwgdmVyY2VsIHBhY2thZ2UgYmluIHJlc29sdmVzIG91dHNpZGUgcGFja2FnZScgfTtcbiAgfVxuXG4gIGNvbnN0IHVuc2FmZVBhY2thZ2VCaW5SZWFzb24gPSBhd2FpdCBnZXRVbnNhZmVQYWNrYWdlQmluUmVhc29uKFxuICAgIHJlYWxOb2RlTW9kdWxlc0RpcmVjdG9yeSxcbiAgICByZWFsUGFja2FnZURpcmVjdG9yeSxcbiAgICByZWFsRGVjbGFyZWRCaW5QYXRoXG4gICk7XG5cbiAgaWYgKHVuc2FmZVBhY2thZ2VCaW5SZWFzb24pIHtcbiAgICByZXR1cm4ge1xuICAgICAgcmVhc29uOiBgbG9jYWwgdmVyY2VsIHBhY2thZ2UgYmluIGlzIHVuc2FmZTogJHt1bnNhZmVQYWNrYWdlQmluUmVhc29ufWAsXG4gICAgfTtcbiAgfVxuXG4gIGlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSAnd2luMzInICYmICFpc05vZGVTY3JpcHQocmVhbERlY2xhcmVkQmluUGF0aCkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgYWNjZXNzKHJlYWxEZWNsYXJlZEJpblBhdGgsIGNvbnN0YW50cy5GX09LIHwgY29uc3RhbnRzLlhfT0spO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICByZWFzb246IGBsb2NhbCB2ZXJjZWwgcGFja2FnZSBiaW4gaXMgbm90IGV4ZWN1dGFibGU6ICR7Z2V0RXJyb3JNZXNzYWdlKGVycm9yKX1gLFxuICAgICAgfTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4geyBiaW5QYXRoOiByZWFsRGVjbGFyZWRCaW5QYXRoIH07XG59XG5cbi8qKlxuICogUmVhZHMgdGhlIGRlY2xhcmVkIGJpbiB0YXJnZXQgZm9yIHRoZSByZXF1ZXN0ZWQgY29tbWFuZCBmcm9tIHBhY2thZ2UgZGF0YS5cbiAqL1xuZnVuY3Rpb24gZ2V0UGFja2FnZUJpblRhcmdldChcbiAgcGFja2FnZUpzb246IHsgYmluPzogdW5rbm93biB9LFxuICBjb21tYW5kOiBzdHJpbmdcbik6IHN0cmluZyB8IG51bGwge1xuICBjb25zdCBiaW4gPSBwYWNrYWdlSnNvbi5iaW47XG5cbiAgaWYgKHR5cGVvZiBiaW4gPT09ICdzdHJpbmcnKSB7XG4gICAgcmV0dXJuIGNvbW1hbmQgPT09ICd2ZXJjZWwnID8gYmluIDogbnVsbDtcbiAgfVxuXG4gIGlmIChiaW4gJiYgdHlwZW9mIGJpbiA9PT0gJ29iamVjdCcpIHtcbiAgICBjb25zdCB0YXJnZXQgPSAoYmluIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVtjb21tYW5kXTtcblxuICAgIGlmICh0eXBlb2YgdGFyZ2V0ID09PSAnc3RyaW5nJykge1xuICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuLyoqXG4gKiBCdWlsZHMgdGhlIGNhY2hlIGtleSBmb3IgYSBsb29rdXAgcm9vdGVkIGF0IGBjd2RgIGFuZCBhIFBBVEggdmFsdWUuXG4gKi9cbmZ1bmN0aW9uIGdldENsaUludm9jYXRpb25DYWNoZUtleShcbiAgY3dkOiBzdHJpbmcsXG4gIHBhdGhWYWx1ZTogc3RyaW5nLFxuICBsb2NhbEJpbjogYm9vbGVhblxuKTogc3RyaW5nIHtcbiAgcmV0dXJuIGAke2N3ZH1cXDAke3BhdGhWYWx1ZX1cXDAke2xvY2FsQmluID8gJ2xvY2FsLWJpbicgOiAncGF0aC1vbmx5J31gO1xufVxuIiwgImltcG9ydCBwYXRoIGZyb20gJ25vZGU6cGF0aCc7XG5pbXBvcnQgZXhlY2EgZnJvbSAnZXhlY2EnO1xuaW1wb3J0IHsgZ2V0RW52UGF0aCwgcHJlcGVuZFBhdGhFbnRyaWVzLCBzZXRFbnZQYXRoIH0gZnJvbSAnLi9lbnZwYXRoJztcbmltcG9ydCB7XG4gIGFzc2VydFZhbGlkQ3dkLFxuICBnZXRDbGlOb3RGb3VuZE1lc3NhZ2UsXG4gIHRvVmVyY2VsQ2xpRXJyb3IsXG4gIFZlcmNlbENsaUVycm9yLFxufSBmcm9tICcuL2Vycm9ycyc7XG5pbXBvcnQge1xuICBjbGVhckNhY2hlZENsaUludm9jYXRpb24sXG4gIGdldExvY2FsQmluU2VhcmNoLFxuICByZXNvbHZlQ2FjaGVkQ2xpSW52b2NhdGlvbixcbiAgc3RyaXBDaGVja291dFBhdGhFbnRyaWVzLFxuICB0b1ZlcmNlbENsaUludm9jYXRpb24sXG59IGZyb20gJy4vbG9va3VwJztcbmltcG9ydCB0eXBlIHtcbiAgRXhlY1ZlcmNlbENsaU9wdGlvbnMsXG4gIEV4ZWNWZXJjZWxDbGlSZXN1bHQsXG4gIFZlcmNlbENsaUludm9jYXRpb24sXG59IGZyb20gJy4vdHlwZXMnO1xuXG4vKipcbiAqIEV4ZWNhIG9wdGlvbiBzdWJzZXQgZXh0ZW5kZWQgZm9yIHJ1bnRpbWUgb3B0aW9ucyBtaXNzaW5nIGZyb20gaXRzIHY1IHR5cGVzLlxuICovXG50eXBlIEV4ZWNhT3B0aW9ucyA9IGV4ZWNhLk9wdGlvbnMgJiB7XG4gIHNpZ25hbD86IEFib3J0U2lnbmFsO1xuICB3aW5kb3dzSGlkZT86IGJvb2xlYW47XG59O1xuXG4vKipcbiAqIFJlc29sdmVzIGFuZCBleGVjdXRlcyB0aGUgVmVyY2VsIENMSSB3aXRoIHRoZSBwcm92aWRlZCBhcmd1bWVudHMuXG4gKlxuICogVGhlIGV4ZWN1dGlvbiBlbnZpcm9ubWVudCBpcyBhZGp1c3RlZCBzbyBsb2NhbCBgbm9kZV9tb2R1bGVzLy5iaW5gXG4gKiBkaXJlY3RvcmllcyBhbmQgdGhlIGN1cnJlbnQgTm9kZSBleGVjdXRhYmxlIHJlbWFpbiBhdmFpbGFibGUgZXZlbiB3aGVuIGFcbiAqIGNhbGxlciBwYXNzZXMgYSBzYW5pdGl6ZWQgYFBBVEhgLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZXhlY1ZlcmNlbENsaShcbiAgYXJnczogc3RyaW5nW10sXG4gIG9wdGlvbnM6IEV4ZWNWZXJjZWxDbGlPcHRpb25zID0ge31cbik6IFByb21pc2U8RXhlY1ZlcmNlbENsaVJlc3VsdD4ge1xuICBjb25zdCBjd2QgPSBwYXRoLnJlc29sdmUob3B0aW9ucy5jd2QgPz8gcHJvY2Vzcy5jd2QoKSk7XG4gIGF3YWl0IGFzc2VydFZhbGlkQ3dkKGN3ZCk7XG4gIGNvbnN0IGVudiA9IG1lcmdlRXhlY0VudihvcHRpb25zLmVudik7XG4gIGNvbnN0IHBhdGhWYWx1ZSA9IGdldEVudlBhdGgoZW52KTtcbiAgY29uc3QgbG9jYWxCaW4gPSBvcHRpb25zLmxvY2FsQmluICE9PSBmYWxzZTtcblxuICB0cnkge1xuICAgIHJldHVybiBhd2FpdCBleGVjUmVzb2x2ZWRWZXJjZWxDbGkoXG4gICAgICBhcmdzLFxuICAgICAgb3B0aW9ucyxcbiAgICAgIGN3ZCxcbiAgICAgIGVudixcbiAgICAgIHBhdGhWYWx1ZSxcbiAgICAgIGxvY2FsQmluXG4gICAgKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBpZiAoXG4gICAgICBlcnJvciBpbnN0YW5jZW9mIFZlcmNlbENsaUVycm9yICYmXG4gICAgICBlcnJvci5jb2RlID09PSAnVkVSQ0VMX0NMSV9OT1RfRk9VTkQnXG4gICAgKSB7XG4gICAgICBjbGVhckNhY2hlZENsaUludm9jYXRpb24oY3dkLCBwYXRoVmFsdWUsIGxvY2FsQmluKTtcbiAgICAgIHJldHVybiBhd2FpdCBleGVjUmVzb2x2ZWRWZXJjZWxDbGkoXG4gICAgICAgIGFyZ3MsXG4gICAgICAgIG9wdGlvbnMsXG4gICAgICAgIGN3ZCxcbiAgICAgICAgZW52LFxuICAgICAgICBwYXRoVmFsdWUsXG4gICAgICAgIGxvY2FsQmluXG4gICAgICApO1xuICAgIH1cblxuICAgIHRocm93IGVycm9yO1xuICB9XG59XG5cbi8qKlxuICogUmVzb2x2ZXMgb25lIENMSSBpbnZvY2F0aW9uIGFuZCBleGVjdXRlcyBpdCBvbmNlLlxuICovXG5hc3luYyBmdW5jdGlvbiBleGVjUmVzb2x2ZWRWZXJjZWxDbGkoXG4gIGFyZ3M6IHN0cmluZ1tdLFxuICBvcHRpb25zOiBFeGVjVmVyY2VsQ2xpT3B0aW9ucyxcbiAgY3dkOiBzdHJpbmcsXG4gIGVudjogTm9kZUpTLlByb2Nlc3NFbnYsXG4gIHBhdGhWYWx1ZTogc3RyaW5nLFxuICBsb2NhbEJpbjogYm9vbGVhblxuKTogUHJvbWlzZTxFeGVjVmVyY2VsQ2xpUmVzdWx0PiB7XG4gIGNvbnN0IGludm9jYXRpb24gPSBhd2FpdCByZXNvbHZlSW52b2NhdGlvbk9yVGhyb3coY3dkLCBwYXRoVmFsdWUsIGxvY2FsQmluKTtcblxuICB0cnkge1xuICAgIGNvbnN0IGV4ZWNhT3B0aW9uczogRXhlY2FPcHRpb25zID0ge1xuICAgICAgaW5wdXQ6IG9wdGlvbnMuaW5wdXQsXG4gICAgICBzdGRpbzogb3B0aW9ucy5zdGRpbyxcbiAgICAgIHN0ZGluOiBvcHRpb25zLnN0ZGluLFxuICAgICAgc3Rkb3V0OiBvcHRpb25zLnN0ZG91dCxcbiAgICAgIHN0ZGVycjogb3B0aW9ucy5zdGRlcnIsXG4gICAgICB0aW1lb3V0OiBvcHRpb25zLnRpbWVvdXQsXG4gICAgICBjd2QsXG4gICAgICBlbnY6IGF3YWl0IGJ1aWxkQ2hpbGRFbnZQYXRoKGN3ZCwgZW52LCBsb2NhbEJpbiksXG4gICAgICB3aW5kb3dzSGlkZTogdHJ1ZSxcbiAgICB9O1xuXG4gICAgaWYgKG9wdGlvbnMuc2lnbmFsKSB7XG4gICAgICBleGVjYU9wdGlvbnMuc2lnbmFsID0gb3B0aW9ucy5zaWduYWw7XG4gICAgfVxuXG4gICAgY29uc3QgeyBzdGRvdXQsIHN0ZGVyciB9ID0gYXdhaXQgZXhlY2EoXG4gICAgICBpbnZvY2F0aW9uLmNvbW1hbmQsXG4gICAgICBbLi4uaW52b2NhdGlvbi5jb21tYW5kQXJncywgLi4uYXJnc10sXG4gICAgICBleGVjYU9wdGlvbnNcbiAgICApO1xuXG4gICAgcmV0dXJuIHsgc3Rkb3V0LCBzdGRlcnIsIGludm9jYXRpb24gfTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICB0aHJvdyB0b1ZlcmNlbENsaUVycm9yKGludm9jYXRpb24sIGVycm9yKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlc29sdmVzIHRoZSBjYWNoZWQgQ0xJIGludm9jYXRpb24gb3IgdGhyb3dzIHdpdGggcmVzb2x1dGlvbiBkaWFnbm9zdGljcy5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUludm9jYXRpb25PclRocm93KFxuICBjd2Q6IHN0cmluZyxcbiAgcGF0aFZhbHVlOiBzdHJpbmcsXG4gIGxvY2FsQmluOiBib29sZWFuXG4pOiBQcm9taXNlPFZlcmNlbENsaUludm9jYXRpb24+IHtcbiAgY29uc3QgcmVzb2x1dGlvbiA9IGF3YWl0IHJlc29sdmVDYWNoZWRDbGlJbnZvY2F0aW9uKGN3ZCwgcGF0aFZhbHVlLCBsb2NhbEJpbik7XG5cbiAgaWYgKCFyZXNvbHV0aW9uLmZvdW5kKSB7XG4gICAgdGhyb3cgbmV3IFZlcmNlbENsaUVycm9yKHtcbiAgICAgIGNvZGU6ICdWRVJDRUxfQ0xJX05PVF9GT1VORCcsXG4gICAgICBtZXNzYWdlOiBnZXRDbGlOb3RGb3VuZE1lc3NhZ2UocmVzb2x1dGlvbi5kaWFnbm9zdGljcyksXG4gICAgfSk7XG4gIH1cblxuICByZXR1cm4gdG9WZXJjZWxDbGlJbnZvY2F0aW9uKHJlc29sdXRpb24pO1xufVxuXG4vKipcbiAqIE1lcmdlcyBhIGNhbGxlci1wcm92aWRlZCBlbnZpcm9ubWVudCBvdmVyIHRoZSBjdXJyZW50IHByb2Nlc3MgZW52aXJvbm1lbnQuXG4gKi9cbmZ1bmN0aW9uIG1lcmdlRXhlY0VudihlbnY/OiBOb2RlSlMuUHJvY2Vzc0Vudik6IE5vZGVKUy5Qcm9jZXNzRW52IHtcbiAgaWYgKCFlbnYpIHtcbiAgICByZXR1cm4gcHJvY2Vzcy5lbnY7XG4gIH1cblxuICByZXR1cm4geyAuLi5wcm9jZXNzLmVudiwgLi4uZW52IH07XG59XG5cbi8qKlxuICogQnVpbGRzIHRoZSBjaGlsZCBlbnZpcm9ubWVudCB3aXRoIHRoZSBOb2RlIGV4ZWN1dGFibGUgZGlyZWN0b3J5IG9uIFBBVEguXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGJ1aWxkQ2hpbGRFbnZQYXRoKFxuICBjd2Q6IHN0cmluZyxcbiAgZW52OiBOb2RlSlMuUHJvY2Vzc0VudiA9IHByb2Nlc3MuZW52LFxuICBsb2NhbEJpbiA9IHRydWVcbik6IFByb21pc2U8Tm9kZUpTLlByb2Nlc3NFbnY+IHtcbiAgY29uc3QgbG9jYWxQYXRoID0gYXdhaXQgYnVpbGRDaGlsZFBhdGhWYWx1ZShjd2QsIGdldEVudlBhdGgoZW52KSwgbG9jYWxCaW4pO1xuXG4gIHJldHVybiBzZXRFbnZQYXRoKFxuICAgIGVudixcbiAgICBwcmVwZW5kUGF0aEVudHJpZXMobG9jYWxQYXRoLCBbcGF0aC5kaXJuYW1lKHByb2Nlc3MuZXhlY1BhdGgpXSlcbiAgKTtcbn1cblxuLyoqXG4gKiBQcmVwZW5kcyB0cnVzdGVkIGxvY2FsIGJpbnMgb3IgcmVtb3ZlcyBjaGVja291dCBlbnRyaWVzIGZyb20gYSBQQVRIIHZhbHVlLlxuICovXG5hc3luYyBmdW5jdGlvbiBidWlsZENoaWxkUGF0aFZhbHVlKFxuICBjd2Q6IHN0cmluZyxcbiAgcGF0aFZhbHVlID0gJycsXG4gIGxvY2FsQmluID0gdHJ1ZVxuKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgY29uc3QgbG9jYWxCaW5TZWFyY2ggPSBhd2FpdCBnZXRMb2NhbEJpblNlYXJjaChjd2QpO1xuXG4gIGlmIChsb2NhbEJpbikge1xuICAgIHJldHVybiBwcmVwZW5kUGF0aEVudHJpZXMocGF0aFZhbHVlLCBsb2NhbEJpblNlYXJjaC5kaXJlY3Rvcmllcyk7XG4gIH1cblxuICBjb25zdCBzdHJpcHBlZCA9IGF3YWl0IHN0cmlwQ2hlY2tvdXRQYXRoRW50cmllcyhcbiAgICBjd2QsXG4gICAgcGF0aFZhbHVlLFxuICAgIGxvY2FsQmluU2VhcmNoLmRpYWdub3N0aWNzXG4gICk7XG5cbiAgcmV0dXJuIHN0cmlwcGVkLnBhdGhWYWx1ZTtcbn1cbiIsICJleHBvcnQgeyBWZXJjZWxDbGlFcnJvciB9IGZyb20gJy4vZXJyb3JzJztcbmV4cG9ydCB7IGV4ZWNWZXJjZWxDbGkgfSBmcm9tICcuL2V4ZWMnO1xuZXhwb3J0IHsgY2xlYXJWZXJjZWxDbGlMb29rdXBDYWNoZSwgZmluZFZlcmNlbENsaSB9IGZyb20gJy4vbG9va3VwJztcbmV4cG9ydCB0eXBlIHtcbiAgRXhlY1ZlcmNlbENsaU9wdGlvbnMsXG4gIEV4ZWNWZXJjZWxDbGlSZXN1bHQsXG4gIEZpbmRWZXJjZWxDbGlPcHRpb25zLFxuICBWZXJjZWxDbGlFcnJvckNvZGUsXG4gIFZlcmNlbENsaUludm9jYXRpb24sXG59IGZyb20gJy4vdHlwZXMnO1xuIiwgIi8qIGVzbGludC1lbnYgZXM2LCBub2RlICovXG4vLyAjIHNwZWxsLWNoZWNrZXI6aWdub3JlIEhvbWVEcml2ZSBIb21lUGF0aCBMb2NhbEFwcERhdGEgVXNlclByb2ZpbGUgV2luRGlyXG4ndXNlIHN0cmljdCc7XG5cbmNvbnN0IG9zID0gcmVxdWlyZSgnb3MnKTtcbmNvbnN0IHBhdGhzID0gcmVxdWlyZSgncGF0aCcpO1xuXG5jb25zdCBpc1dpbk9TID0gL153aW4vaS50ZXN0KHByb2Nlc3MucGxhdGZvcm0pO1xuXG5mdW5jdGlvbiBub3JtYWxpemVfcGF0aChwYXRoKSB7XG5cdHJldHVybiBwYXRocy5ub3JtYWxpemUocGF0aHMuam9pbihwYXRoLCAnLicpKTtcbn1cblxuY29uc3QgYmFzZSA9ICgpID0+IHtcblx0Y29uc3QgeyBlbnYgfSA9IHByb2Nlc3M7XG5cblx0Y29uc3Qgb2JqZWN0ID0ge307XG5cblx0b2JqZWN0LmhvbWUgPSAoKSA9PiBub3JtYWxpemVfcGF0aChvcy5ob21lZGlyID8gb3MuaG9tZWRpcigpIDogZW52LkhPTUUpO1xuXG5cdG9iamVjdC50ZW1wID0gKCkgPT4gbm9ybWFsaXplX3BhdGgob3MudG1wZGlyID8gb3MudG1wZGlyKCkgOiBlbnYuVE1QRElSIHx8IGVudi5URU1QIHx8IGVudi5UTVApO1xuXG5cdHJldHVybiBvYmplY3Q7XG59O1xuXG5jb25zdCB3aW5kb3dzID0gKCkgPT4ge1xuXHRjb25zdCB7IGVudiB9ID0gcHJvY2VzcztcblxuXHRjb25zdCBvYmplY3QgPSB7fTtcblxuXHRvYmplY3QuaG9tZSA9ICgpID0+XG5cdFx0bm9ybWFsaXplX3BhdGgoXG5cdFx0XHRvcy5ob21lZGlyXG5cdFx0XHRcdD8gb3MuaG9tZWRpcigpXG5cdFx0XHRcdDogZW52LlVTRVJQUk9GSUxFIHx8IHBhdGhzLmpvaW4oZW52LkhPTUVEUklWRSwgZW52LkhPTUVQQVRIKSB8fCBlbnYuSE9NRVxuXHRcdCk7XG5cblx0b2JqZWN0LnRlbXAgPSAoKSA9PlxuXHRcdG5vcm1hbGl6ZV9wYXRoKFxuXHRcdFx0b3MudG1wZGlyXG5cdFx0XHRcdD8gb3MudG1wZGlyKClcblx0XHRcdFx0OiBlbnYuVEVNUCB8fFxuXHRcdFx0XHRcdFx0ZW52LlRNUCB8fFxuXHRcdFx0XHRcdFx0cGF0aHMuam9pbihlbnYuTE9DQUxBUFBEQVRBIHx8IGVudi5TeXN0ZW1Sb290IHx8IGVudi53aW5kaXIsICdUZW1wJylcblx0XHQpO1xuXG5cdHJldHVybiBvYmplY3Q7XG59O1xuXG5jbGFzcyBfT1NQYXRocyB7XG5cdGNvbnN0cnVjdG9yKCkge1xuXHRcdGNvbnN0IE9TUGF0aHMgPSBmdW5jdGlvbiAoKSB7XG5cdFx0XHRyZXR1cm4gbmV3IF9PU1BhdGhzKCk7XG5cdFx0fTtcblxuXHRcdHRoaXMuX2ZuID0gT1NQYXRocztcblxuXHRcdC8vIENvbm5lY3QgdG8gcGxhdGZvcm0tc3BlY2lmaWMgQVBJIGZ1bmN0aW9ucyBieSBleHRlbnNpb25cblx0XHRjb25zdCBleHRlbnNpb24gPSBpc1dpbk9TID8gd2luZG93cygpIDogYmFzZSgpO1xuXHRcdE9iamVjdC5rZXlzKGV4dGVuc2lvbikuZm9yRWFjaCgoa2V5KSA9PiB7XG5cdFx0XHR0aGlzLl9mbltrZXldID0gZXh0ZW5zaW9uW2tleV07XG5cdFx0fSk7XG5cblx0XHRyZXR1cm4gdGhpcy5fZm47XG5cdH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSBuZXcgX09TUGF0aHMoKTtcbiIsICIvLyAjIHNwZWxsLWNoZWNrZXI6aWdub3JlIG1hY29zIEFQUERBVEEgTE9DQUxBUFBEQVRBXG4vKiBlc2xpbnQtZW52IGVzNiwgbm9kZSAqL1xuJ3VzZSBzdHJpY3QnO1xuXG5jb25zdCBwYXRoID0gcmVxdWlyZSgncGF0aCcpO1xuXG5jb25zdCBvc1BhdGhzID0gcmVxdWlyZSgnb3MtcGF0aHMnKTtcblxuLy8gWERHIHJlZmVyZW5jZXNcbi8vICMgcmVmOiA8aHR0cHM6Ly9zcGVjaWZpY2F0aW9ucy5mcmVlZGVza3RvcC5vcmcvYmFzZWRpci1zcGVjL2Jhc2VkaXItc3BlYy1sYXRlc3QuaHRtbD4gQEAgPGh0dHBzOi8vYXJjaGl2ZS5pcy9hQWh0dz5cbi8vICMgcmVmOiA8aHR0cHM6Ly9zcGVjaWZpY2F0aW9ucy5mcmVlZGVza3RvcC5vcmcvYmFzZWRpci1zcGVjL2xhdGVzdC9hcjAxczAzLmh0bWw+IEBAIDxodHRwczovL2FyY2hpdmUuaXMvN04wVE4+XG4vLyAjIHJlZjogPGh0dHBzOi8vd2lraS5hcmNobGludXgub3JnL2luZGV4LnBocC9YREdfQmFzZV9EaXJlY3Rvcnk+IEBAIDxodHRwczovL2FyY2hpdmUuaXMvVmRPOW4+XG4vLyAjIHJlZjogPGh0dHBzOi8vd2lraS5kZWJpYW4ub3JnL1hER0Jhc2VEaXJlY3RvcnlTcGVjaWZpY2F0aW9uI3N0YXRlPiBAQCA8aHR0cDovL2FyY2hpdmUuaXMvcGFoSWQ+XG4vLyAjIHJlZjogPGh0dHBzOi8vcGxvdW0ubmV0LzIwNy1tb2RpZnkteW91ci1hcHBsaWNhdGlvbi10by11c2UteGRnLWZvbGRlcnM+IEBAIDxodHRwczovL2FyY2hpdmUuaXMvZjQzR2s+XG5cbmNvbnN0IGxpbnV4ID0gKCkgPT4ge1xuXHRjb25zdCBvYmplY3QgPSB7fTtcblxuXHRvYmplY3QuY2FjaGUgPSAoKSA9PlxuXHRcdHByb2Nlc3MuZW52LlhER19DQUNIRV9IT01FIHx8IHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJy5jYWNoZScpO1xuXHRvYmplY3QuY29uZmlnID0gKCkgPT5cblx0XHRwcm9jZXNzLmVudi5YREdfQ09ORklHX0hPTUUgfHwgcGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnLmNvbmZpZycpO1xuXHRvYmplY3QuZGF0YSA9ICgpID0+XG5cdFx0cHJvY2Vzcy5lbnYuWERHX0RBVEFfSE9NRSB8fCBwYXRoLmpvaW4ob3NQYXRocy5ob21lKCkgfHwgb3NQYXRocy50ZW1wKCksICcubG9jYWwnLCAnc2hhcmUnKTtcblx0b2JqZWN0LnJ1bnRpbWUgPSAoKSA9PiBwcm9jZXNzLmVudi5YREdfUlVOVElNRV9ESVIgfHwgdW5kZWZpbmVkO1xuXHRvYmplY3Quc3RhdGUgPSAoKSA9PlxuXHRcdHByb2Nlc3MuZW52LlhER19TVEFURV9IT01FIHx8IHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJy5sb2NhbCcsICdzdGF0ZScpO1xuXG5cdHJldHVybiBvYmplY3Q7XG59O1xuXG5jb25zdCBtYWNvcyA9ICgpID0+IHtcblx0Y29uc3Qgb2JqZWN0ID0ge307XG5cblx0b2JqZWN0LmNhY2hlID0gKCkgPT5cblx0XHRwcm9jZXNzLmVudi5YREdfQ0FDSEVfSE9NRSB8fFxuXHRcdHBhdGguam9pbihwYXRoLmpvaW4ob3NQYXRocy5ob21lKCkgfHwgb3NQYXRocy50ZW1wKCksICdMaWJyYXJ5JyksICdDYWNoZXMnKTtcblx0b2JqZWN0LmNvbmZpZyA9ICgpID0+XG5cdFx0cHJvY2Vzcy5lbnYuWERHX0NPTkZJR19IT01FIHx8XG5cdFx0cGF0aC5qb2luKHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJ0xpYnJhcnknKSwgJ1ByZWZlcmVuY2VzJyk7XG5cdG9iamVjdC5kYXRhID0gKCkgPT5cblx0XHRwcm9jZXNzLmVudi5YREdfREFUQV9IT01FIHx8XG5cdFx0cGF0aC5qb2luKHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJ0xpYnJhcnknKSwgJ0FwcGxpY2F0aW9uIFN1cHBvcnQnKTtcblx0b2JqZWN0LnJ1bnRpbWUgPSAoKSA9PiBwcm9jZXNzLmVudi5YREdfUlVOVElNRV9ESVIgfHwgdW5kZWZpbmVkO1xuXHRvYmplY3Quc3RhdGUgPSAoKSA9PlxuXHRcdHByb2Nlc3MuZW52LlhER19TVEFURV9IT01FIHx8XG5cdFx0cGF0aC5qb2luKHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJ0xpYnJhcnknKSwgJ1N0YXRlJyk7XG5cblx0cmV0dXJuIG9iamVjdDtcbn07XG5cbmNvbnN0IHdpbmRvd3MgPSAoKSA9PiB7XG5cdGNvbnN0IG9iamVjdCA9IHt9O1xuXHQvLyAjIHJlZjogPGh0dHBzOi8vd3d3LnRoZXdpbmRvd3NjbHViLmNvbS9sb2NhbC1sb2NhbG5vdy1yb2FtaW5nLWZvbGRlcnMtd2luZG93cy0xMD4gQEAgPGh0dHA6Ly9hcmNoaXZlLmlzL3RERVBsPlxuXHQvLyBMb2NhdGlvbnMgZm9yIGNhY2hlL2NvbmZpZy9kYXRhL3N0YXRlIGFyZSBpbnZlbnRlZCAoV2luZG93cyBkb2Vzbid0IGhhdmUgYSBwb3B1bGFyIGNvbnZlbnRpb24pXG5cblx0b2JqZWN0LmNhY2hlID0gKCkgPT4ge1xuXHRcdGNvbnN0IGxvY2FsQXBwRGF0YSA9XG5cdFx0XHRwcm9jZXNzLmVudi5MT0NBTEFQUERBVEEgfHwgcGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnQXBwRGF0YScsICdMb2NhbCcpOyAvLyBcIkFwcERhdGEvTG9jYWxcIiBjb250YWlucyBsb2NhbC1tYWNoaW5lLW9ubHkgdXNlciBkYXRhXG5cdFx0cmV0dXJuIHByb2Nlc3MuZW52LlhER19DQUNIRV9IT01FIHx8IHBhdGguam9pbihsb2NhbEFwcERhdGEsICd4ZGcuY2FjaGUnKTtcblx0fTtcblxuXHRvYmplY3QuY29uZmlnID0gKCkgPT4ge1xuXHRcdGNvbnN0IGFwcERhdGEgPVxuXHRcdFx0cHJvY2Vzcy5lbnYuQVBQREFUQSB8fCBwYXRoLmpvaW4ob3NQYXRocy5ob21lKCkgfHwgb3NQYXRocy50ZW1wKCksICdBcHBEYXRhJywgJ1JvYW1pbmcnKTsgLy8gXCJBcHBEYXRhL1JvYW1pbmdcIiBjb250YWlucyBkYXRhIHdoaWNoIG1heSBmb2xsb3cgdXNlciBiZXR3ZWVuIG1hY2hpbmVzXG5cdFx0cmV0dXJuIHByb2Nlc3MuZW52LlhER19DT05GSUdfSE9NRSB8fCBwYXRoLmpvaW4oYXBwRGF0YSwgJ3hkZy5jb25maWcnKTtcblx0fTtcblxuXHRvYmplY3QuZGF0YSA9ICgpID0+IHtcblx0XHRjb25zdCBhcHBEYXRhID1cblx0XHRcdHByb2Nlc3MuZW52LkFQUERBVEEgfHwgcGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnQXBwRGF0YScsICdSb2FtaW5nJyk7IC8vIFwiQXBwRGF0YS9Sb2FtaW5nXCIgY29udGFpbnMgZGF0YSB3aGljaCBtYXkgZm9sbG93IHVzZXIgYmV0d2VlbiBtYWNoaW5lc1xuXHRcdHJldHVybiBwcm9jZXNzLmVudi5YREdfREFUQV9IT01FIHx8IHBhdGguam9pbihhcHBEYXRhLCAneGRnLmRhdGEnKTtcblx0fTtcblxuXHRvYmplY3QucnVudGltZSA9ICgpID0+IHByb2Nlc3MuZW52LlhER19SVU5USU1FX0RJUiB8fCB1bmRlZmluZWQ7XG5cblx0b2JqZWN0LnN0YXRlID0gKCkgPT4ge1xuXHRcdGNvbnN0IGxvY2FsQXBwRGF0YSA9XG5cdFx0XHRwcm9jZXNzLmVudi5MT0NBTEFQUERBVEEgfHwgcGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnQXBwRGF0YScsICdMb2NhbCcpOyAvLyBcIkFwcERhdGEvTG9jYWxcIiBjb250YWlucyBsb2NhbC1tYWNoaW5lLW9ubHkgdXNlciBkYXRhXG5cdFx0cmV0dXJuIHByb2Nlc3MuZW52LlhER19TVEFURV9IT01FIHx8IHBhdGguam9pbihsb2NhbEFwcERhdGEsICd4ZGcuc3RhdGUnKTtcblx0fTtcblxuXHRyZXR1cm4gb2JqZWN0O1xufTtcblxuY29uc3QgX1hER1BvcnRhYmxlID0gKCkgPT4ge1xuXHRjb25zdCBYREdQb3J0YWJsZSA9IGZ1bmN0aW9uICgpIHtcblx0XHRyZXR1cm4gX1hER1BvcnRhYmxlKCk7XG5cdH07XG5cblx0bGV0IGV4dGVuc2lvbiA9IHt9O1xuXHRpZiAoL15kYXJ3aW4kL2kudGVzdChwcm9jZXNzLnBsYXRmb3JtKSkge1xuXHRcdGV4dGVuc2lvbiA9IG1hY29zKCk7XG5cdH0gZWxzZSBpZiAoL153aW4vaS50ZXN0KHByb2Nlc3MucGxhdGZvcm0pKSB7XG5cdFx0ZXh0ZW5zaW9uID0gd2luZG93cygpO1xuXHR9IGVsc2Uge1xuXHRcdGV4dGVuc2lvbiA9IGxpbnV4KCk7XG5cdH1cblxuXHRleHRlbnNpb24uY29uZmlnRGlycyA9ICgpID0+IHtcblx0XHRjb25zdCBkaXJzID0gW107XG5cdFx0ZGlycy5wdXNoKGV4dGVuc2lvbi5jb25maWcoKSk7XG5cdFx0aWYgKHByb2Nlc3MuZW52LlhER19DT05GSUdfRElSUykge1xuXHRcdFx0ZGlycy5wdXNoKC4uLnByb2Nlc3MuZW52LlhER19DT05GSUdfRElSUy5zcGxpdChwYXRoLmRlbGltaXRlcikpO1xuXHRcdH1cblxuXHRcdHJldHVybiBkaXJzO1xuXHR9O1xuXG5cdGV4dGVuc2lvbi5kYXRhRGlycyA9ICgpID0+IHtcblx0XHRjb25zdCBkaXJzID0gW107XG5cdFx0ZGlycy5wdXNoKGV4dGVuc2lvbi5kYXRhKCkpO1xuXHRcdGlmIChwcm9jZXNzLmVudi5YREdfREFUQV9ESVJTKSB7XG5cdFx0XHRkaXJzLnB1c2goLi4ucHJvY2Vzcy5lbnYuWERHX0RBVEFfRElSUy5zcGxpdChwYXRoLmRlbGltaXRlcikpO1xuXHRcdH1cblxuXHRcdHJldHVybiBkaXJzO1xuXHR9O1xuXG5cdE9iamVjdC5rZXlzKGV4dGVuc2lvbikuZm9yRWFjaCgoa2V5KSA9PiB7XG5cdFx0WERHUG9ydGFibGVba2V5XSA9IGV4dGVuc2lvbltrZXldO1xuXHR9KTtcblxuXHRyZXR1cm4gWERHUG9ydGFibGU7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IF9YREdQb3J0YWJsZSgpO1xuIiwgIi8vICMgc3BlbGwtY2hlY2tlcjppZ25vcmUgbWFjb3MgQVBQREFUQSBMT0NBTEFQUERBVEFcbi8qIGVzbGludC1lbnYgZXM2LCBub2RlICovXG4ndXNlIHN0cmljdCc7XG5cbmNvbnN0IHBhdGggPSByZXF1aXJlKCdwYXRoJyk7XG5jb25zdCBvcyA9IHJlcXVpcmUoJ29zJyk7XG5jb25zdCB4ZGcgPSByZXF1aXJlKCd4ZGctcG9ydGFibGUnKTtcblxuY29uc3QgaXNXaW5PUyA9IC9ed2luL2kudGVzdChwcm9jZXNzLnBsYXRmb3JtKTtcblxuZnVuY3Rpb24gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpIHtcblx0b3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG5cdGlmICh0eXBlb2Ygb3B0aW9ucyAhPT0gJ29iamVjdCcpIHtcblx0XHRvcHRpb25zID0ge2lzb2xhdGVkOiBvcHRpb25zfTtcblx0fVxuXG5cdG9wdGlvbnMuaXNvbGF0ZWQgPSAoKG9wdGlvbnMuaXNvbGF0ZWQgPT09IHVuZGVmaW5lZCkgfHwgKG9wdGlvbnMuaXNvbGF0ZWQgPT09IG51bGwpKSA/IGlzb2xhdGVkIDogb3B0aW9ucy5pc29sYXRlZDtcblx0aWYgKHR5cGVvZiBvcHRpb25zLmlzb2xhdGVkICE9PSAnYm9vbGVhbicpIHtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKGBFeHBlY3RlZCBib29sZWFuIGZvciBcImlzb2xhdGVkXCIgYXJndW1lbnQsIGdvdCAke3R5cGVvZiBvcHRpb25zLmlzb2xhdGVkfWApO1xuXHR9XG5cblx0cmV0dXJuIG9wdGlvbnM7XG59XG5cbmNvbnN0IGJhc2UgPSAobmFtZSwgaXNvbGF0ZWQpID0+IHtcblx0Y29uc3Qgb2JqZWN0ID0ge307XG5cblx0b2JqZWN0LmNhY2hlID0gKG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG51bGx9KSA9PiB7XG5cdFx0b3B0aW9ucyA9IF9ub3JtYWxpemVPcHRpb25zKG9wdGlvbnMsIGlzb2xhdGVkKTtcblx0XHRyZXR1cm4gcGF0aC5qb2luKHhkZy5jYWNoZSgpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKTtcblx0fTtcblxuXHRvYmplY3QuY29uZmlnID0gKG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG51bGx9KSA9PiB7XG5cdFx0b3B0aW9ucyA9IF9ub3JtYWxpemVPcHRpb25zKG9wdGlvbnMsIGlzb2xhdGVkKTtcblx0XHRyZXR1cm4gcGF0aC5qb2luKHhkZy5jb25maWcoKSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJyk7XG5cdH07XG5cblx0b2JqZWN0LmRhdGEgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiBwYXRoLmpvaW4oeGRnLmRhdGEoKSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJyk7XG5cdH07XG5cblx0b2JqZWN0LnJ1bnRpbWUgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiB4ZGcucnVudGltZSgpID8gcGF0aC5qb2luKHhkZy5ydW50aW1lKCksIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpIDogdW5kZWZpbmVkO1xuXHR9O1xuXG5cdG9iamVjdC5zdGF0ZSA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0cmV0dXJuIHBhdGguam9pbih4ZGcuc3RhdGUoKSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJyk7XG5cdH07XG5cblx0b2JqZWN0LmNvbmZpZ0RpcnMgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiAoeGRnLmNvbmZpZ0RpcnMoKSkubWFwKHMgPT4gcGF0aC5qb2luKHMsIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpKTtcblx0fTtcblxuXHRvYmplY3QuZGF0YURpcnMgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiAoeGRnLmRhdGFEaXJzKCkpLm1hcChzID0+IHBhdGguam9pbihzLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKSk7XG5cdH07XG5cblx0cmV0dXJuIG9iamVjdDtcbn07XG5cbmNvbnN0IHdpbmRvd3MgPSAobmFtZSwgaXNvbGF0ZWQpID0+IHtcblx0Y29uc3Qge2Vudn0gPSBwcm9jZXNzO1xuXHRjb25zdCBob21lZGlyID0gb3MuaG9tZWRpcigpO1xuXHRjb25zdCB0bXBkaXIgPSBvcy50bXBkaXIoKTtcblxuXHQvLyAjIHJlZjogPGh0dHBzOi8vd3d3LnRoZXdpbmRvd3NjbHViLmNvbS9sb2NhbC1sb2NhbG5vdy1yb2FtaW5nLWZvbGRlcnMtd2luZG93cy0xMD4gQEAgPGh0dHA6Ly9hcmNoaXZlLmlzL3RERVBsPlxuXHRjb25zdCBhcHBEYXRhID0gZW52LkFQUERBVEEgfHwgcGF0aC5qb2luKGhvbWVkaXIgfHwgdG1wZGlyLCAnQXBwRGF0YScsICdSb2FtaW5nJyk7IC8vIEFQUERBVEEgPT0gXCJBcHBEYXRhL1JvYW1pbmdcIiBjb250YWlucyBkYXRhIHdoaWNoIG1heSBmb2xsb3cgdXNlciBiZXR3ZWVuIG1hY2hpbmVzXG5cdGNvbnN0IGxvY2FsQXBwRGF0YSA9IGVudi5MT0NBTEFQUERBVEEgfHwgcGF0aC5qb2luKGhvbWVkaXIgfHwgdG1wZGlyLCAnQXBwRGF0YScsICdMb2NhbCcpOyAvLyBMT0NBTEFQUERBVEEgPT0gXCJBcHBEYXRhL0xvY2FsXCIgY29udGFpbnMgbG9jYWwtbWFjaGluZS1vbmx5IHVzZXIgZGF0YVxuXG5cdGNvbnN0IG9iamVjdCA9IHt9O1xuXG5cdC8vIExvY2F0aW9ucyBmb3IgZGF0YS9jb25maWcvY2FjaGUvc3RhdGUgYXJlIGludmVudGVkIChXaW5kb3dzIGRvZXNuJ3QgaGF2ZSBhIHBvcHVsYXIgY29udmVudGlvbilcblxuXHRvYmplY3QuY2FjaGUgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiAoIW9wdGlvbnMuaXNvbGF0ZWQgfHwgZW52LlhER19DQUNIRV9IT01FKSA/XG5cdFx0XHRwYXRoLmpvaW4oeGRnLmNhY2hlKCksIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpIDpcblx0XHRcdHBhdGguam9pbihsb2NhbEFwcERhdGEsIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycsICdDYWNoZScpO1xuXHR9O1xuXG5cdG9iamVjdC5jb25maWcgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdGNvbnN0IGNvbmZpZyA9ICghb3B0aW9ucy5pc29sYXRlZCB8fCBlbnYuWERHX0NPTkZJR19IT01FKSA/XG5cdFx0XHRwYXRoLmpvaW4oeGRnLmNvbmZpZygpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKSA6XG5cdFx0XHRwYXRoLmpvaW4oYXBwRGF0YSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJywgJ0NvbmZpZycpO1xuXHRcdHJldHVybiBjb25maWc7XG5cdH07XG5cblx0b2JqZWN0LmRhdGEgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdGNvbnN0IGRhdGEgPSAoIW9wdGlvbnMuaXNvbGF0ZWQgfHwgZW52LlhER19EQVRBX0hPTUUpID9cblx0XHRcdHBhdGguam9pbih4ZGcuZGF0YSgpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKSA6XG5cdFx0XHRwYXRoLmpvaW4oYXBwRGF0YSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJywgJ0RhdGEnKTtcblx0XHRyZXR1cm4gZGF0YTtcblx0fTtcblxuXHRvYmplY3QucnVudGltZSA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0cmV0dXJuIHhkZy5ydW50aW1lKCkgPyBwYXRoLmpvaW4oeGRnLnJ1bnRpbWUoKSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJykgOiB1bmRlZmluZWQ7XG5cdH07XG5cblx0b2JqZWN0LnN0YXRlID0gKG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG51bGx9KSA9PiB7XG5cdFx0b3B0aW9ucyA9IF9ub3JtYWxpemVPcHRpb25zKG9wdGlvbnMsIGlzb2xhdGVkKTtcblx0XHRyZXR1cm4gKCFvcHRpb25zLmlzb2xhdGVkIHx8IGVudi5YREdfU1RBVEVfSE9NRSkgP1xuXHRcdFx0cGF0aC5qb2luKHhkZy5zdGF0ZSgpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKSA6XG5cdFx0XHRwYXRoLmpvaW4obG9jYWxBcHBEYXRhLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnLCAnU3RhdGUnKTtcblx0fTtcblxuXHRvYmplY3QuY29uZmlnRGlycyA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0Y29uc3QgZGlycyA9IFtvYmplY3QuY29uZmlnKG9wdGlvbnMpXTtcblx0XHRpZiAoZW52LlhER19DT05GSUdfRElSUykge1xuXHRcdFx0ZGlycy5wdXNoKC4uLmVudi5YREdfQ09ORklHX0RJUlMuc3BsaXQocGF0aC5kZWxpbWl0ZXIpLm1hcChzID0+IHBhdGguam9pbihzLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKSkpO1xuXHRcdH1cblxuXHRcdHJldHVybiBkaXJzO1xuXHR9O1xuXG5cdG9iamVjdC5kYXRhRGlycyA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0Y29uc3QgZGlycyA9IFtvYmplY3QuZGF0YShvcHRpb25zKV07XG5cdFx0aWYgKGVudi5YREdfREFUQV9ESVJTKSB7XG5cdFx0XHRkaXJzLnB1c2goLi4uZW52LlhER19EQVRBX0RJUlMuc3BsaXQocGF0aC5kZWxpbWl0ZXIpLm1hcChzID0+IHBhdGguam9pbihzLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKSkpO1xuXHRcdH1cblxuXHRcdHJldHVybiBkaXJzO1xuXHR9O1xuXG5cdHJldHVybiBvYmplY3Q7XG59O1xuXG5jbGFzcyBfWERHQXBwUGF0aHMge1xuXHRjb25zdHJ1Y3RvcihvcHRpb25zID0ge25hbWU6IG51bGwsIHN1ZmZpeDogbnVsbCwgaXNvbGF0ZWQ6IHRydWV9KSB7XG5cdFx0Y29uc3QgWERHQXBwUGF0aHMgPSBmdW5jdGlvbiAob3B0aW9ucyA9IHtuYW1lOiBudWxsLCBzdWZmaXg6IG51bGwsIGlzb2xhdGVkOiB0cnVlfSkge1xuXHRcdFx0cmV0dXJuIG5ldyBfWERHQXBwUGF0aHMob3B0aW9ucyk7XG5cdFx0fTtcblxuXHRcdHRoaXMuX2ZuID0gWERHQXBwUGF0aHM7XG5cblx0XHRvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcblx0XHRpZiAodHlwZW9mIG9wdGlvbnMgIT09ICdvYmplY3QnKSB7XG5cdFx0XHRvcHRpb25zID0ge25hbWU6IG9wdGlvbnN9O1xuXHRcdH1cblxuXHRcdGxldCBuYW1lID0gb3B0aW9ucy5uYW1lIHx8ICcnO1xuXHRcdGlmICh0eXBlb2YgbmFtZSAhPT0gJ3N0cmluZycpIHtcblx0XHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGVkIHN0cmluZyBmb3IgXCJuYW1lXCIgYXJndW1lbnQsIGdvdCAke3R5cGVvZiBuYW1lfWApO1xuXHRcdH1cblxuXHRcdGNvbnN0IHN1ZmZpeCA9IG9wdGlvbnMuc3VmZml4IHx8ICcnO1xuXHRcdGlmICh0eXBlb2Ygc3VmZml4ICE9PSAnc3RyaW5nJykge1xuXHRcdFx0dGhyb3cgbmV3IFR5cGVFcnJvcihgRXhwZWN0ZWQgc3RyaW5nIGZvciBcInN1ZmZpeFwiIGFyZ3VtZW50LCBnb3QgJHt0eXBlb2Ygc3VmZml4fWApO1xuXHRcdH1cblxuXHRcdGNvbnN0IGlzb2xhdGVkID0gKChvcHRpb25zLmlzb2xhdGVkID09PSB1bmRlZmluZWQpIHx8IChvcHRpb25zLmlzb2xhdGVkID09PSBudWxsKSkgPyB0cnVlIDogb3B0aW9ucy5pc29sYXRlZDtcblx0XHRpZiAodHlwZW9mIGlzb2xhdGVkICE9PSAnYm9vbGVhbicpIHtcblx0XHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGVkIGJvb2xlYW4gZm9yIFwiaXNvbGF0ZWRcIiBhcmd1bWVudCwgZ290ICR7dHlwZW9mIGlzb2xhdGVkfWApO1xuXHRcdH1cblxuXHRcdGlmICghbmFtZSkge1xuXHRcdFx0Ly8gRmluZCBhIHN1aXRhYmxlIGFwcGxpY2F0aW9uIG5hbWUgKHJlZjogPGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vYS80NjExMDk2MS80Mzc3ND4pXG5cdFx0XHRuYW1lID0gcGF0aC5wYXJzZShwcm9jZXNzLnBrZyA/IHByb2Nlc3MuZXhlY1BhdGggOiAocmVxdWlyZS5tYWluID8gcmVxdWlyZS5tYWluLmZpbGVuYW1lIDogcHJvY2Vzcy5hcmd2WzBdKSkubmFtZTtcblx0XHR9XG5cblx0XHRpZiAoc3VmZml4KSB7XG5cdFx0XHRuYW1lICs9IHN1ZmZpeDtcblx0XHR9XG5cblx0XHR0aGlzLl9mbi4kbmFtZSA9ICgpID0+IG5hbWU7XG5cdFx0dGhpcy5fZm4uJGlzb2xhdGVkID0gKCkgPT4gaXNvbGF0ZWQ7XG5cblx0XHQvLyBDb25uZWN0IHRvIHBsYXRmb3JtLXNwZWNpZmljIEFQSSBmdW5jdGlvbnMgYnkgZXh0ZW5zaW9uXG5cdFx0Y29uc3QgZXh0ZW5zaW9uID0gaXNXaW5PUyA/IHdpbmRvd3MobmFtZSwgaXNvbGF0ZWQpIDogYmFzZShuYW1lLCBpc29sYXRlZCk7XG5cdFx0T2JqZWN0LmtleXMoZXh0ZW5zaW9uKS5mb3JFYWNoKGtleSA9PiB7XG5cdFx0XHR0aGlzLl9mbltrZXldID0gZXh0ZW5zaW9uW2tleV07XG5cdFx0fSk7XG5cblx0XHRyZXR1cm4gdGhpcy5fZm47XG5cdH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSBuZXcgX1hER0FwcFBhdGhzKCk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmdldERhdGFQYXRoID0gZ2V0RGF0YVBhdGg7XG5leHBvcnRzLmdldENhY2hlUGF0aCA9IGdldENhY2hlUGF0aDtcbmV4cG9ydHMuZ2V0R2xvYmFsUGF0aENvbmZpZyA9IGdldEdsb2JhbFBhdGhDb25maWc7XG5leHBvcnRzLmdldENvbmZpZ0ZpbGVQYXRoID0gZ2V0Q29uZmlnRmlsZVBhdGg7XG5leHBvcnRzLmdldEF1dGhDb25maWdGaWxlUGF0aCA9IGdldEF1dGhDb25maWdGaWxlUGF0aDtcbmV4cG9ydHMuZ2V0RHBvcEF1dGhDb25maWdGaWxlUGF0aCA9IGdldERwb3BBdXRoQ29uZmlnRmlsZVBhdGg7XG5leHBvcnRzLnJlYWRHbG9iYWxDb25maWdGbGFnID0gcmVhZEdsb2JhbENvbmZpZ0ZsYWc7XG4vLyBab2QtZnJlZSBwYXRoIGhlbHBlcnMgc28gaG90IHBhdGhzIChlLmcuIHRoZSBgdmMuanNgIHNoaW0pIGNhbiBsb2NhdGUgYW5kXG4vLyByZWFkIHRoZSBnbG9iYWwgY29uZmlnIHdpdGhvdXQgbG9hZGluZyB6b2QgYW5kIHRoZSBjb25maWcgc2NoZW1hcy5cbmNvbnN0IG5vZGVfZnNfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwibm9kZTpmc1wiKSk7XG5jb25zdCBub2RlX3BhdGhfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwibm9kZTpwYXRoXCIpKTtcbmNvbnN0IG5vZGVfb3NfMSA9IHJlcXVpcmUoXCJub2RlOm9zXCIpO1xuZnVuY3Rpb24gaXNSZWFkYWJsZURpcmVjdG9yeSh0YXJnZXRQYXRoKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIG5vZGVfZnNfMS5kZWZhdWx0LmxzdGF0U3luYyh0YXJnZXRQYXRoKS5pc0RpcmVjdG9yeSgpO1xuICAgIH1cbiAgICBjYXRjaCAoXykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxufVxuZnVuY3Rpb24gZ2V0QXBwUGF0aHMoYXBwTmFtZSkge1xuICAgIC8vIHhkZy1hcHAtcGF0aHMgaW5mZXJzIGEgZGVmYXVsdCBhcHAgbmFtZSB3aGVuIGxvYWRlZCwgd2hpY2ggcmVxdWlyZXMgYVxuICAgIC8vIHByb2Nlc3MgZW50cnlwb2ludCB0aGF0IGlzIG5vdCBwcmVzZW50IGluIGV2ZXJ5IHNlcnZlciBydW50aW1lLlxuICAgIGNvbnN0IFhER0FwcFBhdGhzID0gcmVxdWlyZSgneGRnLWFwcC1wYXRocycpO1xuICAgIHJldHVybiBYREdBcHBQYXRocyhhcHBOYW1lKTtcbn1cbmZ1bmN0aW9uIGdldERhdGFEaXJlY3RvcmllcyhhcHBOYW1lKSB7XG4gICAgcmV0dXJuIGdldEFwcFBhdGhzKGFwcE5hbWUpLmRhdGFEaXJzKCk7XG59XG4vKiogQ2Fub25pY2FsIHBsYXRmb3JtIGFwcGxpY2F0aW9uLWRhdGEgZGlyZWN0b3J5IGZvciB0aGUgVmVyY2VsIENMSS4gKi9cbmZ1bmN0aW9uIGdldERhdGFQYXRoKCkge1xuICAgIHJldHVybiBnZXREYXRhRGlyZWN0b3JpZXMoJ2NvbS52ZXJjZWwuY2xpJylbMF07XG59XG4vKiogQ2Fub25pY2FsIHBsYXRmb3JtIGNhY2hlIGRpcmVjdG9yeSBmb3IgdGhlIFZlcmNlbCBDTEkuICovXG5mdW5jdGlvbiBnZXRDYWNoZVBhdGgoKSB7XG4gICAgLy8gVGhlIHNhbWUgcGF0aCB4ZGctYXBwLXBhdGhzIHJldHVybnMgd2hlbiBYREdfQ0FDSEVfSE9NRSBpcyBzZXQuIE9uXG4gICAgLy8gV2luZG93cyBpdCByZXNvbHZlcyBMT0NBTEFQUERBVEEsIGVsc2UgdGhlIGhvbWUgZGlyZWN0b3J5LCBiZWZvcmUgY2hlY2tpbmdcbiAgICAvLyBYREdfQ0FDSEVfSE9NRSwgc28gd2l0aG91dCB0aGlzIGEgc2V0IFhER19DQUNIRV9IT01FIHN0aWxsIHRocm93cyB3aGVyZVxuICAgIC8vIG9zLmhvbWVkaXIoKSBkb2VzIChhIHNhbmRib3ggdXNlciB3aXRob3V0IGEgcHJvZmlsZSkuXG4gICAgY29uc3QgeGRnQ2FjaGVIb21lID0gcHJvY2Vzcy5lbnYuWERHX0NBQ0hFX0hPTUU7XG4gICAgaWYgKHhkZ0NhY2hlSG9tZSlcbiAgICAgICAgcmV0dXJuIG5vZGVfcGF0aF8xLmRlZmF1bHQuam9pbih4ZGdDYWNoZUhvbWUsICdjb20udmVyY2VsLmNsaScpO1xuICAgIHJldHVybiBnZXRBcHBQYXRocygnY29tLnZlcmNlbC5jbGknKS5jYWNoZSgpO1xufVxuLyoqXG4gKiBUaGUgV2luZG93cyBkYXRhIGRpcmVjdG9yeSBvZiB4ZGctYXBwLXBhdGhzIDUuNSwgd2hpY2ggaW5zdGFsbHMgcmVzb2x2ZWRcbiAqIGZyb20gdGhpcyBwYWNrYWdlJ3MgZWFybGllciBgNWAgcmFuZ2U6IGAlQVBQREFUQSVcXHhkZy5kYXRhXFxjb20udmVyY2VsLmNsaWBcbiAqIGluc3RlYWQgb2YgNS4xLjAncyBgJUFQUERBVEElXFxjb20udmVyY2VsLmNsaVxcRGF0YWAuIFdpdGggWERHX0RBVEFfSE9NRSBzZXQsXG4gKiBib3RoIHZlcnNpb25zIHVzZSBpdCwgc28gdGhlcmUgaXMgbm90aGluZyB0byBmYWxsIGJhY2sgdG8uXG4gKi9cbmZ1bmN0aW9uIGdldExlZ2FjeVdpbmRvd3NEYXRhRGlyZWN0b3J5KCkge1xuICAgIGlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSAnd2luMzInIHx8IHByb2Nlc3MuZW52LlhER19EQVRBX0hPTUUpIHtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgY29uc3QgYXBwRGF0YSA9IHByb2Nlc3MuZW52LkFQUERBVEEgfHwgbm9kZV9wYXRoXzEuZGVmYXVsdC5qb2luKCgwLCBub2RlX29zXzEuaG9tZWRpcikoKSwgJ0FwcERhdGEnLCAnUm9hbWluZycpO1xuICAgIHJldHVybiBub2RlX3BhdGhfMS5kZWZhdWx0LmpvaW4oYXBwRGF0YSwgJ3hkZy5kYXRhJywgJ2NvbS52ZXJjZWwuY2xpJyk7XG59XG5mdW5jdGlvbiBnZXRHbG9iYWxQYXRoQ29uZmlnKCkge1xuICAgIGNvbnN0IHZlcmNlbERpcmVjdG9yaWVzID0gZ2V0RGF0YURpcmVjdG9yaWVzKCdjb20udmVyY2VsLmNsaScpO1xuICAgIGNvbnN0IGxlZ2FjeVdpbmRvd3NEaXJlY3RvcnkgPSBnZXRMZWdhY3lXaW5kb3dzRGF0YURpcmVjdG9yeSgpO1xuICAgIGNvbnN0IHBvc3NpYmxlQ29uZmlnUGF0aHMgPSBbXG4gICAgICAgIC4uLnZlcmNlbERpcmVjdG9yaWVzLCAvLyBsYXRlc3QgdmVyY2VsIGRpcmVjdG9yeVxuICAgICAgICAvLyBjb25maWcgYW5kIGF1dGggd3JpdHRlbiB0aHJvdWdoIHhkZy1hcHAtcGF0aHMgNS41IG9uIFdpbmRvd3NcbiAgICAgICAgLi4uKGxlZ2FjeVdpbmRvd3NEaXJlY3RvcnkgPyBbbGVnYWN5V2luZG93c0RpcmVjdG9yeV0gOiBbXSksXG4gICAgICAgIG5vZGVfcGF0aF8xLmRlZmF1bHQuam9pbigoMCwgbm9kZV9vc18xLmhvbWVkaXIpKCksICcubm93JyksIC8vIGxlZ2FjeSBjb25maWcgaW4gdXNlcidzIGhvbWUgZGlyZWN0b3J5XG4gICAgICAgIC4uLmdldERhdGFEaXJlY3Rvcmllcygnbm93JyksIC8vIGxlZ2FjeSBYREcgZGlyZWN0b3J5XG4gICAgXTtcbiAgICByZXR1cm4gKHBvc3NpYmxlQ29uZmlnUGF0aHMuZmluZChjb25maWdQYXRoID0+IGlzUmVhZGFibGVEaXJlY3RvcnkoY29uZmlnUGF0aCkpIHx8XG4gICAgICAgIHZlcmNlbERpcmVjdG9yaWVzWzBdKTtcbn1cbmZ1bmN0aW9uIGdldENvbmZpZ0ZpbGVQYXRoKGNvbmZpZ0Rpcikge1xuICAgIHJldHVybiBub2RlX3BhdGhfMS5kZWZhdWx0LmpvaW4oY29uZmlnRGlyLCAnY29uZmlnLmpzb24nKTtcbn1cbmZ1bmN0aW9uIGdldEF1dGhDb25maWdGaWxlUGF0aChjb25maWdEaXIpIHtcbiAgICByZXR1cm4gbm9kZV9wYXRoXzEuZGVmYXVsdC5qb2luKGNvbmZpZ0RpciwgJ2F1dGguanNvbicpO1xufVxuLyoqIFdoZXJlIGEgRFBvUCBsb2dpbiBpcyBzYXZlZCwgYXBhcnQgZnJvbSBgYXV0aC5qc29uYCBzbyBvbGRlciBDTElzIG5ldmVyIHJlYWQgaXQuICovXG5mdW5jdGlvbiBnZXREcG9wQXV0aENvbmZpZ0ZpbGVQYXRoKGNvbmZpZ0Rpcikge1xuICAgIHJldHVybiBub2RlX3BhdGhfMS5kZWZhdWx0LmpvaW4oY29uZmlnRGlyLCAnY3JlZGVudGlhbHMuanNvbicpO1xufVxuLy8gUmVhZHMgYSBzaW5nbGUga2V5IGZyb20gdGhlIGdsb2JhbCBjb25maWcgZmlsZSB3aXRob3V0IHNjaGVtYSB2YWxpZGF0aW9uLFxuLy8gZm9yIGNoZWFwIGZlYXR1cmUtZ2F0ZSByZWFkcyBvbiBob3QgcGF0aHMuXG5mdW5jdGlvbiByZWFkR2xvYmFsQ29uZmlnRmxhZyhjb25maWdQYXRoLCBrZXkpIHtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCBjb250ZW50ID0gbm9kZV9mc18xLmRlZmF1bHQucmVhZEZpbGVTeW5jKGNvbmZpZ1BhdGgsICd1dGY4JykucmVwbGFjZSgvXlxcdUZFRkYvLCAnJyk7XG4gICAgICAgIGNvbnN0IHBhcnNlZCA9IEpTT04ucGFyc2UoY29udGVudCk7XG4gICAgICAgIGlmIChwYXJzZWQgJiYgdHlwZW9mIHBhcnNlZCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgIHJldHVybiBwYXJzZWRba2V5XTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjYXRjaCB7XG4gICAgICAgIC8vIE1pc3NpbmcvdW5yZWFkYWJsZS9pbnZhbGlkIGNvbmZpZyBpcyB0cmVhdGVkIGFzIFwibm8gdmFsdWVcIi5cbiAgICB9XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZSA9IE9iamVjdC5jcmVhdGU7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19nZXRQcm90b09mID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0VTTSA9IChtb2QsIGlzTm9kZU1vZGUsIHRhcmdldCkgPT4gKHRhcmdldCA9IG1vZCAhPSBudWxsID8gX19jcmVhdGUoX19nZXRQcm90b09mKG1vZCkpIDoge30sIF9fY29weVByb3BzKFxuICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNXG4gIC8vIGZpbGUgdGhhdCBoYXMgYmVlbiBjb252ZXJ0ZWQgdG8gYSBDb21tb25KUyBmaWxlIHVzaW5nIGEgQmFiZWwtXG4gIC8vIGNvbXBhdGlibGUgdHJhbnNmb3JtIChpLmUuIFwiX19lc01vZHVsZVwiIGhhcyBub3QgYmVlbiBzZXQpLCB0aGVuIHNldFxuICAvLyBcImRlZmF1bHRcIiB0byB0aGUgQ29tbW9uSlMgXCJtb2R1bGUuZXhwb3J0c1wiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuXG4gIGlzTm9kZU1vZGUgfHwgIW1vZCB8fCAhbW9kLl9fZXNNb2R1bGUgPyBfX2RlZlByb3AodGFyZ2V0LCBcImRlZmF1bHRcIiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LFxuICBtb2RcbikpO1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgY2xpX2ZpbGVzX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGNsaV9maWxlc19leHBvcnRzLCB7XG4gIENSRURfU1RPUkFHRV9WQUxVRVM6ICgpID0+IENSRURfU1RPUkFHRV9WQUxVRVMsXG4gIGdldENvbmZpZ0ZpbGVQYXRoOiAoKSA9PiBnZXRDb25maWdGaWxlUGF0aCxcbiAgZ2V0R2xvYmFsUGF0aENvbmZpZzogKCkgPT4gZ2V0R2xvYmFsUGF0aENvbmZpZyxcbiAgZ2V0TGlrZWx5RWZmZWN0aXZlQ3JlZFN0b3JhZ2U6ICgpID0+IGdldExpa2VseUVmZmVjdGl2ZUNyZWRTdG9yYWdlLFxuICByZWFkR2xvYmFsQ29uZmlnRmlsZTogKCkgPT4gcmVhZEdsb2JhbENvbmZpZ0ZpbGUsXG4gIHRyeVJlYWRBdXRoQ29uZmlnOiAoKSA9PiB0cnlSZWFkQXV0aENvbmZpZyxcbiAgd3JpdGVBdXRoQ29uZmlnOiAoKSA9PiB3cml0ZUF1dGhDb25maWdcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoY2xpX2ZpbGVzX2V4cG9ydHMpO1xudmFyIGltcG9ydF9ub2RlX2ZzID0gX190b0VTTShyZXF1aXJlKFwibm9kZTpmc1wiKSk7XG52YXIgaW1wb3J0X25vZGVfcGF0aCA9IF9fdG9FU00ocmVxdWlyZShcIm5vZGU6cGF0aFwiKSk7XG5jb25zdCBjbGlDb25maWdQYXRocyA9IHJlcXVpcmUoXCJAdmVyY2VsL2NsaS1jb25maWcvcGF0aHNcIik7XG5jb25zdCBDUkVEX1NUT1JBR0VfVkFMVUVTID0gW1xuICBcImF1dG9cIixcbiAgXCJmaWxlXCIsXG4gIFwia2V5cmluZ1wiXG5dO1xuY29uc3QgREVGQVVMVF9DUkVEX1NUT1JBR0UgPSBcImZpbGVcIjtcbmNvbnN0IFRPS0VOX1NUT1JBR0VfRU5WID0gXCJWRVJDRUxfVE9LRU5fU1RPUkFHRVwiO1xuZnVuY3Rpb24gZ2V0R2xvYmFsUGF0aENvbmZpZygpIHtcbiAgcmV0dXJuIGNsaUNvbmZpZ1BhdGhzLmdldEdsb2JhbFBhdGhDb25maWcoKTtcbn1cbmZ1bmN0aW9uIGdldENvbmZpZ0ZpbGVQYXRoKGNvbmZpZ0Rpcikge1xuICByZXR1cm4gY2xpQ29uZmlnUGF0aHMuZ2V0Q29uZmlnRmlsZVBhdGgoY29uZmlnRGlyKTtcbn1cbmNvbnN0IEJZVEVfT1JERVJfTUFSSyA9IFN0cmluZy5mcm9tQ2hhckNvZGUoNjUyNzkpO1xuZnVuY3Rpb24gcmVhZEpzb25GaWxlKGZpbGVQYXRoKSB7XG4gIGNvbnN0IGNvbnRlbnQgPSBpbXBvcnRfbm9kZV9mcy5kZWZhdWx0LnJlYWRGaWxlU3luYyhmaWxlUGF0aCwgXCJ1dGY4XCIpO1xuICByZXR1cm4gSlNPTi5wYXJzZShcbiAgICBjb250ZW50LnN0YXJ0c1dpdGgoQllURV9PUkRFUl9NQVJLKSA/IGNvbnRlbnQuc2xpY2UoMSkgOiBjb250ZW50XG4gICk7XG59XG5mdW5jdGlvbiBpc1JlY29yZCh2YWx1ZSkge1xuICByZXR1cm4gdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIHZhbHVlICE9PSBudWxsICYmICFBcnJheS5pc0FycmF5KHZhbHVlKTtcbn1cbmZ1bmN0aW9uIGlzT3B0aW9uYWxTdHJpbmcodmFsdWUpIHtcbiAgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gXCJ1bmRlZmluZWRcIiB8fCB0eXBlb2YgdmFsdWUgPT09IFwic3RyaW5nXCI7XG59XG5mdW5jdGlvbiBoYXNWYWxpZFRva2VuRmllbGRzKHZhbHVlKSB7XG4gIHJldHVybiBpc09wdGlvbmFsU3RyaW5nKHZhbHVlLnRva2VuKSAmJiBpc09wdGlvbmFsU3RyaW5nKHZhbHVlLnJlZnJlc2hUb2tlbikgJiYgKHR5cGVvZiB2YWx1ZS5leHBpcmVzQXQgPT09IFwidW5kZWZpbmVkXCIgfHwgLy8gSlNPTiBjYW4gaG9sZCBhIG51bWJlciB0b28gbGFyZ2UgZm9yIGEgZG91YmxlLCB3aGljaCByZWFkcyBhcyBJbmZpbml0eS5cbiAgdHlwZW9mIHZhbHVlLmV4cGlyZXNBdCA9PT0gXCJudW1iZXJcIiAmJiBOdW1iZXIuaXNGaW5pdGUodmFsdWUuZXhwaXJlc0F0KSk7XG59XG5mdW5jdGlvbiBpc0Vycm5vRXhjZXB0aW9uKGVycm9yKSB7XG4gIHJldHVybiB0eXBlb2YgZXJyb3IgPT09IFwib2JqZWN0XCIgJiYgZXJyb3IgIT09IG51bGwgJiYgXCJjb2RlXCIgaW4gZXJyb3I7XG59XG5mdW5jdGlvbiB0cnlSZWFkQXV0aENvbmZpZyhjb25maWdEaXIpIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2YWx1ZSA9IHJlYWRKc29uRmlsZShjbGlDb25maWdQYXRocy5nZXRBdXRoQ29uZmlnRmlsZVBhdGgoY29uZmlnRGlyKSk7XG4gICAgcmV0dXJuIGlzUmVjb3JkKHZhbHVlKSAmJiBoYXNWYWxpZFRva2VuRmllbGRzKHZhbHVlKSA/IHZhbHVlIDogbnVsbDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cbmZ1bmN0aW9uIHdyaXRlQXV0aENvbmZpZyhjb25maWdEaXIsIGF1dGhDb25maWcpIHtcbiAgaWYgKCFoYXNWYWxpZFRva2VuRmllbGRzKHsgLi4uYXV0aENvbmZpZyB9KSkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJUaGUgbG9naW4gdG8gc2F2ZSBoYXMgYSBmaWVsZCBvZiB0aGUgd3JvbmcgdHlwZS5cIik7XG4gIH1cbiAgY29uc3QgY29udGVudCA9IHtcbiAgICB0b2tlbjogYXV0aENvbmZpZy50b2tlbixcbiAgICByZWZyZXNoVG9rZW46IGF1dGhDb25maWcucmVmcmVzaFRva2VuLFxuICAgIGV4cGlyZXNBdDogYXV0aENvbmZpZy5leHBpcmVzQXRcbiAgfTtcbiAgY29uc3QgZmlsZVBhdGggPSBjbGlDb25maWdQYXRocy5nZXRBdXRoQ29uZmlnRmlsZVBhdGgoY29uZmlnRGlyKTtcbiAgY29uc3QgdGVtcEZpbGVQYXRoID0gaW1wb3J0X25vZGVfcGF0aC5kZWZhdWx0LmpvaW4oXG4gICAgY29uZmlnRGlyLFxuICAgIGAuJHtpbXBvcnRfbm9kZV9wYXRoLmRlZmF1bHQuYmFzZW5hbWUoZmlsZVBhdGgpfS4ke3Byb2Nlc3MucGlkfS4ke0RhdGUubm93KCl9LnRtcGBcbiAgKTtcbiAgaW1wb3J0X25vZGVfZnMuZGVmYXVsdC5ta2RpclN5bmMoY29uZmlnRGlyLCB7IHJlY3Vyc2l2ZTogdHJ1ZSB9KTtcbiAgdHJ5IHtcbiAgICBpbXBvcnRfbm9kZV9mcy5kZWZhdWx0LndyaXRlRmlsZVN5bmModGVtcEZpbGVQYXRoLCBgJHtKU09OLnN0cmluZ2lmeShjb250ZW50LCBudWxsLCAyKX1cbmAsIHtcbiAgICAgIGVuY29kaW5nOiBcInV0ZjhcIixcbiAgICAgIG1vZGU6IDM4NFxuICAgIH0pO1xuICAgIGltcG9ydF9ub2RlX2ZzLmRlZmF1bHQucmVuYW1lU3luYyh0ZW1wRmlsZVBhdGgsIGZpbGVQYXRoKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICB0cnkge1xuICAgICAgaW1wb3J0X25vZGVfZnMuZGVmYXVsdC5ybVN5bmModGVtcEZpbGVQYXRoLCB7IGZvcmNlOiB0cnVlIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgIH1cbiAgICB0aHJvdyBlcnJvcjtcbiAgfVxufVxuZnVuY3Rpb24gcmVhZEdsb2JhbENvbmZpZ0ZpbGUoY29uZmlnUGF0aCkge1xuICBjb25zdCB2YWx1ZSA9IHJlYWRKc29uRmlsZShjb25maWdQYXRoKTtcbiAgaWYgKCFpc1JlY29yZCh2YWx1ZSkpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiRXhwZWN0ZWQgdGhlIENMSSBjb25maWcgZmlsZSB0byBob2xkIGEgSlNPTiBvYmplY3QuXCIpO1xuICB9XG4gIGlmICh0eXBlb2YgdmFsdWUuZHBvcExvZ2luICE9PSBcInVuZGVmaW5lZFwiICYmIHR5cGVvZiB2YWx1ZS5kcG9wTG9naW4gIT09IFwiYm9vbGVhblwiKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcbiAgICAgIGBJbnZhbGlkIHZhbHVlIGZvciBcXGBkcG9wTG9naW5cXGA6ICR7SlNPTi5zdHJpbmdpZnkodmFsdWUuZHBvcExvZ2luKX0uIEV4cGVjdGVkIGEgYm9vbGVhbi5gXG4gICAgKTtcbiAgfVxuICByZXR1cm4gdmFsdWU7XG59XG5mdW5jdGlvbiBwYXJzZUNyZWRTdG9yYWdlKHZhbHVlLCBzb3VyY2UpIHtcbiAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHJldHVybiB2b2lkIDA7XG4gIH1cbiAgaWYgKENSRURfU1RPUkFHRV9WQUxVRVMuaW5jbHVkZXModmFsdWUpKSB7XG4gICAgcmV0dXJuIHZhbHVlO1xuICB9XG4gIHRocm93IG5ldyBFcnJvcihcbiAgICBgSW52YWxpZCB2YWx1ZSBmb3IgXFxgJHtzb3VyY2V9XFxgOiAke0pTT04uc3RyaW5naWZ5KHZhbHVlKX0uIEV4cGVjdGVkIG9uZSBvZjogJHtDUkVEX1NUT1JBR0VfVkFMVUVTLm1hcCgoc3RvcmFnZSkgPT4gSlNPTi5zdHJpbmdpZnkoc3RvcmFnZSkpLmpvaW4oXCIsIFwiKX0uYFxuICApO1xufVxuZnVuY3Rpb24gaGFzVXNhYmxlVG9rZW5EYXRhKGF1dGhDb25maWcpIHtcbiAgcmV0dXJuIEJvb2xlYW4oYXV0aENvbmZpZz8udG9rZW4gfHwgYXV0aENvbmZpZz8ucmVmcmVzaFRva2VuKTtcbn1cbmZ1bmN0aW9uIGdldExpa2VseUVmZmVjdGl2ZUNyZWRTdG9yYWdlKGNvbmZpZ0Rpcikge1xuICBsZXQgY3JlZFN0b3JhZ2UgPSBwYXJzZUNyZWRTdG9yYWdlKFxuICAgIHByb2Nlc3MuZW52W1RPS0VOX1NUT1JBR0VfRU5WXSxcbiAgICBUT0tFTl9TVE9SQUdFX0VOVlxuICApO1xuICBpZiAodHlwZW9mIHByb2Nlc3MuZW52W1RPS0VOX1NUT1JBR0VfRU5WXSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHRyeSB7XG4gICAgICBjcmVkU3RvcmFnZSA9IHBhcnNlQ3JlZFN0b3JhZ2UoXG4gICAgICAgIHJlYWRHbG9iYWxDb25maWdGaWxlKGdldENvbmZpZ0ZpbGVQYXRoKGNvbmZpZ0RpcikpLmNyZWRTdG9yYWdlLFxuICAgICAgICBcImNyZWRTdG9yYWdlXCJcbiAgICAgICk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGlmICghKGlzRXJybm9FeGNlcHRpb24oZXJyb3IpICYmIGVycm9yLmNvZGUgPT09IFwiRU5PRU5UXCIpKSB7XG4gICAgICAgIHRocm93IGVycm9yO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICBpZiAoY3JlZFN0b3JhZ2UgPT09IFwia2V5cmluZ1wiKSB7XG4gICAgcmV0dXJuIFwia2V5cmluZ1wiO1xuICB9XG4gIGlmIChjcmVkU3RvcmFnZSAhPT0gXCJhdXRvXCIpIHtcbiAgICByZXR1cm4gREVGQVVMVF9DUkVEX1NUT1JBR0U7XG4gIH1cbiAgcmV0dXJuIGhhc1VzYWJsZVRva2VuRGF0YSh0cnlSZWFkQXV0aENvbmZpZyhjb25maWdEaXIpKSA/IFwiZmlsZVwiIDogXCJrZXlyaW5nXCI7XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgQ1JFRF9TVE9SQUdFX1ZBTFVFUyxcbiAgZ2V0Q29uZmlnRmlsZVBhdGgsXG4gIGdldEdsb2JhbFBhdGhDb25maWcsXG4gIGdldExpa2VseUVmZmVjdGl2ZUNyZWRTdG9yYWdlLFxuICByZWFkR2xvYmFsQ29uZmlnRmlsZSxcbiAgdHJ5UmVhZEF1dGhDb25maWcsXG4gIHdyaXRlQXV0aENvbmZpZ1xufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19jcmVhdGUgPSBPYmplY3QuY3JlYXRlO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9fZ2V0UHJvdG9PZiA9IE9iamVjdC5nZXRQcm90b3R5cGVPZjtcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9FU00gPSAobW9kLCBpc05vZGVNb2RlLCB0YXJnZXQpID0+ICh0YXJnZXQgPSBtb2QgIT0gbnVsbCA/IF9fY3JlYXRlKF9fZ2V0UHJvdG9PZihtb2QpKSA6IHt9LCBfX2NvcHlQcm9wcyhcbiAgLy8gSWYgdGhlIGltcG9ydGVyIGlzIGluIG5vZGUgY29tcGF0aWJpbGl0eSBtb2RlIG9yIHRoaXMgaXMgbm90IGFuIEVTTVxuICAvLyBmaWxlIHRoYXQgaGFzIGJlZW4gY29udmVydGVkIHRvIGEgQ29tbW9uSlMgZmlsZSB1c2luZyBhIEJhYmVsLVxuICAvLyBjb21wYXRpYmxlIHRyYW5zZm9ybSAoaS5lLiBcIl9fZXNNb2R1bGVcIiBoYXMgbm90IGJlZW4gc2V0KSwgdGhlbiBzZXRcbiAgLy8gXCJkZWZhdWx0XCIgdG8gdGhlIENvbW1vbkpTIFwibW9kdWxlLmV4cG9ydHNcIiBmb3Igbm9kZSBjb21wYXRpYmlsaXR5LlxuICBpc05vZGVNb2RlIHx8ICFtb2QgfHwgIW1vZC5fX2VzTW9kdWxlID8gX19kZWZQcm9wKHRhcmdldCwgXCJkZWZhdWx0XCIsIHsgdmFsdWU6IG1vZCwgZW51bWVyYWJsZTogdHJ1ZSB9KSA6IHRhcmdldCxcbiAgbW9kXG4pKTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIHRva2VuX2lvX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KHRva2VuX2lvX2V4cG9ydHMsIHtcbiAgZmluZFJvb3REaXI6ICgpID0+IGZpbmRSb290RGlyLFxuICBnZXRVc2VyRGF0YURpcjogKCkgPT4gZ2V0VXNlckRhdGFEaXJcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlModG9rZW5faW9fZXhwb3J0cyk7XG52YXIgaW1wb3J0X3BhdGggPSBfX3RvRVNNKHJlcXVpcmUoXCJwYXRoXCIpKTtcbnZhciBpbXBvcnRfZnMgPSBfX3RvRVNNKHJlcXVpcmUoXCJmc1wiKSk7XG52YXIgaW1wb3J0X29zID0gX190b0VTTShyZXF1aXJlKFwib3NcIikpO1xudmFyIGltcG9ydF90b2tlbl9lcnJvciA9IHJlcXVpcmUoXCIuL3Rva2VuLWVycm9yXCIpO1xuZnVuY3Rpb24gZmluZFJvb3REaXIoKSB7XG4gIHRyeSB7XG4gICAgbGV0IGRpciA9IHByb2Nlc3MuY3dkKCk7XG4gICAgd2hpbGUgKGRpciAhPT0gaW1wb3J0X3BhdGguZGVmYXVsdC5kaXJuYW1lKGRpcikpIHtcbiAgICAgIGNvbnN0IHBrZ1BhdGggPSBpbXBvcnRfcGF0aC5kZWZhdWx0LmpvaW4oZGlyLCBcIi52ZXJjZWxcIik7XG4gICAgICBpZiAoaW1wb3J0X2ZzLmRlZmF1bHQuZXhpc3RzU3luYyhwa2dQYXRoKSkge1xuICAgICAgICByZXR1cm4gZGlyO1xuICAgICAgfVxuICAgICAgZGlyID0gaW1wb3J0X3BhdGguZGVmYXVsdC5kaXJuYW1lKGRpcik7XG4gICAgfVxuICB9IGNhdGNoIChfZSkge1xuICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IoXG4gICAgICBcIlRva2VuIHJlZnJlc2ggb25seSBzdXBwb3J0ZWQgaW4gbm9kZSBzZXJ2ZXIgZW52aXJvbm1lbnRzXCJcbiAgICApO1xuICB9XG4gIHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gZ2V0VXNlckRhdGFEaXIoKSB7XG4gIGlmIChwcm9jZXNzLmVudi5YREdfREFUQV9IT01FKSB7XG4gICAgcmV0dXJuIHByb2Nlc3MuZW52LlhER19EQVRBX0hPTUU7XG4gIH1cbiAgc3dpdGNoIChpbXBvcnRfb3MuZGVmYXVsdC5wbGF0Zm9ybSgpKSB7XG4gICAgY2FzZSBcImRhcndpblwiOlxuICAgICAgcmV0dXJuIGltcG9ydF9wYXRoLmRlZmF1bHQuam9pbihpbXBvcnRfb3MuZGVmYXVsdC5ob21lZGlyKCksIFwiTGlicmFyeS9BcHBsaWNhdGlvbiBTdXBwb3J0XCIpO1xuICAgIGNhc2UgXCJsaW51eFwiOlxuICAgICAgcmV0dXJuIGltcG9ydF9wYXRoLmRlZmF1bHQuam9pbihpbXBvcnRfb3MuZGVmYXVsdC5ob21lZGlyKCksIFwiLmxvY2FsL3NoYXJlXCIpO1xuICAgIGNhc2UgXCJ3aW4zMlwiOlxuICAgICAgaWYgKHByb2Nlc3MuZW52LkxPQ0FMQVBQREFUQSkge1xuICAgICAgICByZXR1cm4gcHJvY2Vzcy5lbnYuTE9DQUxBUFBEQVRBO1xuICAgICAgfVxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBudWxsO1xuICB9XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgZmluZFJvb3REaXIsXG4gIGdldFVzZXJEYXRhRGlyXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgb2F1dGhfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQob2F1dGhfZXhwb3J0cywge1xuICBwcm9jZXNzVG9rZW5SZXNwb25zZTogKCkgPT4gcHJvY2Vzc1Rva2VuUmVzcG9uc2UsXG4gIHJlZnJlc2hUb2tlblJlcXVlc3Q6ICgpID0+IHJlZnJlc2hUb2tlblJlcXVlc3Rcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMob2F1dGhfZXhwb3J0cyk7XG52YXIgaW1wb3J0X29zID0gcmVxdWlyZShcIm9zXCIpO1xuY29uc3QgVkVSQ0VMX0lTU1VFUiA9IFwiaHR0cHM6Ly92ZXJjZWwuY29tXCI7XG5jb25zdCBWRVJDRUxfQ0xJX0NMSUVOVF9JRCA9IFwiY2xfSFl5T1BCTnRGTWZIaGFVbjlMNFFQZlRaejZUUDQ3YnBcIjtcbmNvbnN0IHVzZXJBZ2VudCA9IGBAdmVyY2VsL29pZGMgbm9kZS0ke3Byb2Nlc3MudmVyc2lvbn0gJHsoMCwgaW1wb3J0X29zLnBsYXRmb3JtKSgpfSAoJHsoMCwgaW1wb3J0X29zLmFyY2gpKCl9KSAkeygwLCBpbXBvcnRfb3MuaG9zdG5hbWUpKCl9YDtcbmxldCBfdG9rZW5FbmRwb2ludCA9IG51bGw7XG5hc3luYyBmdW5jdGlvbiBnZXRUb2tlbkVuZHBvaW50KCkge1xuICBpZiAoX3Rva2VuRW5kcG9pbnQpIHtcbiAgICByZXR1cm4gX3Rva2VuRW5kcG9pbnQ7XG4gIH1cbiAgY29uc3QgZGlzY292ZXJ5VXJsID0gYCR7VkVSQ0VMX0lTU1VFUn0vLndlbGwta25vd24vb3BlbmlkLWNvbmZpZ3VyYXRpb25gO1xuICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKGRpc2NvdmVyeVVybCwge1xuICAgIGhlYWRlcnM6IHsgXCJ1c2VyLWFnZW50XCI6IHVzZXJBZ2VudCB9XG4gIH0pO1xuICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiRmFpbGVkIHRvIGRpc2NvdmVyIE9BdXRoIGVuZHBvaW50c1wiKTtcbiAgfVxuICBjb25zdCBtZXRhZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgaWYgKCFtZXRhZGF0YSB8fCB0eXBlb2YgbWV0YWRhdGEudG9rZW5fZW5kcG9pbnQgIT09IFwic3RyaW5nXCIpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJJbnZhbGlkIE9BdXRoIGRpc2NvdmVyeSByZXNwb25zZVwiKTtcbiAgfVxuICBjb25zdCBlbmRwb2ludCA9IG1ldGFkYXRhLnRva2VuX2VuZHBvaW50O1xuICBfdG9rZW5FbmRwb2ludCA9IGVuZHBvaW50O1xuICByZXR1cm4gZW5kcG9pbnQ7XG59XG5hc3luYyBmdW5jdGlvbiByZWZyZXNoVG9rZW5SZXF1ZXN0KG9wdGlvbnMpIHtcbiAgY29uc3QgdG9rZW5FbmRwb2ludCA9IGF3YWl0IGdldFRva2VuRW5kcG9pbnQoKTtcbiAgcmV0dXJuIGF3YWl0IGZldGNoKHRva2VuRW5kcG9pbnQsIHtcbiAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgIGhlYWRlcnM6IHtcbiAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkXCIsXG4gICAgICBcInVzZXItYWdlbnRcIjogdXNlckFnZW50XG4gICAgfSxcbiAgICBib2R5OiBuZXcgVVJMU2VhcmNoUGFyYW1zKHtcbiAgICAgIGNsaWVudF9pZDogVkVSQ0VMX0NMSV9DTElFTlRfSUQsXG4gICAgICBncmFudF90eXBlOiBcInJlZnJlc2hfdG9rZW5cIixcbiAgICAgIC4uLm9wdGlvbnNcbiAgICB9KVxuICB9KTtcbn1cbmFzeW5jIGZ1bmN0aW9uIHByb2Nlc3NUb2tlblJlc3BvbnNlKHJlc3BvbnNlKSB7XG4gIGNvbnN0IGpzb24gPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICBjb25zdCBlcnJvck1zZyA9IHR5cGVvZiBqc29uID09PSBcIm9iamVjdFwiICYmIGpzb24gJiYgXCJlcnJvclwiIGluIGpzb24gPyBTdHJpbmcoanNvbi5lcnJvcikgOiBcIlRva2VuIHJlZnJlc2ggZmFpbGVkXCI7XG4gICAgcmV0dXJuIFtuZXcgRXJyb3IoZXJyb3JNc2cpXTtcbiAgfVxuICBpZiAodHlwZW9mIGpzb24gIT09IFwib2JqZWN0XCIgfHwganNvbiA9PT0gbnVsbCkge1xuICAgIHJldHVybiBbbmV3IEVycm9yKFwiSW52YWxpZCB0b2tlbiByZXNwb25zZVwiKV07XG4gIH1cbiAgaWYgKHR5cGVvZiBqc29uLmFjY2Vzc190b2tlbiAhPT0gXCJzdHJpbmdcIikge1xuICAgIHJldHVybiBbbmV3IEVycm9yKFwiTWlzc2luZyBhY2Nlc3NfdG9rZW4gaW4gcmVzcG9uc2VcIildO1xuICB9XG4gIGlmIChqc29uLnRva2VuX3R5cGUgIT09IFwiQmVhcmVyXCIpIHtcbiAgICByZXR1cm4gW25ldyBFcnJvcihcIkludmFsaWQgdG9rZW5fdHlwZSBpbiByZXNwb25zZVwiKV07XG4gIH1cbiAgaWYgKHR5cGVvZiBqc29uLmV4cGlyZXNfaW4gIT09IFwibnVtYmVyXCIpIHtcbiAgICByZXR1cm4gW25ldyBFcnJvcihcIk1pc3NpbmcgZXhwaXJlc19pbiBpbiByZXNwb25zZVwiKV07XG4gIH1cbiAgcmV0dXJuIFtudWxsLCBqc29uXTtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBwcm9jZXNzVG9rZW5SZXNwb25zZSxcbiAgcmVmcmVzaFRva2VuUmVxdWVzdFxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGF1dGhfZXJyb3JzX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGF1dGhfZXJyb3JzX2V4cG9ydHMsIHtcbiAgQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3I6ICgpID0+IEFjY2Vzc1Rva2VuTWlzc2luZ0Vycm9yLFxuICBSZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvcjogKCkgPT4gUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IsXG4gIFZlcmNlbEFwcFRva2VuRXJyb3I6ICgpID0+IFZlcmNlbEFwcFRva2VuRXJyb3Jcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoYXV0aF9lcnJvcnNfZXhwb3J0cyk7XG5jbGFzcyBBY2Nlc3NUb2tlbk1pc3NpbmdFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoXG4gICAgICBcIk5vIGF1dGhlbnRpY2F0aW9uIGZvdW5kLiBQbGVhc2UgbG9nIGluIHdpdGggdGhlIFZlcmNlbCBDTEkgKHZlcmNlbCBsb2dpbikuXCJcbiAgICApO1xuICAgIHRoaXMubmFtZSA9IFwiQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3JcIjtcbiAgfVxufVxuY2xhc3MgUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gIGNvbnN0cnVjdG9yKGNhdXNlKSB7XG4gICAgc3VwZXIoXCJGYWlsZWQgdG8gcmVmcmVzaCBhdXRoZW50aWNhdGlvbiB0b2tlbi5cIik7XG4gICAgdGhpcy5uYW1lID0gXCJSZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvclwiO1xuICAgIGlmIChjYXVzZSAhPT0gdm9pZCAwKSB7XG4gICAgICB0aGlzLmNhdXNlID0gY2F1c2U7XG4gICAgfVxuICB9XG59XG5jbGFzcyBWZXJjZWxBcHBUb2tlbkVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICBjb25zdHJ1Y3RvcihtZXNzYWdlLCBvcHRpb25zID0ge30pIHtcbiAgICBzdXBlcihtZXNzYWdlKTtcbiAgICB0aGlzLm5hbWUgPSBcIlZlcmNlbEFwcFRva2VuRXJyb3JcIjtcbiAgICB0aGlzLmNvZGUgPSBvcHRpb25zLmNvZGU7XG4gICAgdGhpcy5zdGF0dXMgPSBvcHRpb25zLnN0YXR1cztcbiAgICB0aGlzLnJldHJ5QWZ0ZXJNcyA9IG9wdGlvbnMucmV0cnlBZnRlck1zO1xuICB9XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3IsXG4gIFJlZnJlc2hBY2Nlc3NUb2tlbkZhaWxlZEVycm9yLFxuICBWZXJjZWxBcHBUb2tlbkVycm9yXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZSA9IE9iamVjdC5jcmVhdGU7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19nZXRQcm90b09mID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0VTTSA9IChtb2QsIGlzTm9kZU1vZGUsIHRhcmdldCkgPT4gKHRhcmdldCA9IG1vZCAhPSBudWxsID8gX19jcmVhdGUoX19nZXRQcm90b09mKG1vZCkpIDoge30sIF9fY29weVByb3BzKFxuICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNXG4gIC8vIGZpbGUgdGhhdCBoYXMgYmVlbiBjb252ZXJ0ZWQgdG8gYSBDb21tb25KUyBmaWxlIHVzaW5nIGEgQmFiZWwtXG4gIC8vIGNvbXBhdGlibGUgdHJhbnNmb3JtIChpLmUuIFwiX19lc01vZHVsZVwiIGhhcyBub3QgYmVlbiBzZXQpLCB0aGVuIHNldFxuICAvLyBcImRlZmF1bHRcIiB0byB0aGUgQ29tbW9uSlMgXCJtb2R1bGUuZXhwb3J0c1wiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuXG4gIGlzTm9kZU1vZGUgfHwgIW1vZCB8fCAhbW9kLl9fZXNNb2R1bGUgPyBfX2RlZlByb3AodGFyZ2V0LCBcImRlZmF1bHRcIiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LFxuICBtb2RcbikpO1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgdG9rZW5fdXRpbF9leHBvcnRzID0ge307XG5fX2V4cG9ydCh0b2tlbl91dGlsX2V4cG9ydHMsIHtcbiAgYXNzZXJ0VmVyY2VsT2lkY1Rva2VuUmVzcG9uc2U6ICgpID0+IGFzc2VydFZlcmNlbE9pZGNUb2tlblJlc3BvbnNlLFxuICBmaW5kUHJvamVjdEluZm86ICgpID0+IGZpbmRQcm9qZWN0SW5mbyxcbiAgZ2V0VG9rZW5QYXlsb2FkOiAoKSA9PiBnZXRUb2tlblBheWxvYWQsXG4gIGdldFZlcmNlbE9pZGNUb2tlbjogKCkgPT4gZ2V0VmVyY2VsT2lkY1Rva2VuLFxuICBnZXRWZXJjZWxPaWRjVG9rZW5Gcm9tQ2xpOiAoKSA9PiBnZXRWZXJjZWxPaWRjVG9rZW5Gcm9tQ2xpLFxuICBnZXRWZXJjZWxUb2tlbjogKCkgPT4gZ2V0VmVyY2VsVG9rZW4sXG4gIGlzRXhwaXJlZDogKCkgPT4gaXNFeHBpcmVkLFxuICBsb2FkVG9rZW46ICgpID0+IGxvYWRUb2tlbixcbiAgc2F2ZVRva2VuOiAoKSA9PiBzYXZlVG9rZW5cbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlModG9rZW5fdXRpbF9leHBvcnRzKTtcbnZhciBwYXRoID0gX190b0VTTShyZXF1aXJlKFwicGF0aFwiKSk7XG52YXIgZnMgPSBfX3RvRVNNKHJlcXVpcmUoXCJmc1wiKSk7XG52YXIgaW1wb3J0X2NsaV9leGVjID0gcmVxdWlyZShcIkB2ZXJjZWwvY2xpLWV4ZWNcIik7XG52YXIgaW1wb3J0X2NsaV9maWxlcyA9IHJlcXVpcmUoXCIuL2NsaS1maWxlc1wiKTtcbnZhciBpbXBvcnRfdG9rZW5fZXJyb3IgPSByZXF1aXJlKFwiLi90b2tlbi1lcnJvclwiKTtcbnZhciBpbXBvcnRfdG9rZW5faW8gPSByZXF1aXJlKFwiLi90b2tlbi1pb1wiKTtcbnZhciBpbXBvcnRfb2F1dGggPSByZXF1aXJlKFwiLi9vYXV0aFwiKTtcbnZhciBpbXBvcnRfYXV0aF9lcnJvcnMgPSByZXF1aXJlKFwiLi9hdXRoLWVycm9yc1wiKTtcbmFzeW5jIGZ1bmN0aW9uIGdldFZlcmNlbFRva2VuKG9wdGlvbnMpIHtcbiAgY29uc3QgY29uZmlnRGlyID0gKDAsIGltcG9ydF9jbGlfZmlsZXMuZ2V0R2xvYmFsUGF0aENvbmZpZykoKTtcbiAgY29uc3QgYXV0aENvbmZpZyA9ICgwLCBpbXBvcnRfY2xpX2ZpbGVzLnRyeVJlYWRBdXRoQ29uZmlnKShjb25maWdEaXIpO1xuICBpZiAoIWF1dGhDb25maWcgfHwgIWF1dGhDb25maWcudG9rZW4gJiYgIWF1dGhDb25maWcucmVmcmVzaFRva2VuKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF9hdXRoX2Vycm9ycy5BY2Nlc3NUb2tlbk1pc3NpbmdFcnJvcigpO1xuICB9XG4gIGlmIChpc1ZhbGlkQWNjZXNzVG9rZW4oYXV0aENvbmZpZywgb3B0aW9ucz8uZXhwaXJhdGlvbkJ1ZmZlck1zKSkge1xuICAgIHJldHVybiBhdXRoQ29uZmlnLnRva2VuO1xuICB9XG4gIGlmICghYXV0aENvbmZpZy5yZWZyZXNoVG9rZW4pIHtcbiAgICAoMCwgaW1wb3J0X2NsaV9maWxlcy53cml0ZUF1dGhDb25maWcpKGNvbmZpZ0Rpciwge30pO1xuICAgIHRocm93IG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IoXCJObyByZWZyZXNoIHRva2VuIGF2YWlsYWJsZVwiKTtcbiAgfVxuICB0cnkge1xuICAgIGNvbnN0IHRva2VuUmVzcG9uc2UgPSBhd2FpdCAoMCwgaW1wb3J0X29hdXRoLnJlZnJlc2hUb2tlblJlcXVlc3QpKHtcbiAgICAgIHJlZnJlc2hfdG9rZW46IGF1dGhDb25maWcucmVmcmVzaFRva2VuXG4gICAgfSk7XG4gICAgY29uc3QgW3Rva2Vuc0Vycm9yLCB0b2tlbnNdID0gYXdhaXQgKDAsIGltcG9ydF9vYXV0aC5wcm9jZXNzVG9rZW5SZXNwb25zZSkodG9rZW5SZXNwb25zZSk7XG4gICAgaWYgKHRva2Vuc0Vycm9yIHx8ICF0b2tlbnMpIHtcbiAgICAgICgwLCBpbXBvcnRfY2xpX2ZpbGVzLndyaXRlQXV0aENvbmZpZykoY29uZmlnRGlyLCB7fSk7XG4gICAgICB0aHJvdyBuZXcgaW1wb3J0X2F1dGhfZXJyb3JzLlJlZnJlc2hBY2Nlc3NUb2tlbkZhaWxlZEVycm9yKHRva2Vuc0Vycm9yKTtcbiAgICB9XG4gICAgY29uc3QgdXBkYXRlZENvbmZpZyA9IHtcbiAgICAgIHRva2VuOiB0b2tlbnMuYWNjZXNzX3Rva2VuLFxuICAgICAgZXhwaXJlc0F0OiBNYXRoLmZsb29yKERhdGUubm93KCkgLyAxZTMpICsgdG9rZW5zLmV4cGlyZXNfaW4sXG4gICAgICByZWZyZXNoVG9rZW46IHRva2Vucy5yZWZyZXNoX3Rva2VuIHx8IGF1dGhDb25maWcucmVmcmVzaFRva2VuXG4gICAgfTtcbiAgICAoMCwgaW1wb3J0X2NsaV9maWxlcy53cml0ZUF1dGhDb25maWcpKGNvbmZpZ0RpciwgdXBkYXRlZENvbmZpZyk7XG4gICAgcmV0dXJuIHVwZGF0ZWRDb25maWcudG9rZW47XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgKDAsIGltcG9ydF9jbGlfZmlsZXMud3JpdGVBdXRoQ29uZmlnKShjb25maWdEaXIsIHt9KTtcbiAgICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBpbXBvcnRfYXV0aF9lcnJvcnMuQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3IgfHwgZXJyb3IgaW5zdGFuY2VvZiBpbXBvcnRfYXV0aF9lcnJvcnMuUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IpIHtcbiAgICAgIHRocm93IGVycm9yO1xuICAgIH1cbiAgICB0aHJvdyBuZXcgaW1wb3J0X2F1dGhfZXJyb3JzLlJlZnJlc2hBY2Nlc3NUb2tlbkZhaWxlZEVycm9yKGVycm9yKTtcbiAgfVxufVxuZnVuY3Rpb24gaXNWYWxpZEFjY2Vzc1Rva2VuKGF1dGhDb25maWcsIGV4cGlyYXRpb25CdWZmZXJNcyA9IDApIHtcbiAgaWYgKCFhdXRoQ29uZmlnLnRva2VuKVxuICAgIHJldHVybiBmYWxzZTtcbiAgaWYgKHR5cGVvZiBhdXRoQ29uZmlnLmV4cGlyZXNBdCAhPT0gXCJudW1iZXJcIilcbiAgICByZXR1cm4gdHJ1ZTtcbiAgY29uc3Qgbm93SW5TZWNvbmRzID0gTWF0aC5mbG9vcihEYXRlLm5vdygpIC8gMWUzKTtcbiAgY29uc3QgYnVmZmVySW5TZWNvbmRzID0gZXhwaXJhdGlvbkJ1ZmZlck1zIC8gMWUzO1xuICByZXR1cm4gYXV0aENvbmZpZy5leHBpcmVzQXQgPj0gbm93SW5TZWNvbmRzICsgYnVmZmVySW5TZWNvbmRzO1xufVxuY29uc3QgQ0xJX0lEX1BBVFRFUk4gPSAvXltBLVphLXowLTldW0EtWmEtejAtOS5fLV0qJC87XG5mdW5jdGlvbiBhc3NlcnRDbGlJZCh2YWx1ZSwga2luZCkge1xuICBpZiAoIUNMSV9JRF9QQVRURVJOLnRlc3QodmFsdWUpKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgIGBGYWlsZWQgdG8gcmVmcmVzaCBPSURDIHRva2VuOiAke0pTT04uc3RyaW5naWZ5KHZhbHVlKX0gaXMgbm90IGEgdmFsaWQgJHtraW5kfSBJRCBvciBuYW1lLiBUcnkgcmUtbGlua2luZyB5b3VyIHByb2plY3Qgd2l0aCBcXGB2YyBsaW5rXFxgYFxuICAgICk7XG4gIH1cbn1cbmFzeW5jIGZ1bmN0aW9uIGdldFZlcmNlbE9pZGNUb2tlbkZyb21DbGkocHJvamVjdElkLCB0ZWFtSWQpIHtcbiAgYXNzZXJ0Q2xpSWQocHJvamVjdElkLCBcInByb2plY3RcIik7XG4gIGlmICh0ZWFtSWQpIHtcbiAgICBhc3NlcnRDbGlJZCh0ZWFtSWQsIFwidGVhbVwiKTtcbiAgfVxuICBjb25zdCBhcmdzID0gW1wicHJvamVjdFwiLCBcInRva2VuXCIsIHByb2plY3RJZCwgXCItLWZvcm1hdD1qc29uXCJdO1xuICBpZiAodGVhbUlkKSB7XG4gICAgYXJncy5wdXNoKFwiLS1zY29wZVwiLCB0ZWFtSWQpO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgeyBzdGRvdXQgfSA9IGF3YWl0ICgwLCBpbXBvcnRfY2xpX2V4ZWMuZXhlY1ZlcmNlbENsaSkoYXJncywgeyBsb2NhbEJpbjogZmFsc2UgfSk7XG4gICAgbGV0IHBhcnNlZE91dHB1dDtcbiAgICBpZiAodHlwZW9mIHN0ZG91dCAhPT0gXCJzdHJpbmdcIikge1xuICAgICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgICAgXCJGYWlsZWQgdG8gcmVmcmVzaCBPSURDIHRva2VuOiBgdmVyY2VsIHByb2plY3QgdG9rZW5gIGRpZCBub3QgcmV0dXJuIHN0ZG91dFwiXG4gICAgICApO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgcGFyc2VkT3V0cHV0ID0gSlNPTi5wYXJzZShzdGRvdXQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgICAgXCJGYWlsZWQgdG8gcmVmcmVzaCBPSURDIHRva2VuOiBgdmVyY2VsIHByb2plY3QgdG9rZW5gIHJldHVybmVkIGludmFsaWQgSlNPTjogXCIgKyBzdGRvdXRcbiAgICAgICk7XG4gICAgfVxuICAgIGFzc2VydFZlcmNlbE9pZGNUb2tlblJlc3BvbnNlKHBhcnNlZE91dHB1dCk7XG4gICAgcmV0dXJuIHBhcnNlZE91dHB1dDtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IpIHtcbiAgICAgIHRocm93IGVycm9yO1xuICAgIH1cbiAgICBsZXQgbWVzc2FnZSA9IGVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogXCJcIjtcbiAgICBjb25zdCBzdGRlcnIgPSBlcnJvciBpbnN0YW5jZW9mIGltcG9ydF9jbGlfZXhlYy5WZXJjZWxDbGlFcnJvciA/IGVycm9yLnN0ZGVycj8udHJpbSgpIDogdm9pZCAwO1xuICAgIGlmIChzdGRlcnIgJiYgIW1lc3NhZ2UuaW5jbHVkZXMoc3RkZXJyKSkge1xuICAgICAgbWVzc2FnZSA9IGAke21lc3NhZ2V9XG4ke3N0ZGVycn1gLnRyaW0oKTtcbiAgICB9XG4gICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgIG1lc3NhZ2UgPyBgRmFpbGVkIHRvIHJlZnJlc2ggT0lEQyB0b2tlbiB3aXRoIHRoZSBWZXJjZWwgQ0xJOiAke21lc3NhZ2V9YCA6IFwiRmFpbGVkIHRvIHJlZnJlc2ggT0lEQyB0b2tlbiB3aXRoIHRoZSBWZXJjZWwgQ0xJXCIsXG4gICAgICBlcnJvclxuICAgICk7XG4gIH1cbn1cbmFzeW5jIGZ1bmN0aW9uIGdldFZlcmNlbE9pZGNUb2tlbihhdXRoVG9rZW4sIHByb2plY3RJZCwgdGVhbUlkKSB7XG4gIGNvbnN0IHVybCA9IGBodHRwczovL2FwaS52ZXJjZWwuY29tL3YxL3Byb2plY3RzLyR7cHJvamVjdElkfS90b2tlbj9zb3VyY2U9dmVyY2VsLW9pZGMtcmVmcmVzaCR7dGVhbUlkID8gYCZ0ZWFtSWQ9JHt0ZWFtSWR9YCA6IFwiXCJ9YDtcbiAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2godXJsLCB7XG4gICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICBoZWFkZXJzOiB7XG4gICAgICBBdXRob3JpemF0aW9uOiBgQmVhcmVyICR7YXV0aFRva2VufWBcbiAgICB9XG4gIH0pO1xuICBpZiAoIXJlcy5vaykge1xuICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IoXG4gICAgICBgRmFpbGVkIHRvIHJlZnJlc2ggT0lEQyB0b2tlbjogJHtyZXMuc3RhdHVzVGV4dH1gXG4gICAgKTtcbiAgfVxuICBjb25zdCB0b2tlblJlcyA9IGF3YWl0IHJlcy5qc29uKCk7XG4gIGFzc2VydFZlcmNlbE9pZGNUb2tlblJlc3BvbnNlKHRva2VuUmVzKTtcbiAgcmV0dXJuIHRva2VuUmVzO1xufVxuZnVuY3Rpb24gYXNzZXJ0VmVyY2VsT2lkY1Rva2VuUmVzcG9uc2UocmVzKSB7XG4gIGlmICghcmVzIHx8IHR5cGVvZiByZXMgIT09IFwib2JqZWN0XCIpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmVyY2VsIE9JREMgdG9rZW4gaXMgbWFsZm9ybWVkLiBFeHBlY3RlZCBhbiBvYmplY3QuXCIpO1xuICB9XG4gIGlmICghKFwidG9rZW5cIiBpbiByZXMpIHx8IHR5cGVvZiByZXMudG9rZW4gIT09IFwic3RyaW5nXCIpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFxuICAgICAgXCJWZXJjZWwgT0lEQyB0b2tlbiBpcyBtYWxmb3JtZWQuIEV4cGVjdGVkIGEgc3RyaW5nLXZhbHVlZCB0b2tlbiBwcm9wZXJ0eS5cIlxuICAgICk7XG4gIH1cbn1cbmZ1bmN0aW9uIGZpbmRQcm9qZWN0SW5mbygpIHtcbiAgY29uc3QgZGlyID0gKDAsIGltcG9ydF90b2tlbl9pby5maW5kUm9vdERpcikoKTtcbiAgaWYgKCFkaXIpIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgXCJVbmFibGUgdG8gZmluZCBwcm9qZWN0IHJvb3QgZGlyZWN0b3J5LiBIYXZlIHlvdSBsaW5rZWQgeW91ciBwcm9qZWN0IHdpdGggYHZjIGxpbms/YFwiXG4gICAgKTtcbiAgfVxuICBjb25zdCBwcmpQYXRoID0gcGF0aC5qb2luKGRpciwgXCIudmVyY2VsXCIsIFwicHJvamVjdC5qc29uXCIpO1xuICBpZiAoIWZzLmV4aXN0c1N5bmMocHJqUGF0aCkpIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgXCJwcm9qZWN0Lmpzb24gbm90IGZvdW5kLCBoYXZlIHlvdSBsaW5rZWQgeW91ciBwcm9qZWN0IHdpdGggYHZjIGxpbms/YFwiXG4gICAgKTtcbiAgfVxuICBjb25zdCBwcmogPSBKU09OLnBhcnNlKGZzLnJlYWRGaWxlU3luYyhwcmpQYXRoLCBcInV0ZjhcIikpO1xuICBpZiAodHlwZW9mIHByai5wcm9qZWN0SWQgIT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIHByai5vcmdJZCAhPT0gXCJzdHJpbmdcIikge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXG4gICAgICBcIkV4cGVjdGVkIGEgc3RyaW5nLXZhbHVlZCBwcm9qZWN0SWQgcHJvcGVydHkuIFRyeSBydW5uaW5nIGB2YyBsaW5rYCB0byByZS1saW5rIHlvdXIgcHJvamVjdC5cIlxuICAgICk7XG4gIH1cbiAgcmV0dXJuIHsgcHJvamVjdElkOiBwcmoucHJvamVjdElkLCB0ZWFtSWQ6IHByai5vcmdJZCB9O1xufVxuZnVuY3Rpb24gZ2V0VG9rZW5DYWNoZVBhdGgoZGlyLCBwcm9qZWN0SWQpIHtcbiAgYXNzZXJ0Q2xpSWQocHJvamVjdElkLCBcInByb2plY3RcIik7XG4gIHJldHVybiBwYXRoLmpvaW4oZGlyLCBcImNvbS52ZXJjZWwudG9rZW5cIiwgYCR7cHJvamVjdElkfS5qc29uYCk7XG59XG5mdW5jdGlvbiBzYXZlVG9rZW4odG9rZW4sIHByb2plY3RJZCkge1xuICBjb25zdCBkaXIgPSAoMCwgaW1wb3J0X3Rva2VuX2lvLmdldFVzZXJEYXRhRGlyKSgpO1xuICBpZiAoIWRpcikge1xuICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IoXG4gICAgICBcIlVuYWJsZSB0byBmaW5kIHVzZXIgZGF0YSBkaXJlY3RvcnkuIFBsZWFzZSByZWFjaCBvdXQgdG8gVmVyY2VsIHN1cHBvcnQuXCJcbiAgICApO1xuICB9XG4gIGNvbnN0IHRva2VuUGF0aCA9IGdldFRva2VuQ2FjaGVQYXRoKGRpciwgcHJvamVjdElkKTtcbiAgY29uc3QgdG9rZW5Kc29uID0gSlNPTi5zdHJpbmdpZnkodG9rZW4pO1xuICBmcy5ta2RpclN5bmMocGF0aC5kaXJuYW1lKHRva2VuUGF0aCksIHsgbW9kZTogNTA0LCByZWN1cnNpdmU6IHRydWUgfSk7XG4gIGZzLndyaXRlRmlsZVN5bmModG9rZW5QYXRoLCB0b2tlbkpzb24pO1xuICBmcy5jaG1vZFN5bmModG9rZW5QYXRoLCA0MzIpO1xuICByZXR1cm47XG59XG5mdW5jdGlvbiBsb2FkVG9rZW4ocHJvamVjdElkKSB7XG4gIGNvbnN0IGRpciA9ICgwLCBpbXBvcnRfdG9rZW5faW8uZ2V0VXNlckRhdGFEaXIpKCk7XG4gIGlmICghZGlyKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgIFwiVW5hYmxlIHRvIGZpbmQgdXNlciBkYXRhIGRpcmVjdG9yeS4gUGxlYXNlIHJlYWNoIG91dCB0byBWZXJjZWwgc3VwcG9ydC5cIlxuICAgICk7XG4gIH1cbiAgY29uc3QgdG9rZW5QYXRoID0gZ2V0VG9rZW5DYWNoZVBhdGgoZGlyLCBwcm9qZWN0SWQpO1xuICBpZiAoIWZzLmV4aXN0c1N5bmModG9rZW5QYXRoKSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGNvbnN0IHRva2VuID0gSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmModG9rZW5QYXRoLCBcInV0ZjhcIikpO1xuICBhc3NlcnRWZXJjZWxPaWRjVG9rZW5SZXNwb25zZSh0b2tlbik7XG4gIHJldHVybiB0b2tlbjtcbn1cbmZ1bmN0aW9uIGdldFRva2VuUGF5bG9hZCh0b2tlbikge1xuICBjb25zdCB0b2tlblBhcnRzID0gdG9rZW4uc3BsaXQoXCIuXCIpO1xuICBpZiAodG9rZW5QYXJ0cy5sZW5ndGggIT09IDMpIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFwiSW52YWxpZCB0b2tlbi5cIik7XG4gIH1cbiAgY29uc3QgYmFzZTY0ID0gdG9rZW5QYXJ0c1sxXS5yZXBsYWNlKC8tL2csIFwiK1wiKS5yZXBsYWNlKC9fL2csIFwiL1wiKTtcbiAgY29uc3QgcGFkZGVkID0gYmFzZTY0LnBhZEVuZChcbiAgICBiYXNlNjQubGVuZ3RoICsgKDQgLSBiYXNlNjQubGVuZ3RoICUgNCkgJSA0LFxuICAgIFwiPVwiXG4gICk7XG4gIHJldHVybiBKU09OLnBhcnNlKEJ1ZmZlci5mcm9tKHBhZGRlZCwgXCJiYXNlNjRcIikudG9TdHJpbmcoXCJ1dGY4XCIpKTtcbn1cbmZ1bmN0aW9uIGlzRXhwaXJlZCh0b2tlbiwgYnVmZmVyTXMgPSAwKSB7XG4gIHJldHVybiB0b2tlbi5leHAgKiAxZTMgPCBEYXRlLm5vdygpICsgYnVmZmVyTXM7XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgYXNzZXJ0VmVyY2VsT2lkY1Rva2VuUmVzcG9uc2UsXG4gIGZpbmRQcm9qZWN0SW5mbyxcbiAgZ2V0VG9rZW5QYXlsb2FkLFxuICBnZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlbkZyb21DbGksXG4gIGdldFZlcmNlbFRva2VuLFxuICBpc0V4cGlyZWQsXG4gIGxvYWRUb2tlbixcbiAgc2F2ZVRva2VuXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgdG9rZW5fZXhwb3J0cyA9IHt9O1xuX19leHBvcnQodG9rZW5fZXhwb3J0cywge1xuICByZWZyZXNoVG9rZW46ICgpID0+IHJlZnJlc2hUb2tlblxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyh0b2tlbl9leHBvcnRzKTtcbnZhciBpbXBvcnRfY2xpX2ZpbGVzID0gcmVxdWlyZShcIi4vY2xpLWZpbGVzXCIpO1xudmFyIGltcG9ydF9jbGlfZXhlYyA9IHJlcXVpcmUoXCJAdmVyY2VsL2NsaS1leGVjXCIpO1xudmFyIGltcG9ydF90b2tlbl9lcnJvciA9IHJlcXVpcmUoXCIuL3Rva2VuLWVycm9yXCIpO1xudmFyIGltcG9ydF90b2tlbl91dGlsID0gcmVxdWlyZShcIi4vdG9rZW4tdXRpbFwiKTtcbmFzeW5jIGZ1bmN0aW9uIHJlZnJlc2hUb2tlbihvcHRpb25zKSB7XG4gIGxldCBwcm9qZWN0SWQgPSBvcHRpb25zPy5wcm9qZWN0O1xuICBsZXQgdGVhbUlkID0gb3B0aW9ucz8udGVhbTtcbiAgaWYgKCFwcm9qZWN0SWQgJiYgIXRlYW1JZCkge1xuICAgIGNvbnN0IHByb2plY3RJbmZvID0gKDAsIGltcG9ydF90b2tlbl91dGlsLmZpbmRQcm9qZWN0SW5mbykoKTtcbiAgICBwcm9qZWN0SWQgPSBwcm9qZWN0SW5mby5wcm9qZWN0SWQ7XG4gICAgdGVhbUlkID0gcHJvamVjdEluZm8udGVhbUlkO1xuICB9IGVsc2UgaWYgKCFwcm9qZWN0SWQgfHwgIXRlYW1JZCkge1xuICAgIGNvbnN0IHByb2plY3RJbmZvID0gKDAsIGltcG9ydF90b2tlbl91dGlsLmZpbmRQcm9qZWN0SW5mbykoKTtcbiAgICBwcm9qZWN0SWQgPSBwcm9qZWN0SWQgPz8gcHJvamVjdEluZm8ucHJvamVjdElkO1xuICAgIHRlYW1JZCA9IHRlYW1JZCA/PyBwcm9qZWN0SW5mby50ZWFtSWQ7XG4gIH1cbiAgaWYgKCFwcm9qZWN0SWQpIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgXCJGYWlsZWQgdG8gcmVmcmVzaCBPSURDIHRva2VuOiBObyBwcm9qZWN0IHNwZWNpZmllZC4gVHJ5IHJlLWxpbmtpbmcgeW91ciBwcm9qZWN0IHdpdGggYHZjIGxpbmtgXCJcbiAgICApO1xuICB9XG4gIGxldCBtYXliZVRva2VuID0gKDAsIGltcG9ydF90b2tlbl91dGlsLmxvYWRUb2tlbikocHJvamVjdElkKTtcbiAgaWYgKCFtYXliZVRva2VuIHx8ICgwLCBpbXBvcnRfdG9rZW5fdXRpbC5pc0V4cGlyZWQpKCgwLCBpbXBvcnRfdG9rZW5fdXRpbC5nZXRUb2tlblBheWxvYWQpKG1heWJlVG9rZW4udG9rZW4pLCBvcHRpb25zPy5leHBpcmF0aW9uQnVmZmVyTXMpKSB7XG4gICAgdHJ5IHtcbiAgICAgIG1heWJlVG9rZW4gPSBhd2FpdCAoMCwgaW1wb3J0X3Rva2VuX3V0aWwuZ2V0VmVyY2VsT2lkY1Rva2VuRnJvbUNsaSkocHJvamVjdElkLCB0ZWFtSWQpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBpZiAoIWlzQ2xpQ29tcGF0aWJpbGl0eUZhaWx1cmUoZXJyb3IpIHx8IHJlcXVpcmVzQ2xpTG9naW4oKSkge1xuICAgICAgICB0aHJvdyBlcnJvcjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGF1dGhUb2tlbiA9IGF3YWl0ICgwLCBpbXBvcnRfdG9rZW5fdXRpbC5nZXRWZXJjZWxUb2tlbikoe1xuICAgICAgICBleHBpcmF0aW9uQnVmZmVyTXM6IG9wdGlvbnM/LmV4cGlyYXRpb25CdWZmZXJNc1xuICAgICAgfSk7XG4gICAgICBtYXliZVRva2VuID0gYXdhaXQgKDAsIGltcG9ydF90b2tlbl91dGlsLmdldFZlcmNlbE9pZGNUb2tlbikoYXV0aFRva2VuLCBwcm9qZWN0SWQsIHRlYW1JZCk7XG4gICAgfVxuICAgIGlmICghbWF5YmVUb2tlbikge1xuICAgICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcIkZhaWxlZCB0byByZWZyZXNoIE9JREMgdG9rZW5cIik7XG4gICAgfVxuICAgICgwLCBpbXBvcnRfdG9rZW5fdXRpbC5zYXZlVG9rZW4pKG1heWJlVG9rZW4sIHByb2plY3RJZCk7XG4gIH1cbiAgcHJvY2Vzcy5lbnYuVkVSQ0VMX09JRENfVE9LRU4gPSBtYXliZVRva2VuLnRva2VuO1xuICByZXR1cm47XG59XG5mdW5jdGlvbiBpc0NsaUNvbXBhdGliaWxpdHlGYWlsdXJlKGVycm9yKSB7XG4gIHJldHVybiBlcnJvciBpbnN0YW5jZW9mIGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvciAmJiBlcnJvci5jYXVzZSBpbnN0YW5jZW9mIGltcG9ydF9jbGlfZXhlYy5WZXJjZWxDbGlFcnJvciAmJiAoZXJyb3IuY2F1c2UuY29kZSA9PT0gXCJWRVJDRUxfQ0xJX05PVF9GT1VORFwiIHx8IGVycm9yLmNhdXNlLmNvZGUgPT09IFwiVkVSQ0VMX0NMSV9FUlJPUkVEXCIpO1xufVxuZnVuY3Rpb24gcmVxdWlyZXNDbGlMb2dpbigpIHtcbiAgY29uc3QgY29uZmlnRGlyID0gKDAsIGltcG9ydF9jbGlfZmlsZXMuZ2V0R2xvYmFsUGF0aENvbmZpZykoKTtcbiAgaWYgKHByb2Nlc3MuZW52Ll9fVkVSQ0VMX0ZGX0RQT1AgPT09IFwiMVwiIHx8ICgwLCBpbXBvcnRfY2xpX2ZpbGVzLmdldExpa2VseUVmZmVjdGl2ZUNyZWRTdG9yYWdlKShjb25maWdEaXIpID09PSBcImtleXJpbmdcIikge1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIGlmIChwcm9jZXNzLmVudi5fX1ZFUkNFTF9GRl9EUE9QID09PSBcIjBcIikge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICB0cnkge1xuICAgIHJldHVybiAoMCwgaW1wb3J0X2NsaV9maWxlcy5yZWFkR2xvYmFsQ29uZmlnRmlsZSkoKDAsIGltcG9ydF9jbGlfZmlsZXMuZ2V0Q29uZmlnRmlsZVBhdGgpKGNvbmZpZ0RpcikpLmRwb3BMb2dpbiA9PT0gdHJ1ZTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBpZiAoZXJyb3IuY29kZSA9PT0gXCJFTk9FTlRcIikge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aHJvdyBlcnJvcjtcbiAgfVxufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIHJlZnJlc2hUb2tlblxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19jcmVhdGUgPSBPYmplY3QuY3JlYXRlO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9fZ2V0UHJvdG9PZiA9IE9iamVjdC5nZXRQcm90b3R5cGVPZjtcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9FU00gPSAobW9kLCBpc05vZGVNb2RlLCB0YXJnZXQpID0+ICh0YXJnZXQgPSBtb2QgIT0gbnVsbCA/IF9fY3JlYXRlKF9fZ2V0UHJvdG9PZihtb2QpKSA6IHt9LCBfX2NvcHlQcm9wcyhcbiAgLy8gSWYgdGhlIGltcG9ydGVyIGlzIGluIG5vZGUgY29tcGF0aWJpbGl0eSBtb2RlIG9yIHRoaXMgaXMgbm90IGFuIEVTTVxuICAvLyBmaWxlIHRoYXQgaGFzIGJlZW4gY29udmVydGVkIHRvIGEgQ29tbW9uSlMgZmlsZSB1c2luZyBhIEJhYmVsLVxuICAvLyBjb21wYXRpYmxlIHRyYW5zZm9ybSAoaS5lLiBcIl9fZXNNb2R1bGVcIiBoYXMgbm90IGJlZW4gc2V0KSwgdGhlbiBzZXRcbiAgLy8gXCJkZWZhdWx0XCIgdG8gdGhlIENvbW1vbkpTIFwibW9kdWxlLmV4cG9ydHNcIiBmb3Igbm9kZSBjb21wYXRpYmlsaXR5LlxuICBpc05vZGVNb2RlIHx8ICFtb2QgfHwgIW1vZC5fX2VzTW9kdWxlID8gX19kZWZQcm9wKHRhcmdldCwgXCJkZWZhdWx0XCIsIHsgdmFsdWU6IG1vZCwgZW51bWVyYWJsZTogdHJ1ZSB9KSA6IHRhcmdldCxcbiAgbW9kXG4pKTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGdldF92ZXJjZWxfb2lkY190b2tlbl93aXRoX3JlZnJlc2hfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3dpdGhfcmVmcmVzaF9leHBvcnRzLCB7XG4gIGdldFZlcmNlbE9pZGNUb2tlbjogKCkgPT4gZ2V0VmVyY2VsT2lkY1Rva2VuXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGdldF92ZXJjZWxfb2lkY190b2tlbl93aXRoX3JlZnJlc2hfZXhwb3J0cyk7XG52YXIgaW1wb3J0X3Byb21pc2VzID0gcmVxdWlyZShcIm5vZGU6ZnMvcHJvbWlzZXNcIik7XG52YXIgaW1wb3J0X2V4Y2hhbmdlX3ZlcmNlbF9vaWRjX3Rva2VuID0gcmVxdWlyZShcIi4vZXhjaGFuZ2UtdmVyY2VsLW9pZGMtdG9rZW5cIik7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4vZ2V0LWNvbnRleHRcIik7XG52YXIgaW1wb3J0X2dldF92ZXJjZWxfb2lkY190b2tlbl9zeW5jID0gcmVxdWlyZShcIi4vZ2V0LXZlcmNlbC1vaWRjLXRva2VuLXN5bmNcIik7XG52YXIgaW1wb3J0X3Rva2VuX2Vycm9yID0gcmVxdWlyZShcIi4vdG9rZW4tZXJyb3JcIik7XG5hc3luYyBmdW5jdGlvbiBnZXRWZXJjZWxPaWRjVG9rZW4ob3B0aW9ucykge1xuICBsZXQgdG9rZW4gPSBcIlwiO1xuICBsZXQgZXJyO1xuICBjb25zdCB0b2tlbkZyb21GaWxlID0gKDAsIGltcG9ydF9nZXRfY29udGV4dC5nZXRDb250ZXh0KSgpLmhlYWRlcnM/LltcIngtdmVyY2VsLW9pZGMtdG9rZW5cIl0gPyBudWxsIDogYXdhaXQgdHJ5T2lkY1Rva2VuRnJvbUZpbGUoKTtcbiAgdHJ5IHtcbiAgICB0b2tlbiA9IHRva2VuRnJvbUZpbGUgPz8gKDAsIGltcG9ydF9nZXRfdmVyY2VsX29pZGNfdG9rZW5fc3luYy5nZXRWZXJjZWxPaWRjVG9rZW5TeW5jKSgpO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGVyciA9IGVycm9yO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgW3sgZ2V0VG9rZW5QYXlsb2FkLCBpc0V4cGlyZWQgfSwgeyByZWZyZXNoVG9rZW4gfV0gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgICBhd2FpdCBpbXBvcnQoXCIuL3Rva2VuLXV0aWwuanNcIiksXG4gICAgICBhd2FpdCBpbXBvcnQoXCIuL3Rva2VuLmpzXCIpXG4gICAgXSk7XG4gICAgaWYgKCF0b2tlbiB8fCBpc0V4cGlyZWQoZ2V0VG9rZW5QYXlsb2FkKHRva2VuKSwgb3B0aW9ucz8uZXhwaXJhdGlvbkJ1ZmZlck1zKSkge1xuICAgICAgYXdhaXQgcmVmcmVzaFRva2VuKG9wdGlvbnMpO1xuICAgICAgdG9rZW4gPSAoMCwgaW1wb3J0X2dldF92ZXJjZWxfb2lkY190b2tlbl9zeW5jLmdldFZlcmNlbE9pZGNUb2tlblN5bmMpKCk7XG4gICAgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGxldCBtZXNzYWdlID0gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFwiXCI7XG4gICAgaWYgKGVycm9yIGluc3RhbmNlb2YgRXJyb3IpIHtcbiAgICAgIG1lc3NhZ2UgPSBgJHttZXNzYWdlfVxuJHtlcnJvci5tZXNzYWdlfWA7XG4gICAgfVxuICAgIGlmIChtZXNzYWdlKSB7XG4gICAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKG1lc3NhZ2UpO1xuICAgIH1cbiAgICB0aHJvdyBlcnJvcjtcbiAgfVxuICBpZiAob3B0aW9ucz8uYXVkaWVuY2UpIHtcbiAgICB0b2tlbiA9IGF3YWl0ICgwLCBpbXBvcnRfZXhjaGFuZ2VfdmVyY2VsX29pZGNfdG9rZW4uZXhjaGFuZ2VQbGF0Zm9ybVZlcmNlbE9pZGNUb2tlbikoe1xuICAgICAgdG9rZW4sXG4gICAgICBhdWRpZW5jZTogb3B0aW9ucy5hdWRpZW5jZSxcbiAgICAgIGp0aTogb3B0aW9ucy5qdGksXG4gICAgICBza2lwQ2FjaGU6IG9wdGlvbnMuc2tpcENhY2hlLFxuICAgICAgc2lnbmFsOiBvcHRpb25zLnNpZ25hbCxcbiAgICAgIGV4cGlyYXRpb25CdWZmZXJNczogb3B0aW9ucy5leHBpcmF0aW9uQnVmZmVyTXNcbiAgICB9KTtcbiAgfVxuICByZXR1cm4gdG9rZW47XG59XG5hc3luYyBmdW5jdGlvbiB0cnlPaWRjVG9rZW5Gcm9tRmlsZSgpIHtcbiAgY29uc3QgdG9rZW5GaWxlID0gcHJvY2Vzcy5lbnYuVkVSQ0VMX09JRENfVE9LRU5fRklMRTtcbiAgaWYgKCF0b2tlbkZpbGUpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBjb25zdCB0b2tlbiA9IChhd2FpdCAoMCwgaW1wb3J0X3Byb21pc2VzLnJlYWRGaWxlKSh0b2tlbkZpbGUsIFwidXRmOFwiKSkudHJpbSgpO1xuICBpZiAoIXRva2VuKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgIGBUaGUgVmVyY2VsIE9JREMgdG9rZW4gZmlsZSBpcyBlbXB0eTogJHt0b2tlbkZpbGV9YFxuICAgICk7XG4gIH1cbiAgcmV0dXJuIHRva2VuO1xufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIGdldFZlcmNlbE9pZGNUb2tlblxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGNyZWF0ZV92ZXJjZWxfYXBwX3Rva2VuX3Byb3ZpZGVyX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGNyZWF0ZV92ZXJjZWxfYXBwX3Rva2VuX3Byb3ZpZGVyX2V4cG9ydHMsIHtcbiAgY3JlYXRlVmVyY2VsQXBwQXV0aEhlYWRlcnM6ICgpID0+IGNyZWF0ZVZlcmNlbEFwcEF1dGhIZWFkZXJzLFxuICBjcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyOiAoKSA9PiBjcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGNyZWF0ZV92ZXJjZWxfYXBwX3Rva2VuX3Byb3ZpZGVyX2V4cG9ydHMpO1xudmFyIGltcG9ydF9hdXRoX2Vycm9ycyA9IHJlcXVpcmUoXCIuL2F1dGgtZXJyb3JzXCIpO1xudmFyIGltcG9ydF91bnRpbF9hYm9ydGVkID0gcmVxdWlyZShcIi4vdW50aWwtYWJvcnRlZFwiKTtcbnZhciBpbXBvcnRfdmVyc2lvbiA9IHJlcXVpcmUoXCIuL3ZlcnNpb25cIik7XG5jb25zdCBUT0tFTl9FTkRQT0lOVCA9IFwiaHR0cHM6Ly9hcGkudmVyY2VsLmNvbS9sb2dpbi9vYXV0aC90b2tlblwiO1xuY29uc3QgT0lEQ19CRUFSRVJfQVNTRVJUSU9OX1RZUEUgPSBcInVybjp2ZXJjZWw6cGFyYW1zOm9hdXRoOmNsaWVudC1hc3NlcnRpb24tdHlwZTpvaWRjLWJlYXJlclwiO1xuY29uc3QgREVGQVVMVF9FWFBJUkFUSU9OX0JVRkZFUl9NUyA9IDZlNDtcbmNvbnN0IFJFUVVFU1RfVElNRU9VVF9NUyA9IDNlNDtcbmNvbnN0IFJFVFJZX0RFTEFZX01TID0gNWUzO1xuY29uc3QgTUFYX1JFVFJZX0RFTEFZX01TID0gM2U0O1xuY29uc3QgTUFYX1JFVFJZX0FGVEVSX01TID0gM2U1O1xuZnVuY3Rpb24gY3JlYXRlVmVyY2VsQXBwVG9rZW5Qcm92aWRlcihvcHRpb25zKSB7XG4gIGNvbnN0IHsgY2xpZW50SWQsIHRlYW1JZCB9ID0gb3B0aW9ucztcbiAgaWYgKCFjbGllbnRJZCkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJgY2xpZW50SWRgIGlzIHJlcXVpcmVkLlwiKTtcbiAgfVxuICBpZiAob3B0aW9ucy5vaWRjVG9rZW4gPT09IHZvaWQgMCA9PT0gKG9wdGlvbnMuY2xpZW50U2VjcmV0ID09PSB2b2lkIDApKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlBhc3MgZXhhY3RseSBvbmUgb2YgYG9pZGNUb2tlbmAgb3IgYGNsaWVudFNlY3JldGAuXCIpO1xuICB9XG4gIGlmIChvcHRpb25zLmNsaWVudFNlY3JldCAhPT0gdm9pZCAwICYmICFvcHRpb25zLmNsaWVudFNlY3JldCkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJgY2xpZW50U2VjcmV0YCBtdXN0IG5vdCBiZSBlbXB0eS5cIik7XG4gIH1cbiAgaWYgKG9wdGlvbnMub2lkY1Rva2VuID09PSBcIlwiKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcImBvaWRjVG9rZW5gIG11c3Qgbm90IGJlIGVtcHR5LlwiKTtcbiAgfVxuICBjb25zdCBidWZmZXJNcyA9IG9wdGlvbnMuZXhwaXJhdGlvbkJ1ZmZlck1zID8/IERFRkFVTFRfRVhQSVJBVElPTl9CVUZGRVJfTVM7XG4gIGlmICghKGJ1ZmZlck1zID49IDApKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcImBleHBpcmF0aW9uQnVmZmVyTXNgIG11c3QgYmUgMCBvciBtb3JlLlwiKTtcbiAgfVxuICBsZXQgY2FjaGVkO1xuICBsZXQgcGVuZGluZztcbiAgbGV0IGZhaWx1cmU7XG4gIGxldCBmYWlsdXJlcyA9IDA7XG4gIGFzeW5jIGZ1bmN0aW9uIGdldE5ld1Rva2VuKCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzaWduYWwgPSBBYm9ydFNpZ25hbC50aW1lb3V0KFJFUVVFU1RfVElNRU9VVF9NUyk7XG4gICAgICBjb25zdCBhdXRoID0gb3B0aW9ucy5jbGllbnRTZWNyZXQgIT09IHZvaWQgMCA/IHsgY2xpZW50U2VjcmV0OiBvcHRpb25zLmNsaWVudFNlY3JldCB9IDoge1xuICAgICAgICBvaWRjVG9rZW46IGF3YWl0ICgwLCBpbXBvcnRfdW50aWxfYWJvcnRlZC51bnRpbEFib3J0ZWQpKFxuICAgICAgICAgIHJlYWRPaWRjVG9rZW4ob3B0aW9ucy5vaWRjVG9rZW4pLFxuICAgICAgICAgIHNpZ25hbFxuICAgICAgICApXG4gICAgICB9O1xuICAgICAgY29uc3QgcmVxdWVzdGVkQXQgPSBEYXRlLm5vdygpO1xuICAgICAgY29uc3QgeyBhY2Nlc3NUb2tlbiwgZXhwaXJlc0luIH0gPSBhd2FpdCByZXF1ZXN0VmVyY2VsQXBwVG9rZW4oe1xuICAgICAgICBjbGllbnRJZCxcbiAgICAgICAgdGVhbUlkOiB0ZWFtSWQgfHwgKFwib2lkY1Rva2VuXCIgaW4gYXV0aCA/IGdldE93bmVySWQoYXV0aC5vaWRjVG9rZW4pIDogdm9pZCAwKSxcbiAgICAgICAgYXV0aCxcbiAgICAgICAgc2lnbmFsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGxpZmV0aW1lTXMgPSBleHBpcmVzSW4gKiAxZTM7XG4gICAgICBjb25zdCBleHBpcmVzQXQgPSByZXF1ZXN0ZWRBdCArIGxpZmV0aW1lTXM7XG4gICAgICBjb25zdCByZWZyZXNoTXMgPSBNYXRoLm1pbihidWZmZXJNcywgbGlmZXRpbWVNcyAvIDIpO1xuICAgICAgY2FjaGVkID0ge1xuICAgICAgICB0b2tlbjogYWNjZXNzVG9rZW4sXG4gICAgICAgIGV4cGlyZXNBdCxcbiAgICAgICAgcmVmcmVzaEF0OiBleHBpcmVzQXQgLSByZWZyZXNoTXMsXG4gICAgICAgIHdhaXRBdDogZXhwaXJlc0F0IC0gcmVmcmVzaE1zIC8gMlxuICAgICAgfTtcbiAgICAgIGZhaWx1cmUgPSB2b2lkIDA7XG4gICAgICBmYWlsdXJlcyA9IDA7XG4gICAgICByZXR1cm4gYWNjZXNzVG9rZW47XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGZhaWx1cmVzICs9IDE7XG4gICAgICBmYWlsdXJlID0ge1xuICAgICAgICBlcnJvcixcbiAgICAgICAgcmV0cnlBdDogRGF0ZS5ub3coKSArIGdldFJldHJ5RGVsYXlNcyhmYWlsdXJlcywgZXJyb3IpXG4gICAgICB9O1xuICAgICAgaWYgKGNhY2hlZCAhPT0gdm9pZCAwICYmIERhdGUubm93KCkgPCBjYWNoZWQuZXhwaXJlc0F0KSB7XG4gICAgICAgIHJldHVybiBjYWNoZWQudG9rZW47XG4gICAgICB9XG4gICAgICB0aHJvdyBlcnJvcjtcbiAgICB9XG4gIH1cbiAgcmV0dXJuICgpID0+IHtcbiAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgIGlmIChjYWNoZWQgIT09IHZvaWQgMCAmJiBub3cgPCBjYWNoZWQucmVmcmVzaEF0KSB7XG4gICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGNhY2hlZC50b2tlbik7XG4gICAgfVxuICAgIGNvbnN0IHZhbGlkVG9rZW4gPSBjYWNoZWQgIT09IHZvaWQgMCAmJiBub3cgPCBjYWNoZWQuZXhwaXJlc0F0ID8gY2FjaGVkLnRva2VuIDogdm9pZCAwO1xuICAgIGlmIChwZW5kaW5nID09PSB2b2lkIDAgJiYgZmFpbHVyZSAhPT0gdm9pZCAwICYmIG5vdyA8IGZhaWx1cmUucmV0cnlBdCkge1xuICAgICAgcmV0dXJuIHZhbGlkVG9rZW4gIT09IHZvaWQgMCA/IFByb21pc2UucmVzb2x2ZSh2YWxpZFRva2VuKSA6IFByb21pc2UucmVqZWN0KGZhaWx1cmUuZXJyb3IpO1xuICAgIH1cbiAgICBpZiAocGVuZGluZyA9PT0gdm9pZCAwKSB7XG4gICAgICBwZW5kaW5nID0gZ2V0TmV3VG9rZW4oKS5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgcGVuZGluZyA9IHZvaWQgMDtcbiAgICAgIH0pO1xuICAgICAgcGVuZGluZy5jYXRjaCgoKSA9PiB7XG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKGNhY2hlZCA9PT0gdm9pZCAwIHx8IG5vdyA+PSBjYWNoZWQuZXhwaXJlc0F0KSB7XG4gICAgICByZXR1cm4gcGVuZGluZztcbiAgICB9XG4gICAgaWYgKG5vdyA8IGNhY2hlZC53YWl0QXQpIHtcbiAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoY2FjaGVkLnRva2VuKTtcbiAgICB9XG4gICAgcmV0dXJuIHdhaXRBdE1vc3QocGVuZGluZywgKGNhY2hlZC5leHBpcmVzQXQgLSBub3cpIC8gMiwgY2FjaGVkLnRva2VuKTtcbiAgfTtcbn1cbmZ1bmN0aW9uIGNyZWF0ZVZlcmNlbEFwcEF1dGhIZWFkZXJzKG9wdGlvbnMpIHtcbiAgY29uc3QgZ2V0VmVyY2VsQXBwVG9rZW4gPSBjcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyKG9wdGlvbnMpO1xuICByZXR1cm4gYXN5bmMgKCkgPT4gKHtcbiAgICBhdXRob3JpemF0aW9uOiBgQmVhcmVyICR7YXdhaXQgZ2V0VmVyY2VsQXBwVG9rZW4oKX1gXG4gIH0pO1xufVxuZnVuY3Rpb24gZ2V0UmV0cnlEZWxheU1zKGZhaWx1cmVzLCBlcnJvcikge1xuICBjb25zdCBiYWNrb2ZmTXMgPSBNYXRoLm1pbihSRVRSWV9ERUxBWV9NUyAqIDIgKiogKGZhaWx1cmVzIC0gMSksIE1BWF9SRVRSWV9ERUxBWV9NUykgKiAoMC41ICsgTWF0aC5yYW5kb20oKSk7XG4gIGNvbnN0IHJldHJ5QWZ0ZXJNcyA9IGVycm9yIGluc3RhbmNlb2YgaW1wb3J0X2F1dGhfZXJyb3JzLlZlcmNlbEFwcFRva2VuRXJyb3IgJiYgZXJyb3IucmV0cnlBZnRlck1zICE9PSB2b2lkIDAgPyBNYXRoLm1pbihlcnJvci5yZXRyeUFmdGVyTXMsIE1BWF9SRVRSWV9BRlRFUl9NUykgOiAwO1xuICByZXR1cm4gTWF0aC5tYXgoYmFja29mZk1zLCByZXRyeUFmdGVyTXMpO1xufVxuZnVuY3Rpb24gcGFyc2VSZXRyeUFmdGVyTXModmFsdWUpIHtcbiAgaWYgKHZhbHVlID09PSBudWxsIHx8ICF2YWx1ZS50cmltKCkpIHtcbiAgICByZXR1cm4gdm9pZCAwO1xuICB9XG4gIGNvbnN0IHNlY29uZHMgPSBOdW1iZXIodmFsdWUpO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHNlY29uZHMpKSB7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsIHNlY29uZHMgKiAxZTMpO1xuICB9XG4gIGNvbnN0IGRhdGUgPSBEYXRlLnBhcnNlKHZhbHVlKTtcbiAgcmV0dXJuIE51bWJlci5pc05hTihkYXRlKSA/IHZvaWQgMCA6IE1hdGgubWF4KDAsIGRhdGUgLSBEYXRlLm5vdygpKTtcbn1cbmNvbnN0IFZFUkNFTF9PSURDX0lTU1VFUiA9IFwiaHR0cHM6Ly9vaWRjLnZlcmNlbC5jb21cIjtcbmZ1bmN0aW9uIGdldE93bmVySWQob2lkY1Rva2VuKSB7XG4gIGNvbnN0IHBheWxvYWQgPSBvaWRjVG9rZW4uc3BsaXQoXCIuXCIpWzFdO1xuICBpZiAoIXBheWxvYWQpIHtcbiAgICByZXR1cm4gdm9pZCAwO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgY2xhaW1zID0gYXNSZWNvcmQoXG4gICAgICBKU09OLnBhcnNlKGF0b2IocGF5bG9hZC5yZXBsYWNlKC8tL2csIFwiK1wiKS5yZXBsYWNlKC9fL2csIFwiL1wiKSkpXG4gICAgKTtcbiAgICBjb25zdCBpc3MgPSBhc1N0cmluZyhjbGFpbXM/Lmlzcyk7XG4gICAgaWYgKGlzcyAhPT0gVkVSQ0VMX09JRENfSVNTVUVSICYmICFpc3M/LnN0YXJ0c1dpdGgoYCR7VkVSQ0VMX09JRENfSVNTVUVSfS9gKSkge1xuICAgICAgcmV0dXJuIHZvaWQgMDtcbiAgICB9XG4gICAgY29uc3Qgb3duZXJJZCA9IGFzU3RyaW5nKGNsYWltcz8ub3duZXJfaWQpO1xuICAgIHJldHVybiBvd25lcklkPy5zdGFydHNXaXRoKFwidGVhbV9cIikgPyBvd25lcklkIDogdm9pZCAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdm9pZCAwO1xuICB9XG59XG5mdW5jdGlvbiB3YWl0QXRNb3N0KHByb21pc2UsIG1zLCBmYWxsYmFjaykge1xuICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKGZhbGxiYWNrKSwgbXMpO1xuICAgIHByb21pc2UudGhlbihcbiAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgIH0sXG4gICAgICAoZXJyb3IpID0+IHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgcmVqZWN0KGVycm9yKTtcbiAgICAgIH1cbiAgICApO1xuICB9KTtcbn1cbmFzeW5jIGZ1bmN0aW9uIHJlYWRPaWRjVG9rZW4ob2lkY1Rva2VuKSB7XG4gIGNvbnN0IHRva2VuID0gdHlwZW9mIG9pZGNUb2tlbiA9PT0gXCJmdW5jdGlvblwiID8gYXdhaXQgb2lkY1Rva2VuKCkgOiBvaWRjVG9rZW47XG4gIGlmICh0eXBlb2YgdG9rZW4gIT09IFwic3RyaW5nXCIgfHwgIXRva2VuLnRyaW0oKSkge1xuICAgIHRocm93IG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuVmVyY2VsQXBwVG9rZW5FcnJvcihcIlRoZSBPSURDIHRva2VuIGlzIGVtcHR5LlwiKTtcbiAgfVxuICByZXR1cm4gdG9rZW4udHJpbSgpO1xufVxuYXN5bmMgZnVuY3Rpb24gcmVxdWVzdFZlcmNlbEFwcFRva2VuKHtcbiAgY2xpZW50SWQsXG4gIHRlYW1JZCxcbiAgYXV0aCxcbiAgc2lnbmFsXG59KSB7XG4gIGNvbnN0IGZvcm0gPSBuZXcgVVJMU2VhcmNoUGFyYW1zKHtcbiAgICBncmFudF90eXBlOiBcImNsaWVudF9jcmVkZW50aWFsc1wiLFxuICAgIGNsaWVudF9pZDogY2xpZW50SWRcbiAgfSk7XG4gIGlmIChcImNsaWVudFNlY3JldFwiIGluIGF1dGgpIHtcbiAgICBmb3JtLnNldChcImNsaWVudF9zZWNyZXRcIiwgYXV0aC5jbGllbnRTZWNyZXQpO1xuICB9IGVsc2Uge1xuICAgIGZvcm0uc2V0KFwiY2xpZW50X2Fzc2VydGlvbl90eXBlXCIsIE9JRENfQkVBUkVSX0FTU0VSVElPTl9UWVBFKTtcbiAgICBmb3JtLnNldChcImNsaWVudF9hc3NlcnRpb25cIiwgYXV0aC5vaWRjVG9rZW4pO1xuICB9XG4gIGlmICh0ZWFtSWQpIHtcbiAgICBmb3JtLnNldChcInRlYW1faWRcIiwgdGVhbUlkKTtcbiAgfVxuICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKFRPS0VOX0VORFBPSU5ULCB7XG4gICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICBoZWFkZXJzOiB7XG4gICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL3gtd3d3LWZvcm0tdXJsZW5jb2RlZFwiLFxuICAgICAgQWNjZXB0OiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgIFwiVXNlci1BZ2VudFwiOiBgQHZlcmNlbC9vaWRjQCR7aW1wb3J0X3ZlcnNpb24udmVyc2lvbn1gXG4gICAgfSxcbiAgICBib2R5OiBmb3JtLFxuICAgIHNpZ25hbFxuICB9KTtcbiAgbGV0IGRhdGE7XG4gIHRyeSB7XG4gICAgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBpZiAocmVzcG9uc2Uub2sgJiYgIShlcnJvciBpbnN0YW5jZW9mIFN5bnRheEVycm9yKSkge1xuICAgICAgdGhyb3cgZXJyb3I7XG4gICAgfVxuICAgIGRhdGEgPSB2b2lkIDA7XG4gIH1cbiAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgIHRocm93IGNyZWF0ZUVycm9yRnJvbVJlc3BvbnNlKHJlc3BvbnNlLCBkYXRhKTtcbiAgfVxuICBpZiAoIWRhdGEgfHwgdHlwZW9mIGRhdGEgIT09IFwib2JqZWN0XCIpIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X2F1dGhfZXJyb3JzLlZlcmNlbEFwcFRva2VuRXJyb3IoXG4gICAgICBcIkZhaWxlZCB0byBnZXQgYSBWZXJjZWwgQXBwIHRva2VuOiByZXNwb25zZSB3YXMgbm90IGEgSlNPTiBvYmplY3RcIixcbiAgICAgIHsgc3RhdHVzOiByZXNwb25zZS5zdGF0dXMgfVxuICAgICk7XG4gIH1cbiAgY29uc3QgYm9keSA9IGRhdGE7XG4gIGlmICh0eXBlb2YgYm9keS5hY2Nlc3NfdG9rZW4gIT09IFwic3RyaW5nXCIgfHwgIWJvZHkuYWNjZXNzX3Rva2VuKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF9hdXRoX2Vycm9ycy5WZXJjZWxBcHBUb2tlbkVycm9yKFxuICAgICAgXCJGYWlsZWQgdG8gZ2V0IGEgVmVyY2VsIEFwcCB0b2tlbjogcmVzcG9uc2UgZGlkIG5vdCBjb250YWluIGFuIGFjY2VzcyB0b2tlblwiLFxuICAgICAgeyBzdGF0dXM6IHJlc3BvbnNlLnN0YXR1cyB9XG4gICAgKTtcbiAgfVxuICBpZiAodHlwZW9mIGJvZHkudG9rZW5fdHlwZSAhPT0gXCJzdHJpbmdcIiB8fCBib2R5LnRva2VuX3R5cGUudG9Mb3dlckNhc2UoKSAhPT0gXCJiZWFyZXJcIikge1xuICAgIHRocm93IG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuVmVyY2VsQXBwVG9rZW5FcnJvcihcbiAgICAgIFwiRmFpbGVkIHRvIGdldCBhIFZlcmNlbCBBcHAgdG9rZW46IHJlc3BvbnNlIGRpZCBub3QgY29udGFpbiBhIEJlYXJlciB0b2tlblwiLFxuICAgICAgeyBzdGF0dXM6IHJlc3BvbnNlLnN0YXR1cyB9XG4gICAgKTtcbiAgfVxuICBjb25zdCBleHBpcmVzSW4gPSB0eXBlb2YgYm9keS5leHBpcmVzX2luID09PSBcIm51bWJlclwiICYmIE51bWJlci5pc0Zpbml0ZShib2R5LmV4cGlyZXNfaW4pICYmIGJvZHkuZXhwaXJlc19pbiA+IDAgPyBib2R5LmV4cGlyZXNfaW4gOiAwO1xuICByZXR1cm4geyBhY2Nlc3NUb2tlbjogYm9keS5hY2Nlc3NfdG9rZW4sIGV4cGlyZXNJbiB9O1xufVxuZnVuY3Rpb24gY3JlYXRlRXJyb3JGcm9tUmVzcG9uc2UocmVzcG9uc2UsIGRhdGEpIHtcbiAgY29uc3QgYm9keSA9IGFzUmVjb3JkKGRhdGEpO1xuICBjb25zdCBhcGlFcnJvciA9IGFzUmVjb3JkKGJvZHk/LmVycm9yKTtcbiAgY29uc3QgY29kZSA9IGFzU3RyaW5nKGJvZHk/LmVycm9yKSA/PyBhc1N0cmluZyhhcGlFcnJvcj8uY29kZSk7XG4gIGNvbnN0IGRlc2NyaXB0aW9uID0gYXNTdHJpbmcoYm9keT8uZXJyb3JfZGVzY3JpcHRpb24pID8/IGFzU3RyaW5nKGFwaUVycm9yPy5tZXNzYWdlKTtcbiAgY29uc3QgcmVhc29uID0gW2NvZGUsIGRlc2NyaXB0aW9uXS5maWx0ZXIoQm9vbGVhbikuam9pbihcIjogXCIpIHx8IHJlc3BvbnNlLnN0YXR1c1RleHQgfHwgXCJ1bmtub3duIGVycm9yXCI7XG4gIHJldHVybiBuZXcgaW1wb3J0X2F1dGhfZXJyb3JzLlZlcmNlbEFwcFRva2VuRXJyb3IoXG4gICAgYEZhaWxlZCB0byBnZXQgYSBWZXJjZWwgQXBwIHRva2VuIChIVFRQICR7cmVzcG9uc2Uuc3RhdHVzfSk6ICR7cmVhc29ufWAsXG4gICAge1xuICAgICAgY29kZSxcbiAgICAgIHN0YXR1czogcmVzcG9uc2Uuc3RhdHVzLFxuICAgICAgcmV0cnlBZnRlck1zOiBwYXJzZVJldHJ5QWZ0ZXJNcyhyZXNwb25zZS5oZWFkZXJzLmdldChcInJldHJ5LWFmdGVyXCIpKVxuICAgIH1cbiAgKTtcbn1cbmZ1bmN0aW9uIGFzUmVjb3JkKHZhbHVlKSB7XG4gIHJldHVybiB2YWx1ZSAmJiB0eXBlb2YgdmFsdWUgPT09IFwib2JqZWN0XCIgPyB2YWx1ZSA6IHZvaWQgMDtcbn1cbmZ1bmN0aW9uIGFzU3RyaW5nKHZhbHVlKSB7XG4gIHJldHVybiB0eXBlb2YgdmFsdWUgPT09IFwic3RyaW5nXCIgPyB2YWx1ZSA6IHZvaWQgMDtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBjcmVhdGVWZXJjZWxBcHBBdXRoSGVhZGVycyxcbiAgY3JlYXRlVmVyY2VsQXBwVG9rZW5Qcm92aWRlclxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIG9pZGNfdG9rZW5fZmlsZV9leHBvcnRzID0ge307XG5fX2V4cG9ydChvaWRjX3Rva2VuX2ZpbGVfZXhwb3J0cywge1xuICBvaWRjVG9rZW5Gcm9tRmlsZTogKCkgPT4gb2lkY1Rva2VuRnJvbUZpbGVcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMob2lkY190b2tlbl9maWxlX2V4cG9ydHMpO1xudmFyIGltcG9ydF9wcm9taXNlcyA9IHJlcXVpcmUoXCJub2RlOmZzL3Byb21pc2VzXCIpO1xudmFyIGltcG9ydF9hdXRoX2Vycm9ycyA9IHJlcXVpcmUoXCIuL2F1dGgtZXJyb3JzXCIpO1xuZnVuY3Rpb24gb2lkY1Rva2VuRnJvbUZpbGUoZmlsZVBhdGgpIHtcbiAgaWYgKCFmaWxlUGF0aCkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJgZmlsZVBhdGhgIGlzIHJlcXVpcmVkLlwiKTtcbiAgfVxuICBsZXQgcGVuZGluZ1JlYWQ7XG4gIHJldHVybiAoKSA9PiB7XG4gICAgcGVuZGluZ1JlYWQgPz89IHJlYWRUb2tlbkZpbGUoZmlsZVBhdGgpLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgcGVuZGluZ1JlYWQgPSB2b2lkIDA7XG4gICAgfSk7XG4gICAgcmV0dXJuIHBlbmRpbmdSZWFkO1xuICB9O1xufVxuYXN5bmMgZnVuY3Rpb24gcmVhZFRva2VuRmlsZShmaWxlUGF0aCkge1xuICBjb25zdCB0b2tlbiA9IChhd2FpdCAoMCwgaW1wb3J0X3Byb21pc2VzLnJlYWRGaWxlKShmaWxlUGF0aCwgXCJ1dGY4XCIpKS50cmltKCk7XG4gIGlmICghdG9rZW4pIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X2F1dGhfZXJyb3JzLlZlcmNlbEFwcFRva2VuRXJyb3IoYFRoZSBPSURDIHRva2VuIGZpbGUgaXMgZW1wdHk6ICR7ZmlsZVBhdGh9YCk7XG4gIH1cbiAgcmV0dXJuIHRva2VuO1xufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIG9pZGNUb2tlbkZyb21GaWxlXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgc3JjX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KHNyY19leHBvcnRzLCB7XG4gIEFjY2Vzc1Rva2VuTWlzc2luZ0Vycm9yOiAoKSA9PiBpbXBvcnRfYXV0aF9lcnJvcnMuQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3IsXG4gIFJlZnJlc2hBY2Nlc3NUb2tlbkZhaWxlZEVycm9yOiAoKSA9PiBpbXBvcnRfYXV0aF9lcnJvcnMuUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IsXG4gIFZlcmNlbEFwcFRva2VuRXJyb3I6ICgpID0+IGltcG9ydF9hdXRoX2Vycm9ycy5WZXJjZWxBcHBUb2tlbkVycm9yLFxuICBjcmVhdGVWZXJjZWxBcHBBdXRoSGVhZGVyczogKCkgPT4gaW1wb3J0X2NyZWF0ZV92ZXJjZWxfYXBwX3Rva2VuX3Byb3ZpZGVyLmNyZWF0ZVZlcmNlbEFwcEF1dGhIZWFkZXJzLFxuICBjcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyOiAoKSA9PiBpbXBvcnRfY3JlYXRlX3ZlcmNlbF9hcHBfdG9rZW5fcHJvdmlkZXIuY3JlYXRlVmVyY2VsQXBwVG9rZW5Qcm92aWRlcixcbiAgZXhjaGFuZ2VWZXJjZWxPaWRjVG9rZW46ICgpID0+IGltcG9ydF9leGNoYW5nZV92ZXJjZWxfb2lkY190b2tlbi5leGNoYW5nZVZlcmNlbE9pZGNUb2tlbixcbiAgZ2V0Q29udGV4dDogKCkgPT4gaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQsXG4gIGdldFZlcmNlbE9pZGNUb2tlbjogKCkgPT4gaW1wb3J0X2dldF92ZXJjZWxfb2lkY190b2tlbl93aXRoX3JlZnJlc2guZ2V0VmVyY2VsT2lkY1Rva2VuLFxuICBnZXRWZXJjZWxPaWRjVG9rZW5TeW5jOiAoKSA9PiBpbXBvcnRfZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3N5bmMuZ2V0VmVyY2VsT2lkY1Rva2VuU3luYyxcbiAgZ2V0VmVyY2VsVG9rZW46ICgpID0+IGltcG9ydF90b2tlbl91dGlsLmdldFZlcmNlbFRva2VuLFxuICBvaWRjVG9rZW5Gcm9tRmlsZTogKCkgPT4gaW1wb3J0X29pZGNfdG9rZW5fZmlsZS5vaWRjVG9rZW5Gcm9tRmlsZVxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhzcmNfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2dldF92ZXJjZWxfb2lkY190b2tlbl93aXRoX3JlZnJlc2ggPSByZXF1aXJlKFwiLi9nZXQtdmVyY2VsLW9pZGMtdG9rZW4td2l0aC1yZWZyZXNoXCIpO1xudmFyIGltcG9ydF9nZXRfdmVyY2VsX29pZGNfdG9rZW5fc3luYyA9IHJlcXVpcmUoXCIuL2dldC12ZXJjZWwtb2lkYy10b2tlbi1zeW5jXCIpO1xudmFyIGltcG9ydF9nZXRfY29udGV4dCA9IHJlcXVpcmUoXCIuL2dldC1jb250ZXh0XCIpO1xudmFyIGltcG9ydF9hdXRoX2Vycm9ycyA9IHJlcXVpcmUoXCIuL2F1dGgtZXJyb3JzXCIpO1xudmFyIGltcG9ydF9leGNoYW5nZV92ZXJjZWxfb2lkY190b2tlbiA9IHJlcXVpcmUoXCIuL2V4Y2hhbmdlLXZlcmNlbC1vaWRjLXRva2VuXCIpO1xudmFyIGltcG9ydF90b2tlbl91dGlsID0gcmVxdWlyZShcIi4vdG9rZW4tdXRpbFwiKTtcbnZhciBpbXBvcnRfY3JlYXRlX3ZlcmNlbF9hcHBfdG9rZW5fcHJvdmlkZXIgPSByZXF1aXJlKFwiLi9jcmVhdGUtdmVyY2VsLWFwcC10b2tlbi1wcm92aWRlclwiKTtcbnZhciBpbXBvcnRfb2lkY190b2tlbl9maWxlID0gcmVxdWlyZShcIi4vb2lkYy10b2tlbi1maWxlXCIpO1xuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIEFjY2Vzc1Rva2VuTWlzc2luZ0Vycm9yLFxuICBSZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvcixcbiAgVmVyY2VsQXBwVG9rZW5FcnJvcixcbiAgY3JlYXRlVmVyY2VsQXBwQXV0aEhlYWRlcnMsXG4gIGNyZWF0ZVZlcmNlbEFwcFRva2VuUHJvdmlkZXIsXG4gIGV4Y2hhbmdlVmVyY2VsT2lkY1Rva2VuLFxuICBnZXRDb250ZXh0LFxuICBnZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlblN5bmMsXG4gIGdldFZlcmNlbFRva2VuLFxuICBvaWRjVG9rZW5Gcm9tRmlsZVxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIGFmZmluaXR5X2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGFmZmluaXR5X2V4cG9ydHMsIHtcbiAgdW5zdGFibGVfZ2V0QWZmaW5pdHlIZWFkZXJzOiAoKSA9PiB1bnN0YWJsZV9nZXRBZmZpbml0eUhlYWRlcnMsXG4gIHVuc3RhYmxlX2dldEFmZmluaXR5SWQ6ICgpID0+IHVuc3RhYmxlX2dldEFmZmluaXR5SWRcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoYWZmaW5pdHlfZXhwb3J0cyk7XG52YXIgaW1wb3J0X29pZGMgPSByZXF1aXJlKFwiQHZlcmNlbC9vaWRjXCIpO1xudmFyIGltcG9ydF9nZXRfY29udGV4dCA9IHJlcXVpcmUoXCIuL2dldC1jb250ZXh0XCIpO1xuY29uc3QgQUZGSU5JVFlfSURfSEVBREVSID0gXCJ4LXZlcmNlbC1hZmZpbml0eS1pZFwiO1xuZnVuY3Rpb24gdW5zdGFibGVfZ2V0QWZmaW5pdHlJZCgpIHtcbiAgcmV0dXJuICgwLCBpbXBvcnRfZ2V0X2NvbnRleHQuZ2V0Q29udGV4dCkoKS5oZWFkZXJzPy5bQUZGSU5JVFlfSURfSEVBREVSXTtcbn1cbmFzeW5jIGZ1bmN0aW9uIHVuc3RhYmxlX2dldEFmZmluaXR5SGVhZGVycyhvcHRpb25zKSB7XG4gIGNvbnN0IHsgYWZmaW5pdHlJZCwgb2lkYyB9ID0gb3B0aW9ucztcbiAgaWYgKHR5cGVvZiBhZmZpbml0eUlkICE9PSBcInN0cmluZ1wiIHx8IGFmZmluaXR5SWQubGVuZ3RoID09PSAwIHx8IGFmZmluaXR5SWQubGVuZ3RoID4gMjU2IHx8IC9bXlxceDIxLVxceDdlXS8udGVzdChhZmZpbml0eUlkKSkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXG4gICAgICBcImFmZmluaXR5SWQgbXVzdCBjb250YWluIDEgdG8gMjU2IHZpc2libGUgQVNDSUkgY2hhcmFjdGVycywgd2l0aG91dCBzcGFjZXNcIlxuICAgICk7XG4gIH1cbiAgY29uc3QgaGVhZGVycyA9IHsgW0FGRklOSVRZX0lEX0hFQURFUl06IGFmZmluaXR5SWQgfTtcbiAgaWYgKG9pZGMgPT09IHRydWUpIHtcbiAgICBoZWFkZXJzW1wieC12ZXJjZWwtdHJ1c3RlZC1vaWRjLWlkcC10b2tlblwiXSA9IGF3YWl0ICgwLCBpbXBvcnRfb2lkYy5nZXRWZXJjZWxPaWRjVG9rZW4pKCk7XG4gIH1cbiAgcmV0dXJuIGhlYWRlcnM7XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgdW5zdGFibGVfZ2V0QWZmaW5pdHlIZWFkZXJzLFxuICB1bnN0YWJsZV9nZXRBZmZpbml0eUlkXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgc3JjX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KHNyY19leHBvcnRzLCB7XG4gIGFkZENhY2hlVGFnOiAoKSA9PiBpbXBvcnRfYWRkY2FjaGV0YWcuYWRkQ2FjaGVUYWcsXG4gIGF0dGFjaERhdGFiYXNlUG9vbDogKCkgPT4gaW1wb3J0X2RiX2Nvbm5lY3Rpb25zLmF0dGFjaERhdGFiYXNlUG9vbCxcbiAgZGFuZ2Vyb3VzbHlEZWxldGVCeVNyY0ltYWdlOiAoKSA9PiBpbXBvcnRfcHVyZ2UuZGFuZ2Vyb3VzbHlEZWxldGVCeVNyY0ltYWdlLFxuICBkYW5nZXJvdXNseURlbGV0ZUJ5VGFnOiAoKSA9PiBpbXBvcnRfcHVyZ2UuZGFuZ2Vyb3VzbHlEZWxldGVCeVRhZyxcbiAgZXhwZXJpbWVudGFsX2F0dGFjaERhdGFiYXNlUG9vbDogKCkgPT4gaW1wb3J0X2RiX2Nvbm5lY3Rpb25zLmV4cGVyaW1lbnRhbF9hdHRhY2hEYXRhYmFzZVBvb2wsXG4gIGV4cGVyaW1lbnRhbF91cGdyYWRlV2ViU29ja2V0OiAoKSA9PiBpbXBvcnRfd2Vic29ja2V0LmV4cGVyaW1lbnRhbF91cGdyYWRlV2ViU29ja2V0LFxuICBnZW9sb2NhdGlvbjogKCkgPT4gaW1wb3J0X2hlYWRlcnMuZ2VvbG9jYXRpb24sXG4gIGdldENhY2hlOiAoKSA9PiBpbXBvcnRfY2FjaGUuZ2V0Q2FjaGUsXG4gIGdldERlYWRsaW5lOiAoKSA9PiBpbXBvcnRfZGVhZGxpbmUuZ2V0RGVhZGxpbmUsXG4gIGdldEVudjogKCkgPT4gaW1wb3J0X2dldF9lbnYuZ2V0RW52LFxuICBpbnZhbGlkYXRlQnlTcmNJbWFnZTogKCkgPT4gaW1wb3J0X3B1cmdlLmludmFsaWRhdGVCeVNyY0ltYWdlLFxuICBpbnZhbGlkYXRlQnlUYWc6ICgpID0+IGltcG9ydF9wdXJnZS5pbnZhbGlkYXRlQnlUYWcsXG4gIGlwQWRkcmVzczogKCkgPT4gaW1wb3J0X2hlYWRlcnMuaXBBZGRyZXNzLFxuICBtZXRyaWM6ICgpID0+IGltcG9ydF9tZXRyaWMubWV0cmljLFxuICBuZXh0OiAoKSA9PiBpbXBvcnRfbWlkZGxld2FyZS5uZXh0LFxuICByZXdyaXRlOiAoKSA9PiBpbXBvcnRfbWlkZGxld2FyZS5yZXdyaXRlLFxuICB1bnN0YWJsZV9nZXRBZmZpbml0eUhlYWRlcnM6ICgpID0+IGltcG9ydF9hZmZpbml0eS51bnN0YWJsZV9nZXRBZmZpbml0eUhlYWRlcnMsXG4gIHVuc3RhYmxlX2dldEFmZmluaXR5SWQ6ICgpID0+IGltcG9ydF9hZmZpbml0eS51bnN0YWJsZV9nZXRBZmZpbml0eUlkLFxuICB1cGdyYWRlV2ViU29ja2V0OiAoKSA9PiBpbXBvcnRfd2Vic29ja2V0LnVwZ3JhZGVXZWJTb2NrZXQsXG4gIHdhaXRVbnRpbDogKCkgPT4gaW1wb3J0X3dhaXRfdW50aWwud2FpdFVudGlsXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKHNyY19leHBvcnRzKTtcbnZhciBpbXBvcnRfaGVhZGVycyA9IHJlcXVpcmUoXCIuL2hlYWRlcnNcIik7XG52YXIgaW1wb3J0X2dldF9lbnYgPSByZXF1aXJlKFwiLi9nZXQtZW52XCIpO1xudmFyIGltcG9ydF9kZWFkbGluZSA9IHJlcXVpcmUoXCIuL2RlYWRsaW5lXCIpO1xudmFyIGltcG9ydF93YWl0X3VudGlsID0gcmVxdWlyZShcIi4vd2FpdC11bnRpbFwiKTtcbnZhciBpbXBvcnRfbWV0cmljID0gcmVxdWlyZShcIi4vbWV0cmljXCIpO1xudmFyIGltcG9ydF9taWRkbGV3YXJlID0gcmVxdWlyZShcIi4vbWlkZGxld2FyZVwiKTtcbnZhciBpbXBvcnRfY2FjaGUgPSByZXF1aXJlKFwiLi9jYWNoZVwiKTtcbnZhciBpbXBvcnRfZGJfY29ubmVjdGlvbnMgPSByZXF1aXJlKFwiLi9kYi1jb25uZWN0aW9uc1wiKTtcbnZhciBpbXBvcnRfcHVyZ2UgPSByZXF1aXJlKFwiLi9wdXJnZVwiKTtcbnZhciBpbXBvcnRfYWRkY2FjaGV0YWcgPSByZXF1aXJlKFwiLi9hZGRjYWNoZXRhZ1wiKTtcbnZhciBpbXBvcnRfd2Vic29ja2V0ID0gcmVxdWlyZShcIi4vd2Vic29ja2V0XCIpO1xudmFyIGltcG9ydF9hZmZpbml0eSA9IHJlcXVpcmUoXCIuL2FmZmluaXR5XCIpO1xuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIGFkZENhY2hlVGFnLFxuICBhdHRhY2hEYXRhYmFzZVBvb2wsXG4gIGRhbmdlcm91c2x5RGVsZXRlQnlTcmNJbWFnZSxcbiAgZGFuZ2Vyb3VzbHlEZWxldGVCeVRhZyxcbiAgZXhwZXJpbWVudGFsX2F0dGFjaERhdGFiYXNlUG9vbCxcbiAgZXhwZXJpbWVudGFsX3VwZ3JhZGVXZWJTb2NrZXQsXG4gIGdlb2xvY2F0aW9uLFxuICBnZXRDYWNoZSxcbiAgZ2V0RGVhZGxpbmUsXG4gIGdldEVudixcbiAgaW52YWxpZGF0ZUJ5U3JjSW1hZ2UsXG4gIGludmFsaWRhdGVCeVRhZyxcbiAgaXBBZGRyZXNzLFxuICBtZXRyaWMsXG4gIG5leHQsXG4gIHJld3JpdGUsXG4gIHVuc3RhYmxlX2dldEFmZmluaXR5SGVhZGVycyxcbiAgdW5zdGFibGVfZ2V0QWZmaW5pdHlJZCxcbiAgdXBncmFkZVdlYlNvY2tldCxcbiAgd2FpdFVudGlsXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZSA9IE9iamVjdC5jcmVhdGU7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19nZXRQcm90b09mID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0VTTSA9IChtb2QsIGlzTm9kZU1vZGUsIHRhcmdldCkgPT4gKHRhcmdldCA9IG1vZCAhPSBudWxsID8gX19jcmVhdGUoX19nZXRQcm90b09mKG1vZCkpIDoge30sIF9fY29weVByb3BzKFxuICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNXG4gIC8vIGZpbGUgdGhhdCBoYXMgYmVlbiBjb252ZXJ0ZWQgdG8gYSBDb21tb25KUyBmaWxlIHVzaW5nIGEgQmFiZWwtXG4gIC8vIGNvbXBhdGlibGUgdHJhbnNmb3JtIChpLmUuIFwiX19lc01vZHVsZVwiIGhhcyBub3QgYmVlbiBzZXQpLCB0aGVuIHNldFxuICAvLyBcImRlZmF1bHRcIiB0byB0aGUgQ29tbW9uSlMgXCJtb2R1bGUuZXhwb3J0c1wiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuXG4gIGlzTm9kZU1vZGUgfHwgIW1vZCB8fCAhbW9kLl9fZXNNb2R1bGUgPyBfX2RlZlByb3AodGFyZ2V0LCBcImRlZmF1bHRcIiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LFxuICBtb2RcbikpO1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgYXdzX2NyZWRlbnRpYWxzX3Byb3ZpZGVyX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGF3c19jcmVkZW50aWFsc19wcm92aWRlcl9leHBvcnRzLCB7XG4gIGF3c0NyZWRlbnRpYWxzUHJvdmlkZXI6ICgpID0+IGF3c0NyZWRlbnRpYWxzUHJvdmlkZXJcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoYXdzX2NyZWRlbnRpYWxzX3Byb3ZpZGVyX2V4cG9ydHMpO1xudmFyIGltcG9ydF9vaWRjID0gcmVxdWlyZShcIkB2ZXJjZWwvb2lkY1wiKTtcbmFzeW5jIGZ1bmN0aW9uIGxvYWRBd3NDcmVkZW50aWFsUHJvdmlkZXJXZWJJZGVudGl0eSgpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gYXdhaXQgaW1wb3J0KFwiQGF3cy1zZGsvY3JlZGVudGlhbC1wcm92aWRlci13ZWItaWRlbnRpdHlcIik7XG4gIH0gY2F0Y2ggKF9lcnIpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBcInBhY2thZ2UgJ0Bhd3Mtc2RrL2NyZWRlbnRpYWwtcHJvdmlkZXItd2ViLWlkZW50aXR5JyBub3QgZm91bmRcIlxuICAgICk7XG4gIH1cbn1cbmZ1bmN0aW9uIGF3c0NyZWRlbnRpYWxzUHJvdmlkZXIoaW5pdCkge1xuICByZXR1cm4gYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IHsgZnJvbVdlYlRva2VuIH0gPSBhd2FpdCBsb2FkQXdzQ3JlZGVudGlhbFByb3ZpZGVyV2ViSWRlbnRpdHkoKTtcbiAgICByZXR1cm4gZnJvbVdlYlRva2VuKHtcbiAgICAgIC4uLmluaXQsXG4gICAgICB3ZWJJZGVudGl0eVRva2VuOiAoMCwgaW1wb3J0X29pZGMuZ2V0VmVyY2VsT2lkY1Rva2VuU3luYykoKVxuICAgIH0pKCk7XG4gIH07XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgYXdzQ3JlZGVudGlhbHNQcm92aWRlclxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIG9pZGNfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQob2lkY19leHBvcnRzLCB7XG4gIGF3c0NyZWRlbnRpYWxzUHJvdmlkZXI6ICgpID0+IGltcG9ydF9hd3NfY3JlZGVudGlhbHNfcHJvdmlkZXIuYXdzQ3JlZGVudGlhbHNQcm92aWRlcixcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuOiAoKSA9PiBpbXBvcnRfb2lkYy5nZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlblN5bmM6ICgpID0+IGltcG9ydF9vaWRjLmdldFZlcmNlbE9pZGNUb2tlblN5bmNcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMob2lkY19leHBvcnRzKTtcbnZhciBpbXBvcnRfYXdzX2NyZWRlbnRpYWxzX3Byb3ZpZGVyID0gcmVxdWlyZShcIi4vYXdzLWNyZWRlbnRpYWxzLXByb3ZpZGVyXCIpO1xudmFyIGltcG9ydF9vaWRjID0gcmVxdWlyZShcIkB2ZXJjZWwvb2lkY1wiKTtcbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBhd3NDcmVkZW50aWFsc1Byb3ZpZGVyLFxuICBnZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlblN5bmNcbn0pO1xuIiwgImltcG9ydCB7IGdldENhY2hlLCBnZXRFbnYsIHR5cGUgUnVudGltZUNhY2hlIH0gZnJvbSAnQHZlcmNlbC9mdW5jdGlvbnMnXG5pbXBvcnQgeyBnZXRWZXJjZWxPaWRjVG9rZW4gfSBmcm9tICdAdmVyY2VsL2Z1bmN0aW9ucy9vaWRjJ1xuXG4vLyBDYWNoZSB0aGUgcHJveGllZCBzY3JpcHQgZm9yIDcgZGF5cyBpbiB0aGUgcnVudGltZSBjYWNoZVxuY29uc3QgcnVudGltZUNhY2hlRHVyYXRpb24gPSA4NjQwMCAqIDdcbi8vIENhY2hlIHRoZSBwcm94aWVkIHNjcmlwdCBmb3IgMTIgaG91cnMgaW4gdGhlIGJyb3dzZXIgYW5kIGVkZ2UgY2FjaGVcbmNvbnN0IGNsaWVudENhY2hlRHVyYXRpb24gPSAzMjQwMFxuXG50eXBlIENhY2hlZFNjcmlwdCA9IHtcbiAgY29udGVudDogc3RyaW5nXG4gIGhlYWRlcnM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cbn1cblxuLy8gSGFuZGxlIHByb3h5IGZvciBQbGF1c2libGUgaWYgZW5hYmxlZCAoaWYgdGhlIFBMQVVTSUJMRV9TQ1JJUFQgZW52IHZhciBjb250YWlucyB0aGUgVVJMIG9mIHRoZSBQbGF1c2libGUgc2VydmVyLCB3aXRoIGh0dHBzIHByZWZpeClcbi8vIFByb3h5IGFuZCBjYWNoZSB0aGUgc2NyaXB0IChmcm9tIC9wbHMvaW5kZXguanMgYW5kIC9wbHMvaW5kZXguW3JhbmRvbV0uanMgdG8gJHtQTEFVU0lCTEVfU0NSSVBUfSwgd2hpY2ggc2hvdWxkIGJlIHRoZSBwcm9wZXJ0eS1zcGVjaWZpYyBVUkwpXG5leHBvcnQgZGVmYXVsdCB7XG4gIGFzeW5jIGZldGNoKHJlcXVlc3Q6IFJlcXVlc3QpIHtcbiAgICBjb25zdCB1cHN0cmVhbVVybCA9IHByb2Nlc3MuZW52LlBMQVVTSUJMRV9TQ1JJUFRcblxuICAgIGlmICghdXBzdHJlYW1VcmwpIHtcbiAgICAgIHJldHVybiBuZXcgUmVzcG9uc2UoJycsIHtcbiAgICAgICAgc3RhdHVzOiAyMDAsXG4gICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICAnY2FjaGUtY29udHJvbCc6ICduby1jYWNoZScsXG4gICAgICAgIH0sXG4gICAgICB9KVxuICAgIH1cblxuICAgIGxldCBzY3JpcHRDb250ZW50OiBzdHJpbmcgfCB1bmRlZmluZWRcbiAgICBsZXQgaGVhZGVyczogSGVhZGVycyB8IHVuZGVmaW5lZFxuICAgIGxldCBjYWNoZTogUnVudGltZUNhY2hlIHwgdW5kZWZpbmVkXG5cbiAgICAvLyBDaGVjayBpZiB3ZSBoYXZlIHRoZSBzY3JpcHQgaW4gdGhlIFZlcmNlbCBydW50aW1lIGNhY2hlXG4gICAgY29uc3QgeyBWRVJDRUwsIFZFUkNFTF9ERVBMT1lNRU5UX0lEIH0gPSBnZXRFbnYoKVxuICAgIGlmIChWRVJDRUwgPT0gJzEnKSB7XG4gICAgICBjYWNoZSA9IGdldENhY2hlKHtcbiAgICAgICAgbmFtZXNwYWNlOiBWRVJDRUxfREVQTE9ZTUVOVF9JRCxcbiAgICAgIH0pXG4gICAgICBjb25zdCBjYWNoZWQgPSAoYXdhaXQgY2FjaGUuZ2V0KHVwc3RyZWFtVXJsKSkgYXMgQ2FjaGVkU2NyaXB0IHwgbnVsbFxuICAgICAgaWYgKGNhY2hlZCkge1xuICAgICAgICBzY3JpcHRDb250ZW50ID0gY2FjaGVkLmNvbnRlbnRcbiAgICAgICAgaGVhZGVycyA9IG5ldyBIZWFkZXJzKGNhY2hlZC5oZWFkZXJzKVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIElmIHRoZXJlJ3Mgbm8gY2FjaGVkIHZhbHVlLCBmZXRjaCBmcm9tIHRoZSB1cHN0cmVhbSBQbGF1c2libGUgc2VydmVyXG4gICAgaWYgKCFzY3JpcHRDb250ZW50IHx8ICFoZWFkZXJzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByZXF1ZXN0SGVhZGVycyA9IG5ldyBIZWFkZXJzKClcblxuICAgICAgICAvLyBTZXQgdGhlIEF1dGhvcml6YXRpb24gaGVhZGVyIHdpdGggdGhlIFZlcmNlbCBPSURDIHRva2VuXG4gICAgICAgIGNvbnN0IHRva2VuID0gYXdhaXQgZ2V0VmVyY2VsT2lkY1Rva2VuKHtcbiAgICAgICAgICBhdWRpZW5jZTogcHJvY2Vzcy5lbnYuUExBVVNJQkxFX09JRENfVE9LRU5fQVVESUVOQ0UgPz8gdW5kZWZpbmVkLFxuICAgICAgICB9KVxuICAgICAgICBpZiAodG9rZW4pIHtcbiAgICAgICAgICAvLyBBZGQgdGhlIFZlcmNlbCBPSURDIHRva2VuIHRvIHRoZSByZXF1ZXN0XG4gICAgICAgICAgcmVxdWVzdEhlYWRlcnMuc2V0KCdhdXRob3JpemF0aW9uJywgJ0JlYXJlciAnICsgdG9rZW4pXG4gICAgICAgIH1cblxuICAgICAgICAvLyBGZXRjaCBmcm9tIHRoZSB1cHN0cmVhbSBQbGF1c2libGUgc2VydmVyXG4gICAgICAgIGNvbnN0IHVwc3RyZWFtUmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cHN0cmVhbVVybCwge1xuICAgICAgICAgIGhlYWRlcnM6IHJlcXVlc3RIZWFkZXJzLFxuICAgICAgICB9KVxuXG4gICAgICAgIGlmICghdXBzdHJlYW1SZXNwb25zZS5vaykge1xuICAgICAgICAgIGNvbnN0IHRleHQgPSBhd2FpdCB1cHN0cmVhbVJlc3BvbnNlLnRleHQoKVxuICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgRmFpbGVkIHRvIGZldGNoIHNjcmlwdCB3aXRoIHN0YXR1cyBjb2RlICR7dXBzdHJlYW1SZXNwb25zZS5zdGF0dXN9OiAke3RleHR9YClcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEdldCB0aGUgcmVzcG9uc2UgdGV4dCBhcyBzY3JpcHQgY29udGVudFxuICAgICAgICBzY3JpcHRDb250ZW50ID0gYXdhaXQgdXBzdHJlYW1SZXNwb25zZS50ZXh0KClcblxuICAgICAgICAvLyBTYXZlIHNwZWNpZmljIGhlYWRlcnNcbiAgICAgICAgY29uc3QgcHJlc2VydmVIZWFkZXJzID0gW1xuICAgICAgICAgICdhY2Nlc3MtY29udHJvbC1hbGxvdy1vcmlnaW4nLFxuICAgICAgICAgICdjb250ZW50LXR5cGUnLFxuICAgICAgICAgICdjcm9zcy1vcmlnaW4tcmVzb3VyY2UtcG9saWN5JyxcbiAgICAgICAgICAnbGFzdC1tb2RpZmllZCcsXG4gICAgICAgIF1cbiAgICAgICAgY29uc3QgcmVzcG9uc2VIZWFkZXJzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge31cbiAgICAgICAgZm9yIChjb25zdCBrZXkgb2YgdXBzdHJlYW1SZXNwb25zZS5oZWFkZXJzLmtleXMoKSkge1xuICAgICAgICAgIGlmIChwcmVzZXJ2ZUhlYWRlcnMuaW5jbHVkZXMoa2V5KSkge1xuICAgICAgICAgICAgcmVzcG9uc2VIZWFkZXJzW2tleV0gPSB1cHN0cmVhbVJlc3BvbnNlLmhlYWRlcnMuZ2V0KGtleSkhXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGhlYWRlcnMgPSBuZXcgSGVhZGVycyhyZXNwb25zZUhlYWRlcnMpXG5cbiAgICAgICAgLy8gU3RvcmUgdGhlIHNjcmlwdCBpbiB0aGUgY2FjaGVcbiAgICAgICAgaWYgKGNhY2hlKSB7XG4gICAgICAgICAgY2FjaGUuc2V0KHVwc3RyZWFtVXJsLCB7IGNvbnRlbnQ6IHNjcmlwdENvbnRlbnQsIGhlYWRlcnM6IHJlc3BvbnNlSGVhZGVycyB9IGFzIENhY2hlZFNjcmlwdCwge1xuICAgICAgICAgICAgdHRsOiBydW50aW1lQ2FjaGVEdXJhdGlvbixcbiAgICAgICAgICAgIHRhZ3M6IFsncGxhdXNpYmxlJ10sXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcignRXJyb3IgcHJveHlpbmcgc2NyaXB0OiAnICsgZXJyb3IpXG4gICAgICAgIHJldHVybiBuZXcgUmVzcG9uc2UoJ0Vycm9yIHByb3h5aW5nIHNjcmlwdCcsIHsgc3RhdHVzOiA1MDAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZGQgcGFkZGluZ1xuICAgIGNvbnN0IG51bSA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDEwMDAwMClcbiAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNSkge1xuICAgICAgc2NyaXB0Q29udGVudCArPSBgXFxuOydgICsgbnVtICsgYCdgXG4gICAgfSBlbHNlIHtcbiAgICAgIHNjcmlwdENvbnRlbnQgPSBgJ2AgKyBudW0gKyBgJztcXG5gICsgc2NyaXB0Q29udGVudFxuICAgIH1cblxuICAgIC8vIFNldCBjYWNoZSBoZWFkZXJzXG4gICAgaGVhZGVycy5zZXQoJ0NhY2hlLUNvbnRyb2wnLCBgcHVibGljLCBtYXgtYWdlPSR7Y2xpZW50Q2FjaGVEdXJhdGlvbn1gKVxuXG4gICAgLy8gQ3JlYXRlIHJlc3BvbnNlIHdpdGggY2FjaGluZyBoZWFkZXJzXG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZShzY3JpcHRDb250ZW50LCB7XG4gICAgICBzdGF0dXM6IDIwMCxcbiAgICAgIGhlYWRlcnMsXG4gICAgfSlcbiAgfSxcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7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UkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUNFO1FBQ0ZDLFVBQVU7TUFOWjtNQVFBO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7UUFDVkMsUUFBUTtNQU5WO01BUUE7UUFDRUwsTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO1FBQ1ZDLFFBQVE7TUFOVjtNQVFBO1FBQ0VMLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtRQUNWQyxRQUFRO01BTlY7TUFRQTtRQUNFTCxNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNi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cyI6IFsiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJnZW9sb2NhdGlvbiIsICJpcEFkZHJlc3MiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJnZXRFbnYiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJnZXRDb250ZXh0IiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZ2V0RGVhZGxpbmUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJ3YWl0VW50aWwiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJtZXRyaWMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJuZXh0IiwgInJld3JpdGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJnZXRDYWNoZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImF0dGFjaERhdGFiYXNlUG9vbCIsICJleHBlcmltZW50YWxfYXR0YWNoRGF0YWJhc2VQb29sIiwgIndhaXRVbnRpbCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImRhbmdlcm91c2x5RGVsZXRlQnlTcmNJbWFnZSIsICJkYW5nZXJvdXNseURlbGV0ZUJ5VGFnIiwgImludmFsaWRhdGVCeVNyY0ltYWdlIiwgImludmFsaWRhdGVCeVRhZyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImFkZENhY2hlVGFnIiwgImFkZENhY2hlVGFnMiIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImV4cGVyaW1lbnRhbF91cGdyYWRlV2ViU29ja2V0IiwgInVwZ3JhZGVXZWJTb2NrZXQiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZXhjaGFuZ2VWZXJjZWxPaWRjVG9rZW4iLCAicmVxdWlyZV9nZXRfY29udGV4dCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImdldENvbnRleHQiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJnZXRWZXJjZWxPaWRjVG9rZW5TeW5jIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiX19leHBvcnQiLCAiVmVyY2VsQ2xpRXJyb3IiLCAibW9kdWxlIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJwYXRoIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIm9uZXRpbWUiLCAiU0lHTkFMUyIsICJuYW1lIiwgIm51bWJlciIsICJhY3Rpb24iLCAiZGVzY3JpcHRpb24iLCAic3RhbmRhcmQiLCAiZm9yY2VkIiwgImV4cG9ydHMiLCAiZ2V0UmVhbHRpbWVTaWduYWxzIiwgImxlbmd0aCIsICJTSUdSVE1BWCIsICJTSUdSVE1JTiIsICJBcnJheSIsICJmcm9tIiwgImdldFJlYWx0aW1lU2lnbmFsIiwgImV4cG9ydHMiLCAidmFsdWUiLCAiaW5kZXgiLCAibmFtZSIsICJudW1iZXIiLCAiYWN0aW9uIiwgImRlc2NyaXB0aW9uIiwgInN0YW5kYXJkIiwgImdldFNpZ25hbHMiLCAicmVhbHRpbWVTaWduYWxzIiwgInNpZ25hbHMiLCAiU0lHTkFMUyIsICJtYXAiLCAibm9ybWFsaXplU2lnbmFsIiwgImV4cG9ydHMiLCAibmFtZSIsICJudW1iZXIiLCAiZGVmYXVsdE51bWJlciIsICJkZXNjcmlwdGlvbiIsICJhY3Rpb24iLCAiZm9yY2VkIiwgInN0YW5kYXJkIiwgImNvbnN0YW50U2lnbmFsIiwgImNvbnN0YW50cyIsICJzdXBwb3J0ZWQiLCAidW5kZWZpbmVkIiwgImdldFNpZ25hbHNCeU5hbWUiLCAic2lnbmFscyIsICJyZWR1Y2UiLCAiZ2V0U2lnbmFsQnlOYW1lIiwgInNpZ25hbEJ5TmFtZU1lbW8iLCAibmFtZSIsICJudW1iZXIiLCAiZGVzY3JpcHRpb24iLCAic3VwcG9ydGVkIiwgImFjdGlvbiIsICJmb3JjZWQiLCAic3RhbmRhcmQiLCAic2lnbmFsc0J5TmFtZSIsICJleHBvcnRzIiwgImdldFNpZ25hbHNCeU51bWJlciIsICJsZW5ndGgiLCAiU0lHUlRNQVgiLCAic2lnbmFsc0EiLCAiQXJyYXkiLCAiZnJvbSIsICJ2YWx1ZSIsICJnZXRTaWduYWxCeU51bWJlciIsICJPYmplY3QiLCAiYXNzaWduIiwgInNpZ25hbCIsICJmaW5kU2lnbmFsQnlOdW1iZXIiLCAidW5kZWZpbmVkIiwgImZpbmQiLCAiY29uc3RhbnRzIiwgInNpZ25hbEEiLCAic2lnbmFsc0J5TnVtYmVyIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgInJlcXVpcmVfc2lnbmFscyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJwcm9jZXNzIiwgInVubG9hZCIsICJlbWl0IiwgImxvYWQiLCAicHJvY2Vzc1JlYWxseUV4aXQiLCAicHJvY2Vzc0VtaXQiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAic3RyZWFtIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImdldEVudiIsICJfX2V4cG9ydCIsICJtb2R1bGUiLCAiX190b0NvbW1vbkpTIiwgIl9fdG9FU00iLCAicGF0aCIsICJfX2V4cG9ydCIsICJtb2R1bGUiLCAiX190b0NvbW1vbkpTIiwgIl9fZXhwb3J0IiwgIm1vZHVsZSIsICJfX3RvQ29tbW9uSlMiLCAiX190b0VTTSIsICJwYXRoIiwgIm5leHQiLCAiX19leHBvcnQiLCAibW9kdWxlIiwgIl9fdG9Db21tb25KUyIsICJfX3RvRVNNIiwgInBhdGgiLCAicmVhc29uIiwgIl9fZXhwb3J0IiwgImNsZWFyVmVyY2VsQ2xpTG9va3VwQ2FjaGUiLCAiZmluZFZlcmNlbENsaSIsICJtb2R1bGUiLCAiX190b0NvbW1vbkpTIiwgIl9fdG9FU00iLCAicGF0aCIsICJfX2V4cG9ydCIsICJleGVjVmVyY2VsQ2xpIiwgIm1vZHVsZSIsICJfX3RvQ29tbW9uSlMiLCAiX190b0VTTSIsICJwYXRoIiwgImV4ZWNhIiwgIl9fZXhwb3J0IiwgIm1vZHVsZSIsICJfX3RvQ29tbW9uSlMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAicmVxdWlyZV9saWIiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAib3B0aW9ucyIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fY3JlYXRlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9fZ2V0UHJvdG9PZiIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0VTTSIsICJfX3RvQ29tbW9uSlMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19jcmVhdGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19nZXRQcm90b09mIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvRVNNIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3IiLCAiUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IiLCAiVmVyY2VsQXBwVG9rZW5FcnJvciIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2NyZWF0ZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2dldFByb3RvT2YiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9FU00iLCAiX190b0NvbW1vbkpTIiwgImdldFZlcmNlbE9pZGNUb2tlbiIsICJnZXRWZXJjZWxUb2tlbiIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZ2V0VmVyY2VsT2lkY1Rva2VuIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiY3JlYXRlVmVyY2VsQXBwQXV0aEhlYWRlcnMiLCAiY3JlYXRlVmVyY2VsQXBwVG9rZW5Qcm92aWRlciIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgIm9pZGNUb2tlbkZyb21GaWxlIiwgInJlcXVpcmVfZGlzdCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAidW5zdGFibGVfZ2V0QWZmaW5pdHlIZWFkZXJzIiwgInVuc3RhYmxlX2dldEFmZmluaXR5SWQiLCAiaW1wb3J0X29pZGMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImF3c0NyZWRlbnRpYWxzUHJvdmlkZXIiLCAiaW1wb3J0X29pZGMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJpbXBvcnRfb2lkYyJdCn0K
