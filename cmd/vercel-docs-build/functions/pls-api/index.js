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
var require_get_context = __commonJS({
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
    var import_get_context = require_get_context();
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
    var getEnv = ({ env: envOption, extendEnv, preferLocal, localDir, execPath }) => {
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
      options.env = getEnv(options);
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
        const next = import_node_path.default.dirname(current);
        if (next === current) {
          return [];
        }
        current = next;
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
    var import_get_context = require_get_context();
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
    var import_get_context = require_get_context();
    var import_auth_errors = require_auth_errors();
    var import_exchange_vercel_oidc_token = require_exchange_vercel_oidc_token();
    var import_token_util = require_token_util();
    var import_create_vercel_app_token_provider = require_create_vercel_app_token_provider();
    var import_oidc_token_file = require_oidc_token_file();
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

// functions/pls-api.ts
var pls_api_exports = {};
__export(pls_api_exports, {
  default: () => pls_api_default
});
module.exports = __toCommonJS(pls_api_exports);
var import_oidc = __toESM(require_oidc());
var pls_api_default = {
  async fetch(request) {
    if (!process.env.PLAUSIBLE_API_EVENT) {
      return Response.json({ error: "PLAUSIBLE_API_EVENT analytics not configured" }, { status: 500 });
    }
    const newReq = new Request(process.env.PLAUSIBLE_API_EVENT, new Request(request, {}));
    if (!newReq.headers.get("x-forwarded-for")) {
      const val = newReq.headers.get("x-real-ip");
      if (val) {
        newReq.headers.set("x-forwarded-for", val);
      }
    }
    const token = await (0, import_oidc.getVercelOidcToken)({
      audience: process.env.PLAUSIBLE_OIDC_TOKEN_AUDIENCE ?? void 0
    });
    if (token) {
      newReq.headers.set("authorization", "Bearer " + token);
    }
    newReq.headers.delete("Host");
    newReq.headers.delete("Cookie");
    for (const key of [...newReq.headers.keys()]) {
      if (key.startsWith("x-vercel-")) {
        newReq.headers.delete(key);
      }
    }
    const upstreamResponse = await fetch(newReq);
    const responseHeaders = new Headers(upstreamResponse.headers);
    for (const key of [...responseHeaders.keys()]) {
      if (key.toLowerCase().startsWith("cf-")) {
        responseHeaders.delete(key);
      }
    }
    responseHeaders.delete("content-encoding");
    responseHeaders.delete("content-length");
    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders
    });
  }
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L3VudGlsLWFib3J0ZWQuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L3ZlcnNpb24uanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2V4Y2hhbmdlLXZlcmNlbC1vaWRjLXRva2VuLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL29pZGMvZGlzdC9nZXQtY29udGV4dC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvZ2V0LXZlcmNlbC1vaWRjLXRva2VuLXN5bmMuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L3Rva2VuLWVycm9yLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9lcnJvcnMudHMiLCAiLi4vbm9kZV9tb2R1bGVzL2lzZXhlL3dpbmRvd3MuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2lzZXhlL21vZGUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2lzZXhlL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy93aGljaC93aGljaC5qcyIsICIuLi9ub2RlX21vZHVsZXMvcGF0aC1rZXkvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Nyb3NzLXNwYXduL2xpYi91dGlsL3Jlc29sdmVDb21tYW5kLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9jcm9zcy1zcGF3bi9saWIvdXRpbC9lc2NhcGUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NoZWJhbmctcmVnZXgvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NoZWJhbmctY29tbWFuZC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY3Jvc3Mtc3Bhd24vbGliL3V0aWwvcmVhZFNoZWJhbmcuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Nyb3NzLXNwYXduL2xpYi9wYXJzZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvY3Jvc3Mtc3Bhd24vbGliL2Vub2VudC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY3Jvc3Mtc3Bhd24vaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3N0cmlwLWZpbmFsLW5ld2xpbmUvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL25wbS1ydW4tcGF0aC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvbWltaWMtZm4vaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL29uZXRpbWUvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2h1bWFuLXNpZ25hbHMvc3JjL2NvcmUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2h1bWFuLXNpZ25hbHMvc3JjL3JlYWx0aW1lLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9odW1hbi1zaWduYWxzL3NyYy9zaWduYWxzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9odW1hbi1zaWduYWxzL3NyYy9tYWluLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9leGVjYS9saWIvZXJyb3IuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2V4ZWNhL2xpYi9zdGRpby5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lnbmFsLWV4aXQvc2lnbmFscy5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lnbmFsLWV4aXQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2V4ZWNhL2xpYi9raWxsLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9pcy1zdHJlYW0vaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2dldC1zdHJlYW0vYnVmZmVyLXN0cmVhbS5qcyIsICIuLi9ub2RlX21vZHVsZXMvZ2V0LXN0cmVhbS9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvbWVyZ2Utc3RyZWFtL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9leGVjYS9saWIvc3RyZWFtLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9leGVjYS9saWIvcHJvbWlzZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXhlY2EvbGliL2NvbW1hbmQuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2V4ZWNhL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9lbnZwYXRoLnRzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9lcnJ1dGlscy50cyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9jbGktZXhlYy9zcmMvZnN1dGlscy50cyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9jbGktZXhlYy9zcmMvc2FmZXR5LnRzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2NsaS1leGVjL3NyYy9sb29rdXAudHMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvY2xpLWV4ZWMvc3JjL2V4ZWMudHMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvY2xpLWV4ZWMvc3JjL2luZGV4LnRzIiwgIi4uL25vZGVfbW9kdWxlcy9vcy1wYXRocy9zcmMvbGliL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy94ZGctcG9ydGFibGUvc3JjL2xpYi9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMveGRnLWFwcC1wYXRocy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9jbGktY29uZmlnL2Rpc3QvcGF0aHMuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2NsaS1maWxlcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvdG9rZW4taW8uanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L29hdXRoLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL29pZGMvZGlzdC9hdXRoLWVycm9ycy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvdG9rZW4tdXRpbC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9vaWRjL2Rpc3QvdG9rZW4uanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2dldC12ZXJjZWwtb2lkYy10b2tlbi13aXRoLXJlZnJlc2guanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2NyZWF0ZS12ZXJjZWwtYXBwLXRva2VuLXByb3ZpZGVyLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL29pZGMvZGlzdC9vaWRjLXRva2VuLWZpbGUuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0B2ZXJjZWwvb2lkYy9kaXN0L2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AdmVyY2VsL2Z1bmN0aW9ucy9vaWRjL2F3cy1jcmVkZW50aWFscy1wcm92aWRlci5qcyIsICIuLi9ub2RlX21vZHVsZXMvQHZlcmNlbC9mdW5jdGlvbnMvb2lkYy9pbmRleC5qcyIsICIuLi9wbHMtYXBpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgdW50aWxfYWJvcnRlZF9leHBvcnRzID0ge307XG5fX2V4cG9ydCh1bnRpbF9hYm9ydGVkX2V4cG9ydHMsIHtcbiAgdW50aWxBYm9ydGVkOiAoKSA9PiB1bnRpbEFib3J0ZWRcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlModW50aWxfYWJvcnRlZF9leHBvcnRzKTtcbmZ1bmN0aW9uIHVudGlsQWJvcnRlZChwcm9taXNlLCBzaWduYWwpIHtcbiAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBjb25zdCBvbkFib3J0ID0gKCkgPT4gcmVqZWN0KHNpZ25hbC5yZWFzb24pO1xuICAgIGlmIChzaWduYWwuYWJvcnRlZCkge1xuICAgICAgb25BYm9ydCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzaWduYWwuYWRkRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIG9uQWJvcnQsIHsgb25jZTogdHJ1ZSB9KTtcbiAgICBwcm9taXNlLnRoZW4oXG4gICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgc2lnbmFsLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCBvbkFib3J0KTtcbiAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICB9LFxuICAgICAgKGVycm9yKSA9PiB7XG4gICAgICAgIHNpZ25hbC5yZW1vdmVFdmVudExpc3RlbmVyKFwiYWJvcnRcIiwgb25BYm9ydCk7XG4gICAgICAgIHJlamVjdChlcnJvcik7XG4gICAgICB9XG4gICAgKTtcbiAgfSk7XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgdW50aWxBYm9ydGVkXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgdmVyc2lvbl9leHBvcnRzID0ge307XG5fX2V4cG9ydCh2ZXJzaW9uX2V4cG9ydHMsIHtcbiAgdmVyc2lvbjogKCkgPT4gdmVyc2lvblxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyh2ZXJzaW9uX2V4cG9ydHMpO1xuY29uc3QgdmVyc2lvbiA9IFwiNi4wLjhcIjtcbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICB2ZXJzaW9uXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgZXhjaGFuZ2VfdmVyY2VsX29pZGNfdG9rZW5fZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZXhjaGFuZ2VfdmVyY2VsX29pZGNfdG9rZW5fZXhwb3J0cywge1xuICBleGNoYW5nZVBsYXRmb3JtVmVyY2VsT2lkY1Rva2VuOiAoKSA9PiBleGNoYW5nZVBsYXRmb3JtVmVyY2VsT2lkY1Rva2VuLFxuICBleGNoYW5nZVZlcmNlbE9pZGNUb2tlbjogKCkgPT4gZXhjaGFuZ2VWZXJjZWxPaWRjVG9rZW5cbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoZXhjaGFuZ2VfdmVyY2VsX29pZGNfdG9rZW5fZXhwb3J0cyk7XG52YXIgaW1wb3J0X3VudGlsX2Fib3J0ZWQgPSByZXF1aXJlKFwiLi91bnRpbC1hYm9ydGVkXCIpO1xudmFyIGltcG9ydF92ZXJzaW9uID0gcmVxdWlyZShcIi4vdmVyc2lvblwiKTtcbmNsYXNzIFRva2VuQ2FjaGUge1xuICBjb25zdHJ1Y3RvcihtYXhFbnRyaWVzKSB7XG4gICAgdGhpcy5tYXhFbnRyaWVzID0gbWF4RW50cmllcztcbiAgICB0aGlzLmVudHJpZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuICB9XG4gIC8qKlxuICAgKiBSZXR1cm5zIHRoZSBlbnRyeSBmb3IgdGhlIGtleSB3aGVuIHByZXNlbnQgYW5kIHVuZXhwaXJlZCwgcmVmcmVzaGluZyBpdHNcbiAgICogcmVjZW5jeSBmb3IgTFJVIGV2aWN0aW9uLiBFeHBpcmVkIGVudHJpZXMgYXJlIHJlbW92ZWQgb24gYWNjZXNzLlxuICAgKi9cbiAgZ2V0KGtleSkge1xuICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5lbnRyaWVzLmdldChrZXkpO1xuICAgIGlmIChlbnRyeSA9PT0gdm9pZCAwKSB7XG4gICAgICByZXR1cm4gdm9pZCAwO1xuICAgIH1cbiAgICBpZiAoZW50cnkuZXhwaXJlc0F0IDw9IERhdGUubm93KCkpIHtcbiAgICAgIHRoaXMuZW50cmllcy5kZWxldGUoa2V5KTtcbiAgICAgIHJldHVybiB2b2lkIDA7XG4gICAgfVxuICAgIHRoaXMuZW50cmllcy5kZWxldGUoa2V5KTtcbiAgICB0aGlzLmVudHJpZXMuc2V0KGtleSwgZW50cnkpO1xuICAgIHJldHVybiBlbnRyeTtcbiAgfVxuICAvKipcbiAgICogU3RvcmVzIGFuIGVudHJ5IHVuZGVyIHRoZSBrZXkgYW5kIGV2aWN0cyB0aGUgbGVhc3QtcmVjZW50bHktdXNlZCBlbnRyaWVzXG4gICAqIG9uY2UgdGhlIGNhY2hlIGV4Y2VlZHMgaXRzIHNpemUgbGltaXQuXG4gICAqL1xuICBzZXQoa2V5LCBlbnRyeSkge1xuICAgIHRoaXMuZW50cmllcy5kZWxldGUoa2V5KTtcbiAgICB0aGlzLmVudHJpZXMuc2V0KGtleSwgZW50cnkpO1xuICAgIHdoaWxlICh0aGlzLmVudHJpZXMuc2l6ZSA+IHRoaXMubWF4RW50cmllcykge1xuICAgICAgY29uc3Qgb2xkZXN0ID0gdGhpcy5lbnRyaWVzLmtleXMoKS5uZXh0KCkudmFsdWU7XG4gICAgICBpZiAob2xkZXN0ID09PSB2b2lkIDApIHtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICB0aGlzLmVudHJpZXMuZGVsZXRlKG9sZGVzdCk7XG4gICAgfVxuICB9XG59XG5jb25zdCBNQVhfQ0FDSEVfRU5UUklFUyA9IDFlMztcbmNvbnN0IHRva2VuQ2FjaGUgPSBuZXcgVG9rZW5DYWNoZShNQVhfQ0FDSEVfRU5UUklFUyk7XG5hc3luYyBmdW5jdGlvbiBnZXRDYWNoZUtleShzb3VyY2UsIG9wdGlvbnMpIHtcbiAgY29uc3QgaW5wdXQgPSBKU09OLnN0cmluZ2lmeShbc291cmNlLCBvcHRpb25zLmF1ZGllbmNlLCBvcHRpb25zLmp0aV0pO1xuICBjb25zdCBkaWdlc3QgPSBhd2FpdCBjcnlwdG8uc3VidGxlLmRpZ2VzdChcbiAgICBcIlNIQS0yNTZcIixcbiAgICBuZXcgVGV4dEVuY29kZXIoKS5lbmNvZGUoaW5wdXQpXG4gICk7XG4gIHJldHVybiBBcnJheS5mcm9tKG5ldyBVaW50OEFycmF5KGRpZ2VzdCkpLm1hcCgoYnl0ZSkgPT4gYnl0ZS50b1N0cmluZygxNikucGFkU3RhcnQoMiwgXCIwXCIpKS5qb2luKFwiXCIpO1xufVxuY29uc3QgUkVGUkVTSF9NQVJHSU5fTVMgPSA2MCAqIDYwICogMWUzO1xuY29uc3QgUkVGUkVTSF9KSVRURVJfTVMgPSA1ICogNjAgKiAxZTM7XG5jb25zdCBNSU5fUkVNQUlOSU5HX01TID0gNSAqIDYwICogMWUzO1xuY29uc3QgUkFURV9MSU1JVF9SRVRSSUVTID0gMztcbmNvbnN0IFJFVFJZX0RFTEFZX01TID0gMzUwMDtcbmNvbnN0IFJFVFJZX0pJVFRFUl9NUyA9IDE1MDA7XG5jb25zdCBSRUZSRVNIX1JFVFJZX0RFTEFZX01TID0gNWUzO1xuY29uc3QgTUFYX1JFRlJFU0hfUkVUUllfREVMQVlfTVMgPSAzZTQ7XG5jb25zdCBpbkZsaWdodCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5hc3luYyBmdW5jdGlvbiBleGNoYW5nZVZlcmNlbE9pZGNUb2tlbihvcHRpb25zKSB7XG4gIHJldHVybiBleGNoYW5nZShvcHRpb25zLCB2b2lkIDAsIDApO1xufVxuYXN5bmMgZnVuY3Rpb24gZXhjaGFuZ2VQbGF0Zm9ybVZlcmNlbE9pZGNUb2tlbihvcHRpb25zKSB7XG4gIHJldHVybiBleGNoYW5nZShcbiAgICBvcHRpb25zLFxuICAgIHJlYWRQbGF0Zm9ybVRva2VuKG9wdGlvbnMudG9rZW4pLFxuICAgIE1hdGgubWF4KE1JTl9SRU1BSU5JTkdfTVMsIG9wdGlvbnMuZXhwaXJhdGlvbkJ1ZmZlck1zID8/IDApXG4gICk7XG59XG5mdW5jdGlvbiByZWFkUGxhdGZvcm1Ub2tlbih0b2tlbikge1xuICB0cnkge1xuICAgIGNvbnN0IHBheWxvYWQgPSB0b2tlbi5zcGxpdChcIi5cIilbMV0ucmVwbGFjZSgvLS9nLCBcIitcIikucmVwbGFjZSgvXy9nLCBcIi9cIik7XG4gICAgY29uc3QgeyBpYXQsIG5iZiwgZXhwLCAuLi5jbGFpbXMgfSA9IEpTT04ucGFyc2UoYXRvYihwYXlsb2FkKSk7XG4gICAgaWYgKHR5cGVvZiBleHAgPT09IFwibnVtYmVyXCIpIHtcbiAgICAgIHJldHVybiB7IGNsYWltczogSlNPTi5zdHJpbmdpZnkoY2xhaW1zKSwgZXhwaXJlc0F0OiBleHAgKiAxZTMgfTtcbiAgICB9XG4gIH0gY2F0Y2ggKF9lcnJvcikge1xuICB9XG4gIHJldHVybiB2b2lkIDA7XG59XG5hc3luYyBmdW5jdGlvbiBleGNoYW5nZShvcHRpb25zLCBwbGF0Zm9ybSwgbWluUmVtYWluaW5nTXMpIHtcbiAgaWYgKG9wdGlvbnMuc2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgdGhyb3cgb3B0aW9ucy5zaWduYWwucmVhc29uO1xuICB9XG4gIGNvbnN0IGNhY2hlS2V5ID0gYXdhaXQgZ2V0Q2FjaGVLZXkoXG4gICAgcGxhdGZvcm0gPT09IHZvaWQgMCA/IGB0b2tlbjoke29wdGlvbnMudG9rZW59YCA6IGBjbGFpbXM6JHtwbGF0Zm9ybS5jbGFpbXN9YCxcbiAgICBvcHRpb25zXG4gICk7XG4gIGNvbnN0IGNhY2hlZCA9IG9wdGlvbnMuc2tpcENhY2hlID8gdm9pZCAwIDogdG9rZW5DYWNoZS5nZXQoY2FjaGVLZXkpO1xuICBpZiAoY2FjaGVkICE9PSB2b2lkIDApIHtcbiAgICBpZiAocGxhdGZvcm0gPT09IHZvaWQgMCB8fCBjYWNoZWQuZXhwaXJlc0F0ID49IHBsYXRmb3JtLmV4cGlyZXNBdCkge1xuICAgICAgcmV0dXJuIGNhY2hlZC50b2tlbjtcbiAgICB9XG4gICAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgICBpZiAoY2FjaGVkLmV4cGlyZXNBdCAtIG5vdyA+PSBtaW5SZW1haW5pbmdNcykge1xuICAgICAgaWYgKG5vdyA+PSBjYWNoZWQucmVmcmVzaEF0KSB7XG4gICAgICAgIGV4Y2hhbmdlU2hhcmVkKGNhY2hlS2V5LCBvcHRpb25zKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjYWNoZWQudG9rZW47XG4gICAgfVxuICB9XG4gIGNvbnN0IHJlcXVlc3QgPSBleGNoYW5nZVNoYXJlZChjYWNoZUtleSwgb3B0aW9ucyk7XG4gIHJldHVybiBvcHRpb25zLnNpZ25hbCA/ICgwLCBpbXBvcnRfdW50aWxfYWJvcnRlZC51bnRpbEFib3J0ZWQpKHJlcXVlc3QsIG9wdGlvbnMuc2lnbmFsKSA6IHJlcXVlc3Q7XG59XG5mdW5jdGlvbiBleGNoYW5nZVNoYXJlZChjYWNoZUtleSwgb3B0aW9ucykge1xuICBsZXQgcmVxdWVzdCA9IGluRmxpZ2h0LmdldChjYWNoZUtleSk7XG4gIGlmIChyZXF1ZXN0ID09PSB2b2lkIDApIHtcbiAgICByZXF1ZXN0ID0gcmVxdWVzdEV4Y2hhbmdlKG9wdGlvbnMpLnRoZW4oXG4gICAgICAoeyB0b2tlbiwgZXhwaXJ5IH0pID0+IHtcbiAgICAgICAgY29uc3QgZXhwaXJlc0F0ID0gKGV4cGlyeSA/PyAwKSAqIDFlMztcbiAgICAgICAgaWYgKGV4cGlyZXNBdCA+IERhdGUubm93KCkpIHtcbiAgICAgICAgICBjb25zdCByZWZyZXNoQXQgPSBleHBpcmVzQXQgLSBSRUZSRVNIX01BUkdJTl9NUyAtIE1hdGgucmFuZG9tKCkgKiBSRUZSRVNIX0pJVFRFUl9NUztcbiAgICAgICAgICB0b2tlbkNhY2hlLnNldChjYWNoZUtleSwge1xuICAgICAgICAgICAgdG9rZW4sXG4gICAgICAgICAgICBleHBpcmVzQXQsXG4gICAgICAgICAgICByZWZyZXNoQXQsXG4gICAgICAgICAgICBmYWlsdXJlczogMFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0b2tlbjtcbiAgICAgIH0sXG4gICAgICAoZXJyb3IpID0+IHtcbiAgICAgICAgY29uc3QgY2FjaGVkID0gdG9rZW5DYWNoZS5nZXQoY2FjaGVLZXkpO1xuICAgICAgICBpZiAoY2FjaGVkICE9PSB2b2lkIDApIHtcbiAgICAgICAgICBjYWNoZWQuZmFpbHVyZXMgKz0gMTtcbiAgICAgICAgICBjYWNoZWQucmVmcmVzaEF0ID0gRGF0ZS5ub3coKSArIGdldFJlZnJlc2hSZXRyeURlbGF5TXMoY2FjaGVkLmZhaWx1cmVzKTtcbiAgICAgICAgfVxuICAgICAgICB0aHJvdyBlcnJvcjtcbiAgICAgIH1cbiAgICApLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgaW5GbGlnaHQuZGVsZXRlKGNhY2hlS2V5KTtcbiAgICB9KTtcbiAgICByZXF1ZXN0LmNhdGNoKCgpID0+IHtcbiAgICB9KTtcbiAgICBpbkZsaWdodC5zZXQoY2FjaGVLZXksIHJlcXVlc3QpO1xuICB9XG4gIHJldHVybiByZXF1ZXN0O1xufVxuZnVuY3Rpb24gZ2V0UmVmcmVzaFJldHJ5RGVsYXlNcyhmYWlsdXJlcykge1xuICByZXR1cm4gTWF0aC5taW4oXG4gICAgUkVGUkVTSF9SRVRSWV9ERUxBWV9NUyAqIDIgKiogKGZhaWx1cmVzIC0gMSksXG4gICAgTUFYX1JFRlJFU0hfUkVUUllfREVMQVlfTVNcbiAgKSAqICgwLjUgKyBNYXRoLnJhbmRvbSgpKTtcbn1cbmFzeW5jIGZ1bmN0aW9uIHJlcXVlc3RFeGNoYW5nZShvcHRpb25zKSB7XG4gIGZvciAobGV0IGF0dGVtcHQgPSAwOyA7IGF0dGVtcHQrKykge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXCJodHRwczovL29pZGMudmVyY2VsLmNvbS9+dG9rZW5cIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgIEFjY2VwdDogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgIFwiVXNlci1BZ2VudFwiOiBgQHZlcmNlbC9vaWRjQCR7aW1wb3J0X3ZlcnNpb24udmVyc2lvbn1gXG4gICAgICB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICB0b2tlbjogb3B0aW9ucy50b2tlbixcbiAgICAgICAgYXVkOiBvcHRpb25zLmF1ZGllbmNlLFxuICAgICAgICAuLi5vcHRpb25zLmp0aSA/IHsganRpOiBvcHRpb25zLmp0aSB9IDogdm9pZCAwXG4gICAgICB9KVxuICAgIH0pO1xuICAgIGlmIChyZXNwb25zZS5zdGF0dXMgPT09IDQyOSAmJiBhdHRlbXB0IDwgUkFURV9MSU1JVF9SRVRSSUVTKSB7XG4gICAgICBhd2FpdCByZXNwb25zZS5ib2R5Py5jYW5jZWwoKS5jYXRjaCgoKSA9PiB7XG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGRlbGF5ID0gUkVUUllfREVMQVlfTVMgKyBNYXRoLnJhbmRvbSgpICogUkVUUllfSklUVEVSX01TO1xuICAgICAgYXdhaXQgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgZGVsYXkpKTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICAgIGBGYWlsZWQgdG8gZXhjaGFuZ2UgdG9rZW46ICR7YXdhaXQgcmVhZEVycm9yTWVzc2FnZShyZXNwb25zZSl9YFxuICAgICAgKTtcbiAgICB9XG4gICAgbGV0IGRhdGE7XG4gICAgdHJ5IHtcbiAgICAgIGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgfSBjYXRjaCAoX2Vycm9yKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gZXhjaGFuZ2UgdG9rZW46IHJlc3BvbnNlIHdhcyBub3QgdmFsaWQgSlNPTlwiKTtcbiAgICB9XG4gICAgaWYgKCFkYXRhIHx8IHR5cGVvZiBkYXRhICE9PSBcIm9iamVjdFwiIHx8ICEoXCJ0b2tlblwiIGluIGRhdGEpIHx8IHR5cGVvZiBkYXRhLnRva2VuICE9PSBcInN0cmluZ1wiKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICAgIFwiRmFpbGVkIHRvIGV4Y2hhbmdlIHRva2VuOiByZXNwb25zZSBkaWQgbm90IGNvbnRhaW4gYSB0b2tlblwiXG4gICAgICApO1xuICAgIH1cbiAgICBjb25zdCBleHBpcnkgPSBcImV4cGlyeVwiIGluIGRhdGEgJiYgdHlwZW9mIGRhdGEuZXhwaXJ5ID09PSBcIm51bWJlclwiID8gZGF0YS5leHBpcnkgOiB2b2lkIDA7XG4gICAgcmV0dXJuIHsgdG9rZW46IGRhdGEudG9rZW4sIGV4cGlyeSB9O1xuICB9XG59XG5hc3luYyBmdW5jdGlvbiByZWFkRXJyb3JNZXNzYWdlKHJlc3BvbnNlKSB7XG4gIHRyeSB7XG4gICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICBpZiAoZGF0YSAmJiB0eXBlb2YgZGF0YSA9PT0gXCJvYmplY3RcIiAmJiBcImVycm9yXCIgaW4gZGF0YSAmJiB0eXBlb2YgZGF0YS5lcnJvciA9PT0gXCJzdHJpbmdcIikge1xuICAgICAgcmV0dXJuIGRhdGEuZXJyb3I7XG4gICAgfVxuICB9IGNhdGNoIChfZXJyb3IpIHtcbiAgfVxuICByZXR1cm4gcmVzcG9uc2Uuc3RhdHVzVGV4dCB8fCBgSFRUUCAke3Jlc3BvbnNlLnN0YXR1c31gO1xufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIGV4Y2hhbmdlUGxhdGZvcm1WZXJjZWxPaWRjVG9rZW4sXG4gIGV4Y2hhbmdlVmVyY2VsT2lkY1Rva2VuXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgZ2V0X2NvbnRleHRfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZ2V0X2NvbnRleHRfZXhwb3J0cywge1xuICBTWU1CT0xfRk9SX1JFUV9DT05URVhUOiAoKSA9PiBTWU1CT0xfRk9SX1JFUV9DT05URVhULFxuICBnZXRDb250ZXh0OiAoKSA9PiBnZXRDb250ZXh0XG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGdldF9jb250ZXh0X2V4cG9ydHMpO1xuY29uc3QgU1lNQk9MX0ZPUl9SRVFfQ09OVEVYVCA9IFN5bWJvbC5mb3IoXCJAdmVyY2VsL3JlcXVlc3QtY29udGV4dFwiKTtcbmZ1bmN0aW9uIGdldENvbnRleHQoKSB7XG4gIGNvbnN0IGZyb21TeW1ib2wgPSBnbG9iYWxUaGlzO1xuICByZXR1cm4gZnJvbVN5bWJvbFtTWU1CT0xfRk9SX1JFUV9DT05URVhUXT8uZ2V0Py4oKSA/PyB7fTtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBTWU1CT0xfRk9SX1JFUV9DT05URVhULFxuICBnZXRDb250ZXh0XG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3N5bmNfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3N5bmNfZXhwb3J0cywge1xuICBnZXRWZXJjZWxPaWRjVG9rZW5TeW5jOiAoKSA9PiBnZXRWZXJjZWxPaWRjVG9rZW5TeW5jXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKGdldF92ZXJjZWxfb2lkY190b2tlbl9zeW5jX2V4cG9ydHMpO1xudmFyIGltcG9ydF9nZXRfY29udGV4dCA9IHJlcXVpcmUoXCIuL2dldC1jb250ZXh0XCIpO1xuZnVuY3Rpb24gZ2V0VmVyY2VsT2lkY1Rva2VuU3luYygpIHtcbiAgY29uc3QgdG9rZW4gPSAoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkuaGVhZGVycz8uW1wieC12ZXJjZWwtb2lkYy10b2tlblwiXSA/PyBwcm9jZXNzLmVudi5WRVJDRUxfT0lEQ19UT0tFTjtcbiAgaWYgKCF0b2tlbikge1xuICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgIGBUaGUgJ3gtdmVyY2VsLW9pZGMtdG9rZW4nIGhlYWRlciBpcyBtaXNzaW5nIGZyb20gdGhlIHJlcXVlc3QuYFxuICAgICk7XG4gIH1cbiAgcmV0dXJuIHRva2VuO1xufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIGdldFZlcmNlbE9pZGNUb2tlblN5bmNcbn0pO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciB0b2tlbl9lcnJvcl9leHBvcnRzID0ge307XG5fX2V4cG9ydCh0b2tlbl9lcnJvcl9leHBvcnRzLCB7XG4gIFZlcmNlbE9pZGNUb2tlbkVycm9yOiAoKSA9PiBWZXJjZWxPaWRjVG9rZW5FcnJvclxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyh0b2tlbl9lcnJvcl9leHBvcnRzKTtcbmNsYXNzIFZlcmNlbE9pZGNUb2tlbkVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICBjb25zdHJ1Y3RvcihtZXNzYWdlLCBjYXVzZSkge1xuICAgIHN1cGVyKG1lc3NhZ2UpO1xuICAgIHRoaXMubmFtZSA9IFwiVmVyY2VsT2lkY1Rva2VuRXJyb3JcIjtcbiAgICB0aGlzLmNhdXNlID0gY2F1c2U7XG4gIH1cbiAgdG9TdHJpbmcoKSB7XG4gICAgaWYgKHRoaXMuY2F1c2UpIHtcbiAgICAgIHJldHVybiBgJHt0aGlzLm5hbWV9OiAke3RoaXMubWVzc2FnZX06ICR7dGhpcy5jYXVzZX1gO1xuICAgIH1cbiAgICByZXR1cm4gYCR7dGhpcy5uYW1lfTogJHt0aGlzLm1lc3NhZ2V9YDtcbiAgfVxufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIFZlcmNlbE9pZGNUb2tlbkVycm9yXG59KTtcbiIsICJpbXBvcnQgeyBzdGF0IH0gZnJvbSAnbm9kZTpmcy9wcm9taXNlcyc7XG5pbXBvcnQgdHlwZSB7IFJlc29sdXRpb25EaWFnbm9zdGljcyB9IGZyb20gJy4vZGlhZ25vc3RpY3MnO1xuaW1wb3J0IHR5cGUgeyBWZXJjZWxDbGlFcnJvckNvZGUsIFZlcmNlbENsaUludm9jYXRpb24gfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiBFcnJvciByZXR1cm5lZCB3aGVuIENMSSByZXNvbHV0aW9uIG9yIGV4ZWN1dGlvbiBmYWlscy5cbiAqXG4gKiBgY29kZWAgaXMgYWx3YXlzIHNldC4gVGhlIHJlbWFpbmluZyBmaWVsZHMgYXJlIHBvcHVsYXRlZCB3aGVuIHRoZSBmYWlsdXJlXG4gKiBoYXBwZW5lZCBhZnRlciBhIENMSSBpbnZvY2F0aW9uIHdhcyByZXNvbHZlZCBvciBzdGFydGVkLlxuICovXG5leHBvcnQgY2xhc3MgVmVyY2VsQ2xpRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gIC8qKlxuICAgKiBTdGFibGUgbWFjaGluZS1yZWFkYWJsZSBlcnJvciBjb2RlLlxuICAgKi9cbiAgY29kZTogVmVyY2VsQ2xpRXJyb3JDb2RlO1xuXG4gIC8qKlxuICAgKiBSZXNvbHZlZCBDTEkgY29tbWFuZCBhbmQgYXJndW1lbnRzLCB3aGVuIGF2YWlsYWJsZS5cbiAgICovXG4gIGludm9jYXRpb24/OiBWZXJjZWxDbGlJbnZvY2F0aW9uO1xuXG4gIC8qKlxuICAgKiBDYXB0dXJlZCBzdGFuZGFyZCBvdXRwdXQgZnJvbSB0aGUgZmFpbGVkIHByb2Nlc3MsIHdoZW4gYXZhaWxhYmxlLlxuICAgKi9cbiAgc3Rkb3V0Pzogc3RyaW5nO1xuXG4gIC8qKlxuICAgKiBDYXB0dXJlZCBzdGFuZGFyZCBlcnJvciBmcm9tIHRoZSBmYWlsZWQgcHJvY2Vzcywgd2hlbiBhdmFpbGFibGUuXG4gICAqL1xuICBzdGRlcnI/OiBzdHJpbmc7XG5cbiAgLyoqXG4gICAqIFByb2Nlc3MgZXhpdCBjb2RlIGZvciBub24temVybyBleGl0cywgd2hlbiBhdmFpbGFibGUuXG4gICAqL1xuICBleGl0Q29kZT86IG51bWJlcjtcblxuICBjb25zdHJ1Y3RvcihvcHRpb25zOiB7XG4gICAgY29kZTogVmVyY2VsQ2xpRXJyb3JDb2RlO1xuICAgIG1lc3NhZ2U6IHN0cmluZztcbiAgICBpbnZvY2F0aW9uPzogVmVyY2VsQ2xpSW52b2NhdGlvbjtcbiAgICBzdGRvdXQ/OiBzdHJpbmc7XG4gICAgc3RkZXJyPzogc3RyaW5nO1xuICAgIGV4aXRDb2RlPzogbnVtYmVyO1xuICAgIGNhdXNlPzogdW5rbm93bjtcbiAgfSkge1xuICAgIHN1cGVyKG9wdGlvbnMubWVzc2FnZSk7XG4gICAgdGhpcy5uYW1lID0gJ1ZlcmNlbENsaUVycm9yJztcbiAgICB0aGlzLmNvZGUgPSBvcHRpb25zLmNvZGU7XG4gICAgdGhpcy5pbnZvY2F0aW9uID0gb3B0aW9ucy5pbnZvY2F0aW9uO1xuICAgIHRoaXMuc3Rkb3V0ID0gb3B0aW9ucy5zdGRvdXQ7XG4gICAgdGhpcy5zdGRlcnIgPSBvcHRpb25zLnN0ZGVycjtcbiAgICB0aGlzLmV4aXRDb2RlID0gb3B0aW9ucy5leGl0Q29kZTtcbiAgICBpZiAob3B0aW9ucy5jYXVzZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAodGhpcyBhcyBFcnJvciAmIHsgY2F1c2U/OiB1bmtub3duIH0pLmNhdXNlID0gb3B0aW9ucy5jYXVzZTtcbiAgICB9XG4gIH1cbn1cblxuLyoqXG4gKiBCdWlsZHMgYSBub3QtZm91bmQgZXJyb3IgbWVzc2FnZSB3aXRoIGRpYWdub3N0aWNzIGZyb20gbG9jYWwgYmluIHJlc29sdXRpb24uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRDbGlOb3RGb3VuZE1lc3NhZ2UoXG4gIGRpYWdub3N0aWNzOiBSZXNvbHV0aW9uRGlhZ25vc3RpY3Ncbik6IHN0cmluZyB7XG4gIGNvbnN0IGRldGFpbHM6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IHsgbG9jYWxCaW5TZWFyY2ggfSA9IGRpYWdub3N0aWNzO1xuXG4gIGlmIChsb2NhbEJpblNlYXJjaC5zdG9wUmVhc29uID09PSAncHJvamVjdC1yb290LW1hcmtlcicpIHtcbiAgICBkZXRhaWxzLnB1c2goXG4gICAgICBgTG9jYWwgYmluIGxvb2t1cCBzdG9wcGVkIGF0ICR7SlNPTi5zdHJpbmdpZnkobG9jYWxCaW5TZWFyY2guc3RvcHBlZEF0KX0gKCR7SlNPTi5zdHJpbmdpZnkobG9jYWxCaW5TZWFyY2gubWFya2VyUGF0aCl9KS5gXG4gICAgKTtcbiAgfSBlbHNlIGlmIChsb2NhbEJpblNlYXJjaC5zdG9wUmVhc29uID09PSAnZmlsZXN5c3RlbS1yb290Jykge1xuICAgIGRldGFpbHMucHVzaChcbiAgICAgIGBObyBwcm9qZWN0IHJvb3QgbWFya2VyIHdhcyBmb3VuZCBmcm9tICR7SlNPTi5zdHJpbmdpZnkobG9jYWxCaW5TZWFyY2guc2VhcmNoUm9vdCl9OyBsb2NhbCBiaW4gbG9va3VwIHJlYWNoZWQgdGhlIGZpbGVzeXN0ZW0gcm9vdC5gXG4gICAgKTtcbiAgfVxuXG4gIGZvciAoY29uc3Qgc2tpcHBlZE5vZGVNb2R1bGVzIG9mIGxvY2FsQmluU2VhcmNoLnNraXBwZWROb2RlTW9kdWxlcykge1xuICAgIGRldGFpbHMucHVzaChcbiAgICAgIGBTa2lwcGVkICR7SlNPTi5zdHJpbmdpZnkoc2tpcHBlZE5vZGVNb2R1bGVzLmRpcmVjdG9yeSl9OiAke3NraXBwZWROb2RlTW9kdWxlcy5yZWFzb259LmBcbiAgICApO1xuICB9XG5cbiAgZm9yIChjb25zdCBza2lwcGVkTG9jYWxCaW4gb2YgZGlhZ25vc3RpY3Muc2tpcHBlZExvY2FsQmlucykge1xuICAgIGRldGFpbHMucHVzaChcbiAgICAgIGBTa2lwcGVkICR7SlNPTi5zdHJpbmdpZnkoc2tpcHBlZExvY2FsQmluLmNhbmRpZGF0ZSl9OiAke3NraXBwZWRMb2NhbEJpbi5yZWFzb259LmBcbiAgICApO1xuICB9XG5cbiAgaWYgKGRldGFpbHMubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuICdVbmFibGUgdG8gZmluZCBhIHVzYWJsZSBWZXJjZWwgQ0xJIGluc3RhbGxhdGlvbi4nO1xuICB9XG5cbiAgcmV0dXJuIFsnVW5hYmxlIHRvIGZpbmQgYSB1c2FibGUgVmVyY2VsIENMSSBpbnN0YWxsYXRpb24uJywgLi4uZGV0YWlsc10uam9pbihcbiAgICAnXFxuJ1xuICApO1xufVxuXG4vKipcbiAqIFZlcmlmaWVzIHRoYXQgdGhlIHJlc29sdmVkIHdvcmtpbmcgZGlyZWN0b3J5IGV4aXN0cyBhbmQgaXMgYSBkaXJlY3RvcnkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhc3NlcnRWYWxpZEN3ZChjd2Q6IHN0cmluZykge1xuICB0cnkge1xuICAgIGlmICghKGF3YWl0IHN0YXQoY3dkKSkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdub3QgYSBkaXJlY3RvcnknKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIHRocm93IG5ldyBWZXJjZWxDbGlFcnJvcih7XG4gICAgICBjb2RlOiAnVkVSQ0VMX0NMSV9JTlZBTElEX0NXRCcsXG4gICAgICBtZXNzYWdlOiBgV29ya2luZyBkaXJlY3RvcnkgJHtKU09OLnN0cmluZ2lmeShjd2QpfSBkb2VzIG5vdCBleGlzdCBvciBpcyBub3QgYSBkaXJlY3RvcnkuYCxcbiAgICB9KTtcbiAgfVxufVxuXG4vKipcbiAqIENvbnZlcnRzIGVycm9ycyBmcm9tIGBleGVjYWAgaW50byBzdGFibGUgYFZlcmNlbENsaUVycm9yYCBpbnN0YW5jZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB0b1ZlcmNlbENsaUVycm9yKFxuICBpbnZvY2F0aW9uOiBWZXJjZWxDbGlJbnZvY2F0aW9uLFxuICBlcnJvcjogdW5rbm93blxuKTogVmVyY2VsQ2xpRXJyb3Ige1xuICBpZiAodHlwZW9mIGVycm9yID09PSAnb2JqZWN0JyAmJiBlcnJvciAhPT0gbnVsbCkge1xuICAgIGNvbnN0IGV4ZWNhRXJyb3IgPSBlcnJvciBhcyB7XG4gICAgICBjb2RlPzogc3RyaW5nO1xuICAgICAgZXhpdENvZGU/OiBudW1iZXI7XG4gICAgICB0aW1lZE91dD86IGJvb2xlYW47XG4gICAgICBpc0NhbmNlbGVkPzogYm9vbGVhbjtcbiAgICAgIHNpZ25hbD86IHN0cmluZyB8IG51bGw7XG4gICAgICBzdGRvdXQ/OiBzdHJpbmc7XG4gICAgICBzdGRlcnI/OiBzdHJpbmc7XG4gICAgICBzaG9ydE1lc3NhZ2U/OiBzdHJpbmc7XG4gICAgICBtZXNzYWdlPzogc3RyaW5nO1xuICAgIH07XG5cbiAgICBpZiAoZXhlY2FFcnJvci5jb2RlID09PSAnRU5PRU5UJykge1xuICAgICAgcmV0dXJuIG5ldyBWZXJjZWxDbGlFcnJvcih7XG4gICAgICAgIGNvZGU6ICdWRVJDRUxfQ0xJX05PVF9GT1VORCcsXG4gICAgICAgIG1lc3NhZ2U6IGBVbmFibGUgdG8gZmluZCBWZXJjZWwgQ0xJIGNvbW1hbmQgJHtKU09OLnN0cmluZ2lmeShpbnZvY2F0aW9uLmNvbW1hbmQpfS5gLFxuICAgICAgICBpbnZvY2F0aW9uLFxuICAgICAgICBjYXVzZTogZXJyb3IsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAoZXhlY2FFcnJvci5jb2RlID09PSAnRUFDQ0VTJyB8fCBleGVjYUVycm9yLmNvZGUgPT09ICdFUEVSTScpIHtcbiAgICAgIHJldHVybiBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgICAgICBjb2RlOiAnVkVSQ0VMX0NMSV9QRVJNSVNTSU9OX0RFTklFRCcsXG4gICAgICAgIG1lc3NhZ2U6IGBQZXJtaXNzaW9uIGRlbmllZCB3aGlsZSBleGVjdXRpbmcgVmVyY2VsIENMSSBjb21tYW5kICR7SlNPTi5zdHJpbmdpZnkoaW52b2NhdGlvbi5jb21tYW5kKX0uYCxcbiAgICAgICAgaW52b2NhdGlvbixcbiAgICAgICAgY2F1c2U6IGVycm9yLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKGV4ZWNhRXJyb3IudGltZWRPdXQpIHtcbiAgICAgIHJldHVybiBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgICAgICBjb2RlOiAnVkVSQ0VMX0NMSV9USU1FRF9PVVQnLFxuICAgICAgICBtZXNzYWdlOiBgVGltZWQgb3V0IHdoaWxlIGV4ZWN1dGluZyBWZXJjZWwgQ0xJIGNvbW1hbmQgJHtKU09OLnN0cmluZ2lmeShpbnZvY2F0aW9uLmNvbW1hbmQpfS5gLFxuICAgICAgICBpbnZvY2F0aW9uLFxuICAgICAgICBzdGRvdXQ6IGV4ZWNhRXJyb3Iuc3Rkb3V0LFxuICAgICAgICBzdGRlcnI6IGV4ZWNhRXJyb3Iuc3RkZXJyLFxuICAgICAgICBjYXVzZTogZXJyb3IsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAoZXhlY2FFcnJvci5pc0NhbmNlbGVkKSB7XG4gICAgICByZXR1cm4gbmV3IFZlcmNlbENsaUVycm9yKHtcbiAgICAgICAgY29kZTogJ1ZFUkNFTF9DTElfQ0FOQ0VMRUQnLFxuICAgICAgICBtZXNzYWdlOiBgQ2FuY2VsZWQgd2hpbGUgZXhlY3V0aW5nIFZlcmNlbCBDTEkgY29tbWFuZCAke0pTT04uc3RyaW5naWZ5KGludm9jYXRpb24uY29tbWFuZCl9LmAsXG4gICAgICAgIGludm9jYXRpb24sXG4gICAgICAgIHN0ZG91dDogZXhlY2FFcnJvci5zdGRvdXQsXG4gICAgICAgIHN0ZGVycjogZXhlY2FFcnJvci5zdGRlcnIsXG4gICAgICAgIGNhdXNlOiBlcnJvcixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGlmIChleGVjYUVycm9yLnNpZ25hbCkge1xuICAgICAgcmV0dXJuIG5ldyBWZXJjZWxDbGlFcnJvcih7XG4gICAgICAgIGNvZGU6ICdWRVJDRUxfQ0xJX1NJR05BTEVEJyxcbiAgICAgICAgbWVzc2FnZTogYFZlcmNlbCBDTEkgY29tbWFuZCAke0pTT04uc3RyaW5naWZ5KGludm9jYXRpb24uY29tbWFuZCl9IGV4aXRlZCBkdWUgdG8gc2lnbmFsICR7ZXhlY2FFcnJvci5zaWduYWx9LmAsXG4gICAgICAgIGludm9jYXRpb24sXG4gICAgICAgIHN0ZG91dDogZXhlY2FFcnJvci5zdGRvdXQsXG4gICAgICAgIHN0ZGVycjogZXhlY2FFcnJvci5zdGRlcnIsXG4gICAgICAgIGNhdXNlOiBlcnJvcixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2YgZXhlY2FFcnJvci5leGl0Q29kZSA9PT0gJ251bWJlcicpIHtcbiAgICAgIHJldHVybiBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgICAgICBjb2RlOiAnVkVSQ0VMX0NMSV9FUlJPUkVEJyxcbiAgICAgICAgbWVzc2FnZTpcbiAgICAgICAgICBleGVjYUVycm9yLnNob3J0TWVzc2FnZSA/P1xuICAgICAgICAgIGV4ZWNhRXJyb3IubWVzc2FnZSA/P1xuICAgICAgICAgIGBWZXJjZWwgQ0xJIGNvbW1hbmQgJHtKU09OLnN0cmluZ2lmeShpbnZvY2F0aW9uLmNvbW1hbmQpfSBleGl0ZWQgd2l0aCBjb2RlICR7ZXhlY2FFcnJvci5leGl0Q29kZX0uYCxcbiAgICAgICAgaW52b2NhdGlvbixcbiAgICAgICAgc3Rkb3V0OiBleGVjYUVycm9yLnN0ZG91dCxcbiAgICAgICAgc3RkZXJyOiBleGVjYUVycm9yLnN0ZGVycixcbiAgICAgICAgZXhpdENvZGU6IGV4ZWNhRXJyb3IuZXhpdENvZGUsXG4gICAgICAgIGNhdXNlOiBlcnJvcixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgIGNvZGU6ICdWRVJDRUxfQ0xJX0VYRUNfRkFJTEVEJyxcbiAgICBtZXNzYWdlOiBgQ291bGQgbm90IGV4ZWN1dGUgVmVyY2VsIENMSSBjb21tYW5kICR7SlNPTi5zdHJpbmdpZnkoaW52b2NhdGlvbi5jb21tYW5kKX0uYCxcbiAgICBpbnZvY2F0aW9uLFxuICAgIGNhdXNlOiBlcnJvcixcbiAgfSk7XG59XG4iLCAibW9kdWxlLmV4cG9ydHMgPSBpc2V4ZVxuaXNleGUuc3luYyA9IHN5bmNcblxudmFyIGZzID0gcmVxdWlyZSgnZnMnKVxuXG5mdW5jdGlvbiBjaGVja1BhdGhFeHQgKHBhdGgsIG9wdGlvbnMpIHtcbiAgdmFyIHBhdGhleHQgPSBvcHRpb25zLnBhdGhFeHQgIT09IHVuZGVmaW5lZCA/XG4gICAgb3B0aW9ucy5wYXRoRXh0IDogcHJvY2Vzcy5lbnYuUEFUSEVYVFxuXG4gIGlmICghcGF0aGV4dCkge1xuICAgIHJldHVybiB0cnVlXG4gIH1cblxuICBwYXRoZXh0ID0gcGF0aGV4dC5zcGxpdCgnOycpXG4gIGlmIChwYXRoZXh0LmluZGV4T2YoJycpICE9PSAtMSkge1xuICAgIHJldHVybiB0cnVlXG4gIH1cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBwYXRoZXh0Lmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIHAgPSBwYXRoZXh0W2ldLnRvTG93ZXJDYXNlKClcbiAgICBpZiAocCAmJiBwYXRoLnN1YnN0cigtcC5sZW5ndGgpLnRvTG93ZXJDYXNlKCkgPT09IHApIHtcbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuICB9XG4gIHJldHVybiBmYWxzZVxufVxuXG5mdW5jdGlvbiBjaGVja1N0YXQgKHN0YXQsIHBhdGgsIG9wdGlvbnMpIHtcbiAgaWYgKCFzdGF0LmlzU3ltYm9saWNMaW5rKCkgJiYgIXN0YXQuaXNGaWxlKCkpIHtcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuICByZXR1cm4gY2hlY2tQYXRoRXh0KHBhdGgsIG9wdGlvbnMpXG59XG5cbmZ1bmN0aW9uIGlzZXhlIChwYXRoLCBvcHRpb25zLCBjYikge1xuICBmcy5zdGF0KHBhdGgsIGZ1bmN0aW9uIChlciwgc3RhdCkge1xuICAgIGNiKGVyLCBlciA/IGZhbHNlIDogY2hlY2tTdGF0KHN0YXQsIHBhdGgsIG9wdGlvbnMpKVxuICB9KVxufVxuXG5mdW5jdGlvbiBzeW5jIChwYXRoLCBvcHRpb25zKSB7XG4gIHJldHVybiBjaGVja1N0YXQoZnMuc3RhdFN5bmMocGF0aCksIHBhdGgsIG9wdGlvbnMpXG59XG4iLCAibW9kdWxlLmV4cG9ydHMgPSBpc2V4ZVxuaXNleGUuc3luYyA9IHN5bmNcblxudmFyIGZzID0gcmVxdWlyZSgnZnMnKVxuXG5mdW5jdGlvbiBpc2V4ZSAocGF0aCwgb3B0aW9ucywgY2IpIHtcbiAgZnMuc3RhdChwYXRoLCBmdW5jdGlvbiAoZXIsIHN0YXQpIHtcbiAgICBjYihlciwgZXIgPyBmYWxzZSA6IGNoZWNrU3RhdChzdGF0LCBvcHRpb25zKSlcbiAgfSlcbn1cblxuZnVuY3Rpb24gc3luYyAocGF0aCwgb3B0aW9ucykge1xuICByZXR1cm4gY2hlY2tTdGF0KGZzLnN0YXRTeW5jKHBhdGgpLCBvcHRpb25zKVxufVxuXG5mdW5jdGlvbiBjaGVja1N0YXQgKHN0YXQsIG9wdGlvbnMpIHtcbiAgcmV0dXJuIHN0YXQuaXNGaWxlKCkgJiYgY2hlY2tNb2RlKHN0YXQsIG9wdGlvbnMpXG59XG5cbmZ1bmN0aW9uIGNoZWNrTW9kZSAoc3RhdCwgb3B0aW9ucykge1xuICB2YXIgbW9kID0gc3RhdC5tb2RlXG4gIHZhciB1aWQgPSBzdGF0LnVpZFxuICB2YXIgZ2lkID0gc3RhdC5naWRcblxuICB2YXIgbXlVaWQgPSBvcHRpb25zLnVpZCAhPT0gdW5kZWZpbmVkID9cbiAgICBvcHRpb25zLnVpZCA6IHByb2Nlc3MuZ2V0dWlkICYmIHByb2Nlc3MuZ2V0dWlkKClcbiAgdmFyIG15R2lkID0gb3B0aW9ucy5naWQgIT09IHVuZGVmaW5lZCA/XG4gICAgb3B0aW9ucy5naWQgOiBwcm9jZXNzLmdldGdpZCAmJiBwcm9jZXNzLmdldGdpZCgpXG5cbiAgdmFyIHUgPSBwYXJzZUludCgnMTAwJywgOClcbiAgdmFyIGcgPSBwYXJzZUludCgnMDEwJywgOClcbiAgdmFyIG8gPSBwYXJzZUludCgnMDAxJywgOClcbiAgdmFyIHVnID0gdSB8IGdcblxuICB2YXIgcmV0ID0gKG1vZCAmIG8pIHx8XG4gICAgKG1vZCAmIGcpICYmIGdpZCA9PT0gbXlHaWQgfHxcbiAgICAobW9kICYgdSkgJiYgdWlkID09PSBteVVpZCB8fFxuICAgIChtb2QgJiB1ZykgJiYgbXlVaWQgPT09IDBcblxuICByZXR1cm4gcmV0XG59XG4iLCAidmFyIGZzID0gcmVxdWlyZSgnZnMnKVxudmFyIGNvcmVcbmlmIChwcm9jZXNzLnBsYXRmb3JtID09PSAnd2luMzInIHx8IGdsb2JhbC5URVNUSU5HX1dJTkRPV1MpIHtcbiAgY29yZSA9IHJlcXVpcmUoJy4vd2luZG93cy5qcycpXG59IGVsc2Uge1xuICBjb3JlID0gcmVxdWlyZSgnLi9tb2RlLmpzJylcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBpc2V4ZVxuaXNleGUuc3luYyA9IHN5bmNcblxuZnVuY3Rpb24gaXNleGUgKHBhdGgsIG9wdGlvbnMsIGNiKSB7XG4gIGlmICh0eXBlb2Ygb3B0aW9ucyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgIGNiID0gb3B0aW9uc1xuICAgIG9wdGlvbnMgPSB7fVxuICB9XG5cbiAgaWYgKCFjYikge1xuICAgIGlmICh0eXBlb2YgUHJvbWlzZSAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignY2FsbGJhY2sgbm90IHByb3ZpZGVkJylcbiAgICB9XG5cbiAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgaXNleGUocGF0aCwgb3B0aW9ucyB8fCB7fSwgZnVuY3Rpb24gKGVyLCBpcykge1xuICAgICAgICBpZiAoZXIpIHtcbiAgICAgICAgICByZWplY3QoZXIpXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmVzb2x2ZShpcylcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9KVxuICB9XG5cbiAgY29yZShwYXRoLCBvcHRpb25zIHx8IHt9LCBmdW5jdGlvbiAoZXIsIGlzKSB7XG4gICAgLy8gaWdub3JlIEVBQ0NFUyBiZWNhdXNlIHRoYXQganVzdCBtZWFucyB3ZSBhcmVuJ3QgYWxsb3dlZCB0byBydW4gaXRcbiAgICBpZiAoZXIpIHtcbiAgICAgIGlmIChlci5jb2RlID09PSAnRUFDQ0VTJyB8fCBvcHRpb25zICYmIG9wdGlvbnMuaWdub3JlRXJyb3JzKSB7XG4gICAgICAgIGVyID0gbnVsbFxuICAgICAgICBpcyA9IGZhbHNlXG4gICAgICB9XG4gICAgfVxuICAgIGNiKGVyLCBpcylcbiAgfSlcbn1cblxuZnVuY3Rpb24gc3luYyAocGF0aCwgb3B0aW9ucykge1xuICAvLyBteSBraW5nZG9tIGZvciBhIGZpbHRlcmVkIGNhdGNoXG4gIHRyeSB7XG4gICAgcmV0dXJuIGNvcmUuc3luYyhwYXRoLCBvcHRpb25zIHx8IHt9KVxuICB9IGNhdGNoIChlcikge1xuICAgIGlmIChvcHRpb25zICYmIG9wdGlvbnMuaWdub3JlRXJyb3JzIHx8IGVyLmNvZGUgPT09ICdFQUNDRVMnKSB7XG4gICAgICByZXR1cm4gZmFsc2VcbiAgICB9IGVsc2Uge1xuICAgICAgdGhyb3cgZXJcbiAgICB9XG4gIH1cbn1cbiIsICJjb25zdCBpc1dpbmRvd3MgPSBwcm9jZXNzLnBsYXRmb3JtID09PSAnd2luMzInIHx8XG4gICAgcHJvY2Vzcy5lbnYuT1NUWVBFID09PSAnY3lnd2luJyB8fFxuICAgIHByb2Nlc3MuZW52Lk9TVFlQRSA9PT0gJ21zeXMnXG5cbmNvbnN0IHBhdGggPSByZXF1aXJlKCdwYXRoJylcbmNvbnN0IENPTE9OID0gaXNXaW5kb3dzID8gJzsnIDogJzonXG5jb25zdCBpc2V4ZSA9IHJlcXVpcmUoJ2lzZXhlJylcblxuY29uc3QgZ2V0Tm90Rm91bmRFcnJvciA9IChjbWQpID0+XG4gIE9iamVjdC5hc3NpZ24obmV3IEVycm9yKGBub3QgZm91bmQ6ICR7Y21kfWApLCB7IGNvZGU6ICdFTk9FTlQnIH0pXG5cbmNvbnN0IGdldFBhdGhJbmZvID0gKGNtZCwgb3B0KSA9PiB7XG4gIGNvbnN0IGNvbG9uID0gb3B0LmNvbG9uIHx8IENPTE9OXG5cbiAgLy8gSWYgaXQgaGFzIGEgc2xhc2gsIHRoZW4gd2UgZG9uJ3QgYm90aGVyIHNlYXJjaGluZyB0aGUgcGF0aGVudi5cbiAgLy8ganVzdCBjaGVjayB0aGUgZmlsZSBpdHNlbGYsIGFuZCB0aGF0J3MgaXQuXG4gIGNvbnN0IHBhdGhFbnYgPSBjbWQubWF0Y2goL1xcLy8pIHx8IGlzV2luZG93cyAmJiBjbWQubWF0Y2goL1xcXFwvKSA/IFsnJ11cbiAgICA6IChcbiAgICAgIFtcbiAgICAgICAgLy8gd2luZG93cyBhbHdheXMgY2hlY2tzIHRoZSBjd2QgZmlyc3RcbiAgICAgICAgLi4uKGlzV2luZG93cyA/IFtwcm9jZXNzLmN3ZCgpXSA6IFtdKSxcbiAgICAgICAgLi4uKG9wdC5wYXRoIHx8IHByb2Nlc3MuZW52LlBBVEggfHxcbiAgICAgICAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dDogdmVyeSB1bnVzdWFsICovICcnKS5zcGxpdChjb2xvbiksXG4gICAgICBdXG4gICAgKVxuICBjb25zdCBwYXRoRXh0RXhlID0gaXNXaW5kb3dzXG4gICAgPyBvcHQucGF0aEV4dCB8fCBwcm9jZXNzLmVudi5QQVRIRVhUIHx8ICcuRVhFOy5DTUQ7LkJBVDsuQ09NJ1xuICAgIDogJydcbiAgY29uc3QgcGF0aEV4dCA9IGlzV2luZG93cyA/IHBhdGhFeHRFeGUuc3BsaXQoY29sb24pIDogWycnXVxuXG4gIGlmIChpc1dpbmRvd3MpIHtcbiAgICBpZiAoY21kLmluZGV4T2YoJy4nKSAhPT0gLTEgJiYgcGF0aEV4dFswXSAhPT0gJycpXG4gICAgICBwYXRoRXh0LnVuc2hpZnQoJycpXG4gIH1cblxuICByZXR1cm4ge1xuICAgIHBhdGhFbnYsXG4gICAgcGF0aEV4dCxcbiAgICBwYXRoRXh0RXhlLFxuICB9XG59XG5cbmNvbnN0IHdoaWNoID0gKGNtZCwgb3B0LCBjYikgPT4ge1xuICBpZiAodHlwZW9mIG9wdCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgIGNiID0gb3B0XG4gICAgb3B0ID0ge31cbiAgfVxuICBpZiAoIW9wdClcbiAgICBvcHQgPSB7fVxuXG4gIGNvbnN0IHsgcGF0aEVudiwgcGF0aEV4dCwgcGF0aEV4dEV4ZSB9ID0gZ2V0UGF0aEluZm8oY21kLCBvcHQpXG4gIGNvbnN0IGZvdW5kID0gW11cblxuICBjb25zdCBzdGVwID0gaSA9PiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgaWYgKGkgPT09IHBhdGhFbnYubGVuZ3RoKVxuICAgICAgcmV0dXJuIG9wdC5hbGwgJiYgZm91bmQubGVuZ3RoID8gcmVzb2x2ZShmb3VuZClcbiAgICAgICAgOiByZWplY3QoZ2V0Tm90Rm91bmRFcnJvcihjbWQpKVxuXG4gICAgY29uc3QgcHBSYXcgPSBwYXRoRW52W2ldXG4gICAgY29uc3QgcGF0aFBhcnQgPSAvXlwiLipcIiQvLnRlc3QocHBSYXcpID8gcHBSYXcuc2xpY2UoMSwgLTEpIDogcHBSYXdcblxuICAgIGNvbnN0IHBDbWQgPSBwYXRoLmpvaW4ocGF0aFBhcnQsIGNtZClcbiAgICBjb25zdCBwID0gIXBhdGhQYXJ0ICYmIC9eXFwuW1xcXFxcXC9dLy50ZXN0KGNtZCkgPyBjbWQuc2xpY2UoMCwgMikgKyBwQ21kXG4gICAgICA6IHBDbWRcblxuICAgIHJlc29sdmUoc3ViU3RlcChwLCBpLCAwKSlcbiAgfSlcblxuICBjb25zdCBzdWJTdGVwID0gKHAsIGksIGlpKSA9PiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgaWYgKGlpID09PSBwYXRoRXh0Lmxlbmd0aClcbiAgICAgIHJldHVybiByZXNvbHZlKHN0ZXAoaSArIDEpKVxuICAgIGNvbnN0IGV4dCA9IHBhdGhFeHRbaWldXG4gICAgaXNleGUocCArIGV4dCwgeyBwYXRoRXh0OiBwYXRoRXh0RXhlIH0sIChlciwgaXMpID0+IHtcbiAgICAgIGlmICghZXIgJiYgaXMpIHtcbiAgICAgICAgaWYgKG9wdC5hbGwpXG4gICAgICAgICAgZm91bmQucHVzaChwICsgZXh0KVxuICAgICAgICBlbHNlXG4gICAgICAgICAgcmV0dXJuIHJlc29sdmUocCArIGV4dClcbiAgICAgIH1cbiAgICAgIHJldHVybiByZXNvbHZlKHN1YlN0ZXAocCwgaSwgaWkgKyAxKSlcbiAgICB9KVxuICB9KVxuXG4gIHJldHVybiBjYiA/IHN0ZXAoMCkudGhlbihyZXMgPT4gY2IobnVsbCwgcmVzKSwgY2IpIDogc3RlcCgwKVxufVxuXG5jb25zdCB3aGljaFN5bmMgPSAoY21kLCBvcHQpID0+IHtcbiAgb3B0ID0gb3B0IHx8IHt9XG5cbiAgY29uc3QgeyBwYXRoRW52LCBwYXRoRXh0LCBwYXRoRXh0RXhlIH0gPSBnZXRQYXRoSW5mbyhjbWQsIG9wdClcbiAgY29uc3QgZm91bmQgPSBbXVxuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcGF0aEVudi5sZW5ndGg7IGkgKyspIHtcbiAgICBjb25zdCBwcFJhdyA9IHBhdGhFbnZbaV1cbiAgICBjb25zdCBwYXRoUGFydCA9IC9eXCIuKlwiJC8udGVzdChwcFJhdykgPyBwcFJhdy5zbGljZSgxLCAtMSkgOiBwcFJhd1xuXG4gICAgY29uc3QgcENtZCA9IHBhdGguam9pbihwYXRoUGFydCwgY21kKVxuICAgIGNvbnN0IHAgPSAhcGF0aFBhcnQgJiYgL15cXC5bXFxcXFxcL10vLnRlc3QoY21kKSA/IGNtZC5zbGljZSgwLCAyKSArIHBDbWRcbiAgICAgIDogcENtZFxuXG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCBwYXRoRXh0Lmxlbmd0aDsgaiArKykge1xuICAgICAgY29uc3QgY3VyID0gcCArIHBhdGhFeHRbal1cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGlzID0gaXNleGUuc3luYyhjdXIsIHsgcGF0aEV4dDogcGF0aEV4dEV4ZSB9KVxuICAgICAgICBpZiAoaXMpIHtcbiAgICAgICAgICBpZiAob3B0LmFsbClcbiAgICAgICAgICAgIGZvdW5kLnB1c2goY3VyKVxuICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgIHJldHVybiBjdXJcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXgpIHt9XG4gICAgfVxuICB9XG5cbiAgaWYgKG9wdC5hbGwgJiYgZm91bmQubGVuZ3RoKVxuICAgIHJldHVybiBmb3VuZFxuXG4gIGlmIChvcHQubm90aHJvdylcbiAgICByZXR1cm4gbnVsbFxuXG4gIHRocm93IGdldE5vdEZvdW5kRXJyb3IoY21kKVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHdoaWNoXG53aGljaC5zeW5jID0gd2hpY2hTeW5jXG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG5jb25zdCBwYXRoS2V5ID0gKG9wdGlvbnMgPSB7fSkgPT4ge1xuXHRjb25zdCBlbnZpcm9ubWVudCA9IG9wdGlvbnMuZW52IHx8IHByb2Nlc3MuZW52O1xuXHRjb25zdCBwbGF0Zm9ybSA9IG9wdGlvbnMucGxhdGZvcm0gfHwgcHJvY2Vzcy5wbGF0Zm9ybTtcblxuXHRpZiAocGxhdGZvcm0gIT09ICd3aW4zMicpIHtcblx0XHRyZXR1cm4gJ1BBVEgnO1xuXHR9XG5cblx0cmV0dXJuIE9iamVjdC5rZXlzKGVudmlyb25tZW50KS5yZXZlcnNlKCkuZmluZChrZXkgPT4ga2V5LnRvVXBwZXJDYXNlKCkgPT09ICdQQVRIJykgfHwgJ1BhdGgnO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBwYXRoS2V5O1xuLy8gVE9ETzogUmVtb3ZlIHRoaXMgZm9yIHRoZSBuZXh0IG1ham9yIHJlbGVhc2Vcbm1vZHVsZS5leHBvcnRzLmRlZmF1bHQgPSBwYXRoS2V5O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgcGF0aCA9IHJlcXVpcmUoJ3BhdGgnKTtcbmNvbnN0IHdoaWNoID0gcmVxdWlyZSgnd2hpY2gnKTtcbmNvbnN0IGdldFBhdGhLZXkgPSByZXF1aXJlKCdwYXRoLWtleScpO1xuXG4vLyBSZXR1cm5zIHRoZSBjaGlsZCdzIFBBVEhFWFQsIHdoaWNoIGNtZC5leGUgd2lsbCB1c2UgdG8gZmluZCB0aGUgY29tbWFuZFxuZnVuY3Rpb24gZ2V0UGF0aEV4dChlbnYpIHtcbiAgICBjb25zdCBrZXkgPSBPYmplY3Qua2V5cyhlbnYpLmZpbmQoKG5hbWUpID0+IG5hbWUudG9VcHBlckNhc2UoKSA9PT0gJ1BBVEhFWFQnKTtcblxuICAgIHJldHVybiBrZXkgPyBlbnZba2V5XSA6IHVuZGVmaW5lZDtcbn1cblxuZnVuY3Rpb24gcmVzb2x2ZUNvbW1hbmRBdHRlbXB0KHBhcnNlZCwgd2l0aG91dFBhdGhFeHQpIHtcbiAgICBjb25zdCBlbnYgPSBwYXJzZWQub3B0aW9ucy5lbnYgfHwgcHJvY2Vzcy5lbnY7XG4gICAgY29uc3QgY3dkID0gcHJvY2Vzcy5jd2QoKTtcbiAgICBjb25zdCBoYXNDdXN0b21Dd2QgPSBwYXJzZWQub3B0aW9ucy5jd2QgIT0gbnVsbDtcbiAgICAvLyBXb3JrZXIgdGhyZWFkcyBkbyBub3QgaGF2ZSBwcm9jZXNzLmNoZGlyKClcbiAgICBjb25zdCBzaG91bGRTd2l0Y2hDd2QgPSBoYXNDdXN0b21Dd2QgJiYgcHJvY2Vzcy5jaGRpciAhPT0gdW5kZWZpbmVkICYmICFwcm9jZXNzLmNoZGlyLmRpc2FibGVkO1xuXG4gICAgLy8gSWYgYSBjdXN0b20gYGN3ZGAgd2FzIHNwZWNpZmllZCwgd2UgbmVlZCB0byBjaGFuZ2UgdGhlIHByb2Nlc3MgY3dkXG4gICAgLy8gYmVjYXVzZSBgd2hpY2hgIHdpbGwgZG8gc3RhdCBjYWxscyBidXQgZG9lcyBub3Qgc3VwcG9ydCBhIGN1c3RvbSBjd2RcbiAgICBpZiAoc2hvdWxkU3dpdGNoQ3dkKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBwcm9jZXNzLmNoZGlyKHBhcnNlZC5vcHRpb25zLmN3ZCk7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgLyogRW1wdHkgKi9cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGxldCByZXNvbHZlZDtcblxuICAgIHRyeSB7XG4gICAgICAgIHJlc29sdmVkID0gd2hpY2guc3luYyhwYXJzZWQuY29tbWFuZCwge1xuICAgICAgICAgICAgcGF0aDogZW52W2dldFBhdGhLZXkoeyBlbnYgfSldLFxuICAgICAgICAgICAgcGF0aEV4dDogd2l0aG91dFBhdGhFeHQgPyBwYXRoLmRlbGltaXRlciA6IGdldFBhdGhFeHQoZW52KSxcbiAgICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAvKiBFbXB0eSAqL1xuICAgIH0gZmluYWxseSB7XG4gICAgICAgIGlmIChzaG91bGRTd2l0Y2hDd2QpIHtcbiAgICAgICAgICAgIHByb2Nlc3MuY2hkaXIoY3dkKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIElmIHdlIHN1Y2Nlc3NmdWxseSByZXNvbHZlZCwgZW5zdXJlIHRoYXQgYW4gYWJzb2x1dGUgcGF0aCBpcyByZXR1cm5lZFxuICAgIC8vIE5vdGUgdGhhdCB3aGVuIGEgY3VzdG9tIGBjd2RgIHdhcyB1c2VkLCB3ZSBuZWVkIHRvIHJlc29sdmUgdG8gYW4gYWJzb2x1dGUgcGF0aCBiYXNlZCBvbiBpdFxuICAgIGlmIChyZXNvbHZlZCkge1xuICAgICAgICByZXNvbHZlZCA9IHBhdGgucmVzb2x2ZShoYXNDdXN0b21Dd2QgPyBwYXJzZWQub3B0aW9ucy5jd2QgOiAnJywgcmVzb2x2ZWQpO1xuICAgIH1cblxuICAgIHJldHVybiByZXNvbHZlZDtcbn1cblxuZnVuY3Rpb24gcmVzb2x2ZUNvbW1hbmQocGFyc2VkKSB7XG4gICAgcmV0dXJuIHJlc29sdmVDb21tYW5kQXR0ZW1wdChwYXJzZWQpIHx8IHJlc29sdmVDb21tYW5kQXR0ZW1wdChwYXJzZWQsIHRydWUpO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHJlc29sdmVDb21tYW5kO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLy8gU2VlIGh0dHA6Ly93d3cucm9idmFuZGVyd291ZGUuY29tL2VzY2FwZWNoYXJzLnBocFxuLy8gTm90ZSB0aGF0ICUgaXMgbm90IGluY2x1ZGVkIGJlY2F1c2UgZXNjYXBpbmcgaXQgd2l0aCBeIGRvZXNuJ3QgcHJldmVudCAlVkFSJSBleHBhbnNpb24gaWZcbi8vIGEgdmFyaWFibGUgbmFtZWQgYFZBUl5gIGV4aXN0cywgc2VlIGBlc2NhcGVQZXJjZW50KClgIGJlbG93XG5jb25zdCBtZXRhQ2hhcnNSZWdFeHAgPSAvKFsoKVxcXVshXlwiYDw+Jnw7LCAqP10pL2c7XG5cbi8vIGNtZC5leGUgdHJlYXRzIENSIGFuZCBMRiBhcyBjb21tYW5kIHNlcGFyYXRvcnMgYW5kIHRoZXJlJ3Mgbm8gd2F5IHRvIGVzY2FwZSB0aGVtXG4vLyBBbGxvd2luZyB0aGVtIHdvdWxkIGVuYWJsZSBjb21tYW5kIGluamVjdGlvbiwgc28gd2UgcmVqZWN0IHRoZW0gaW5zdGVhZFxuY29uc3QgbGluZUJyZWFrUmVnRXhwID0gL1tcXHJcXG5dLztcblxuZnVuY3Rpb24gYXNzZXJ0Tm9MaW5lQnJlYWtzKGFyZykge1xuICAgIGlmIChsaW5lQnJlYWtSZWdFeHAudGVzdChhcmcpKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBjb21tYW5kIGFuZCBpdHMgYXJndW1lbnRzIGNhbm5vdCBjb250YWluIGxpbmUgYnJlYWtzIHdoZW4gZXhlY3V0ZWQgdGhyb3VnaCBjbWQuZXhlJyk7XG4gICAgfVxufVxuXG4vLyAlVkFSJSBpcyBleHBhbmRlZCBldmVuIGluc2lkZSBkb3VibGUgcXVvdGVzIG9yIHdoZW4gZXNjYXBlZCB3aXRoIF4sIHNvIHdlIHJlcGxhY2UgJSB3aXRoICUlY2Q6fiwlXG4vLyBUaGUgbGF0dGVyIGlzIGFuIGVtcHR5IHN1YnN0cmluZyBvZiB0aGUgJWNkJSBkeW5hbWljIHZhcmlhYmxlLCB3aGljaCBpbnRlcnJ1cHRzIHRoZSBleHBhbnNpb25cbi8vIFRoaXMgbXVzdCBiZSBkb25lIGFmdGVyIGVzY2FwaW5nIG1ldGEgY2hhcnMsIGFzIHRoZSByZXBsYWNlbWVudCBtdXN0IG5vdCBiZSBlc2NhcGVkIGl0c2VsZlxuZnVuY3Rpb24gZXNjYXBlUGVyY2VudChhcmcpIHtcbiAgICByZXR1cm4gYXJnLnJlcGxhY2UoLyUvZywgJyUlY2Q6fiwlJyk7XG59XG5cbi8vIFF1b3RlcyBhbiBhcmd1bWVudCBzbyB0aGF0IGl0J3MgcGFyc2VkIGJhY2sgdmVyYmF0aW0gYnkgcHJvZ3JhbXMgZm9sbG93aW5nIHRoZSBNaWNyb3NvZnQgQyBydW50aW1lIHJ1bGVzLFxuLy8gd2hlcmUgYmFja3NsYXNoZXMgYXJlIG9ubHkgc3BlY2lhbCB3aGVuIHRoZXkgcHJlY2VkZSBhIGRvdWJsZSBxdW90ZVxuLy8gQWxnb3JpdGhtIGJlbG93IGlzIGJhc2VkIG9uIGh0dHBzOi8vcW50bS5vcmcvY21kLCBidXQgaW1wbGVtZW50ZWQgd2l0aCBhIGxvb3AgaW5zdGVhZCBvZiByZWd1bGFyIGV4cHJlc3Npb25zLFxuLy8gd2hpY2ggcnVucyBpbiBsaW5lYXIgdGltZSBhbmQgY29ycmVjdGx5IGhhbmRsZXMgYW55IG51bWJlciBvZiBiYWNrc2xhc2hlc1xuZnVuY3Rpb24gcXVvdGVBcmd1bWVudChhcmcsIGVzY2FwZWRRdW90ZSkge1xuICAgIGxldCBxdW90ZWQgPSAnXCInO1xuICAgIGxldCBiYWNrc2xhc2hlcyA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IGNoYXIgb2YgYXJnKSB7XG4gICAgICAgIGlmIChjaGFyID09PSAnXFxcXCcpIHtcbiAgICAgICAgICAgIGJhY2tzbGFzaGVzICs9IDE7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjaGFyID09PSAnXCInKSB7XG4gICAgICAgICAgICAvLyBTZXF1ZW5jZSBvZiBiYWNrc2xhc2hlcyBmb2xsb3dlZCBieSBhIGRvdWJsZSBxdW90ZTpcbiAgICAgICAgICAgIC8vIGRvdWJsZSB1cCBhbGwgdGhlIGJhY2tzbGFzaGVzIGFuZCBlc2NhcGUgdGhlIGRvdWJsZSBxdW90ZVxuICAgICAgICAgICAgcXVvdGVkICs9ICdcXFxcJy5yZXBlYXQoYmFja3NsYXNoZXMgKiAyKSArIGVzY2FwZWRRdW90ZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIEFsbCBvdGhlciBiYWNrc2xhc2hlcyBvY2N1ciBsaXRlcmFsbHlcbiAgICAgICAgICAgIHF1b3RlZCArPSAnXFxcXCcucmVwZWF0KGJhY2tzbGFzaGVzKSArIGNoYXI7XG4gICAgICAgIH1cblxuICAgICAgICBiYWNrc2xhc2hlcyA9IDA7XG4gICAgfVxuXG4gICAgLy8gU2VxdWVuY2Ugb2YgYmFja3NsYXNoZXMgZm9sbG93ZWQgYnkgdGhlIGVuZCBvZiB0aGUgc3RyaW5nICh3aGljaCB3aWxsIGJlY29tZSBhIGRvdWJsZSBxdW90ZSk6XG4gICAgLy8gZG91YmxlIHVwIGFsbCB0aGUgYmFja3NsYXNoZXNcbiAgICByZXR1cm4gYCR7cXVvdGVkfSR7J1xcXFwnLnJlcGVhdChiYWNrc2xhc2hlcyAqIDIpfVwiYDtcbn1cblxuZnVuY3Rpb24gZXNjYXBlQ29tbWFuZChhcmcpIHtcbiAgICBhc3NlcnROb0xpbmVCcmVha3MoYXJnKTtcblxuICAgIC8vIFF1b3RlIHRoZSBjb21tYW5kLCBzbyB0aGF0IGNtZC5leGUgdHJlYXRzIGl0IGFzIGEgc2luZ2xlIG5hbWVcbiAgICAvLyBPdGhlcndpc2UgY21kLmV4ZSB3b3VsZCBlbmQgdGhlIG5hbWUgYXQgdGhlIGZpcnN0IHNwYWNlLCB0YWIsIGAsYCwgYDtgIG9yIGA9YCwgZXZlbiBpZiBlc2NhcGVkIHdpdGggXixcbiAgICAvLyBhbmQgcnVuIHdoYXRldmVyIGl0IGZpbmRzIHdpdGggdGhhdCBuYW1lLCBlLmcuIGEgYmF0Y2ggZmlsZSwgd2l0aCB0aGUgcmVzdCBhcyBleHRyYSBhcmd1bWVudHNcbiAgICAvLyBDb21tYW5kIG5hbWVzIGNhbid0IGNvbnRhaW4gZG91YmxlIHF1b3Rlcywgc2VlIGBwYXJzZS5qc2AsIGFuZCBtZXRhIGNoYXJzIGFyZSBsaXRlcmFsIGluc2lkZSBxdW90ZXNcbiAgICByZXR1cm4gYFwiJHtlc2NhcGVQZXJjZW50KGFyZyl9XCJgO1xufVxuXG5mdW5jdGlvbiBlc2NhcGVBcmd1bWVudChhcmcpIHtcbiAgICAvLyBDb252ZXJ0IHRvIHN0cmluZ1xuICAgIGFyZyA9IGAke2FyZ31gO1xuXG4gICAgYXNzZXJ0Tm9MaW5lQnJlYWtzKGFyZyk7XG5cbiAgICAvLyBRdW90ZSB0aGUgd2hvbGUgdGhpbmcsIGVzY2FwaW5nIGRvdWJsZSBxdW90ZXMgd2l0aCBhIGJhY2tzbGFzaFxuICAgIGFyZyA9IHF1b3RlQXJndW1lbnQoYXJnLCAnXFxcXFwiJyk7XG5cbiAgICAvLyBFc2NhcGUgbWV0YSBjaGFycyBhbmQgbmV1dHJhbGl6ZSAlVkFSJSBleHBhbnNpb25cbiAgICBhcmcgPSBlc2NhcGVQZXJjZW50KGFyZy5yZXBsYWNlKG1ldGFDaGFyc1JlZ0V4cCwgJ14kMScpKTtcblxuICAgIHJldHVybiBhcmc7XG59XG5cbi8vIEJhdGNoIGZpbGVzICguYmF0IGFuZCAuY21kKSB1c3VhbGx5IHByb3h5IHRoZWlyIGFyZ3VtZW50cyB3aXRoICUqIG9yIHJlYWQgdGhlbSB3aXRoIFwiJX4xXCIsXG4vLyB3aGljaCBtYWtlcyBjbWQuZXhlIHBhcnNlIHRoZW0gYSBzZWNvbmQgdGltZSwgYWZ0ZXIgXiBlc2NhcGVzIGhhdmUgYWxyZWFkeSBiZWVuIGNvbnN1bWVkXG4vLyBJbnN0ZWFkIG9mIGVzY2FwaW5nIG1ldGEgY2hhcnMgd2l0aCBeLCB3ZSByZWx5IG9uIGRvdWJsZSBxdW90ZXMsIHdoaWNoIGtlZXAgbWV0YSBjaGFycyBsaXRlcmFsIGluIGJvdGggcGFyc2VzXG4vLyBUaGlzIGlzIHRoZSBzYW1lIGFwcHJvYWNoIHRha2VuIGJ5IFJ1c3QgYWZ0ZXIgQmF0QmFkQnV0IChDVkUtMjAyNC0yNDU3NilcblxuZnVuY3Rpb24gZXNjYXBlQmF0Y2hDb21tYW5kKGFyZykge1xuICAgIGFzc2VydE5vTGluZUJyZWFrcyhhcmcpO1xuXG4gICAgLy8gQ29tbWFuZCBuYW1lcyBjYW4ndCBjb250YWluIGRvdWJsZSBxdW90ZXMsIHNvIHdlIGp1c3QgbmVlZCB0byBxdW90ZSBpdFxuICAgIHJldHVybiBgXCIke2VzY2FwZVBlcmNlbnQoYXJnKX1cImA7XG59XG5cbmZ1bmN0aW9uIGVzY2FwZUJhdGNoQXJndW1lbnQoYXJnKSB7XG4gICAgLy8gQ29udmVydCB0byBzdHJpbmdcbiAgICBhcmcgPSBgJHthcmd9YDtcblxuICAgIGFzc2VydE5vTGluZUJyZWFrcyhhcmcpO1xuXG4gICAgLy8gUXVvdGUgdGhlIHdob2xlIHRoaW5nLCBlc2NhcGluZyBkb3VibGUgcXVvdGVzIGJ5IGRvdWJsaW5nIHRoZW0sIHdoaWNoIGtlZXBzIGNtZC5leGUncyBxdW90aW5nIGJhbGFuY2VkXG4gICAgcmV0dXJuIGVzY2FwZVBlcmNlbnQocXVvdGVBcmd1bWVudChhcmcsICdcIlwiJykpO1xufVxuXG5tb2R1bGUuZXhwb3J0cy5jb21tYW5kID0gZXNjYXBlQ29tbWFuZDtcbm1vZHVsZS5leHBvcnRzLmFyZ3VtZW50ID0gZXNjYXBlQXJndW1lbnQ7XG5tb2R1bGUuZXhwb3J0cy5iYXRjaENvbW1hbmQgPSBlc2NhcGVCYXRjaENvbW1hbmQ7XG5tb2R1bGUuZXhwb3J0cy5iYXRjaEFyZ3VtZW50ID0gZXNjYXBlQmF0Y2hBcmd1bWVudDtcbiIsICIndXNlIHN0cmljdCc7XG5tb2R1bGUuZXhwb3J0cyA9IC9eIyEoLiopLztcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCBzaGViYW5nUmVnZXggPSByZXF1aXJlKCdzaGViYW5nLXJlZ2V4Jyk7XG5cbm1vZHVsZS5leHBvcnRzID0gKHN0cmluZyA9ICcnKSA9PiB7XG5cdGNvbnN0IG1hdGNoID0gc3RyaW5nLm1hdGNoKHNoZWJhbmdSZWdleCk7XG5cblx0aWYgKCFtYXRjaCkge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG5cblx0Y29uc3QgW3BhdGgsIGFyZ3VtZW50XSA9IG1hdGNoWzBdLnJlcGxhY2UoLyMhID8vLCAnJykuc3BsaXQoJyAnKTtcblx0Y29uc3QgYmluYXJ5ID0gcGF0aC5zcGxpdCgnLycpLnBvcCgpO1xuXG5cdGlmIChiaW5hcnkgPT09ICdlbnYnKSB7XG5cdFx0cmV0dXJuIGFyZ3VtZW50O1xuXHR9XG5cblx0cmV0dXJuIGFyZ3VtZW50ID8gYCR7YmluYXJ5fSAke2FyZ3VtZW50fWAgOiBiaW5hcnk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgZnMgPSByZXF1aXJlKCdmcycpO1xuY29uc3Qgc2hlYmFuZ0NvbW1hbmQgPSByZXF1aXJlKCdzaGViYW5nLWNvbW1hbmQnKTtcblxuZnVuY3Rpb24gcmVhZFNoZWJhbmcoY29tbWFuZCkge1xuICAgIC8vIFJlYWQgdGhlIGZpcnN0IDE1MCBieXRlcyBmcm9tIHRoZSBmaWxlXG4gICAgY29uc3Qgc2l6ZSA9IDE1MDtcbiAgICBjb25zdCBidWZmZXIgPSBCdWZmZXIuYWxsb2Moc2l6ZSk7XG5cbiAgICBsZXQgZmQ7XG5cbiAgICB0cnkge1xuICAgICAgICBmZCA9IGZzLm9wZW5TeW5jKGNvbW1hbmQsICdyJyk7XG4gICAgICAgIGZzLnJlYWRTeW5jKGZkLCBidWZmZXIsIDAsIHNpemUsIDApO1xuICAgIH0gY2F0Y2ggKGUpIHsgLyogRW1wdHkgKi8gfSBmaW5hbGx5IHtcbiAgICAgICAgLy8gQWx3YXlzIGNsb3NlIHRoZSBmaWxlIGRlc2NyaXB0b3IsIGV2ZW4gaWYgcmVhZGluZyBmYWlsZWRcbiAgICAgICAgaWYgKGZkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgZnMuY2xvc2VTeW5jKGZkKTtcbiAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHsgLyogRW1wdHkgKi8gfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXR0ZW1wdCB0byBleHRyYWN0IHNoZWJhbmcgKG51bGwgaXMgcmV0dXJuZWQgaWYgbm90IGEgc2hlYmFuZylcbiAgICByZXR1cm4gc2hlYmFuZ0NvbW1hbmQoYnVmZmVyLnRvU3RyaW5nKCkpO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHJlYWRTaGViYW5nO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgcGF0aCA9IHJlcXVpcmUoJ3BhdGgnKTtcbmNvbnN0IHJlc29sdmVDb21tYW5kID0gcmVxdWlyZSgnLi91dGlsL3Jlc29sdmVDb21tYW5kJyk7XG5jb25zdCBlc2NhcGUgPSByZXF1aXJlKCcuL3V0aWwvZXNjYXBlJyk7XG5jb25zdCByZWFkU2hlYmFuZyA9IHJlcXVpcmUoJy4vdXRpbC9yZWFkU2hlYmFuZycpO1xuXG5jb25zdCBpc1dpbiA9IHByb2Nlc3MucGxhdGZvcm0gPT09ICd3aW4zMic7XG5jb25zdCBpc0V4ZWN1dGFibGVSZWdFeHAgPSAvXFwuKD86Y29tfGV4ZSkkL2k7XG5jb25zdCBpc0JhdGNoRmlsZVJlZ0V4cCA9IC9cXC4oPzpiYXR8Y21kKSQvaTtcbi8vIFdpbmRvd3Mgc3RyaXBzIHRyYWlsaW5nIGRvdHMgYW5kIHNwYWNlcyBmcm9tIGZpbGUgbmFtZXMsIHNvIGBjbWQuZXhlYCBydW5zIGBmb28uYmF0IGAgYXMgYGZvby5iYXRgXG4vLyBPdGhlciB0cmFpbGluZyB3aGl0ZXNwYWNlLCBzdWNoIGFzIHRhYnMsIGlzIHRyZWF0ZWQgdGhlIHNhbWUgd2F5IHRvIGJlIHNhZmVcbi8vIFNlZSBDVkUtMjAyNC0zNjEzOCBmb3IgdGhlIGVxdWl2YWxlbnQgTm9kZS5qcyB2dWxuZXJhYmlsaXR5XG5jb25zdCB0cmFpbGluZ0RvdHNBbmRTcGFjZXNSZWdFeHAgPSAvWy5cXHNdKyQvO1xuXG5mdW5jdGlvbiBkZXRlY3RTaGViYW5nKHBhcnNlZCkge1xuICAgIHBhcnNlZC5maWxlID0gcmVzb2x2ZUNvbW1hbmQocGFyc2VkKTtcblxuICAgIGNvbnN0IHNoZWJhbmcgPSBwYXJzZWQuZmlsZSAmJiByZWFkU2hlYmFuZyhwYXJzZWQuZmlsZSk7XG5cbiAgICBpZiAoc2hlYmFuZykge1xuICAgICAgICBwYXJzZWQuYXJncy51bnNoaWZ0KHBhcnNlZC5maWxlKTtcbiAgICAgICAgcGFyc2VkLmNvbW1hbmQgPSBzaGViYW5nO1xuXG4gICAgICAgIHJldHVybiByZXNvbHZlQ29tbWFuZChwYXJzZWQpO1xuICAgIH1cblxuICAgIHJldHVybiBwYXJzZWQuZmlsZTtcbn1cblxuZnVuY3Rpb24gaXNCYXRjaEZpbGUocGFyc2VkLCBjb21tYW5kRmlsZSkge1xuICAgIGlmIChjb21tYW5kRmlsZSkge1xuICAgICAgICByZXR1cm4gaXNCYXRjaEZpbGVSZWdFeHAudGVzdChjb21tYW5kRmlsZS5yZXBsYWNlKHRyYWlsaW5nRG90c0FuZFNwYWNlc1JlZ0V4cCwgJycpKTtcbiAgICB9XG5cbiAgICAvLyBUaGUgY29tbWFuZCBjb3VsZG4ndCBiZSByZXNvbHZlZCwgYnV0IGNtZC5leGUgbWlnaHQgc3RpbGwgZmluZCBhIGJhdGNoIGZpbGUgYWZ0ZXIgc3RyaXBwaW5nXG4gICAgLy8gdHJhaWxpbmcgZG90cyBhbmQgc3BhY2VzLCBlLmcuOiBgZm9vIGAgbWlnaHQgcnVuIGBmb28uYmF0YFxuICAgIGNvbnN0IGNvbW1hbmQgPSBwYXJzZWQuY29tbWFuZC5yZXBsYWNlKHRyYWlsaW5nRG90c0FuZFNwYWNlc1JlZ0V4cCwgJycpO1xuICAgIGNvbnN0IGZpbGUgPSBjb21tYW5kICE9PSBwYXJzZWQuY29tbWFuZCA/IHJlc29sdmVDb21tYW5kKE9iamVjdC5hc3NpZ24oe30sIHBhcnNlZCwgeyBjb21tYW5kIH0pKSA6IG51bGw7XG5cbiAgICByZXR1cm4gaXNCYXRjaEZpbGVSZWdFeHAudGVzdChmaWxlIHx8IGNvbW1hbmQpO1xufVxuXG5mdW5jdGlvbiBwYXJzZU5vblNoZWxsKHBhcnNlZCkge1xuICAgIGlmICghaXNXaW4pIHtcbiAgICAgICAgcmV0dXJuIHBhcnNlZDtcbiAgICB9XG5cbiAgICAvLyBXaW5kb3dzIGZpbGUgbmFtZXMgY2FuJ3QgY29udGFpbiBkb3VibGUgcXVvdGVzLCBhbmQgY21kLmV4ZSBpZ25vcmVzIHRoZW0gaW4gY29tbWFuZCBuYW1lcywgc28gcmVtb3ZlIHRoZW1cbiAgICAvLyBPdGhlcndpc2UgYSBxdW90ZWQgY29tbWFuZCwgZS5nLiBgXCJmb28uYmF0XCJgLCB3b3VsZG4ndCBiZSBmb3VuZCBhbmQgY291bGQgYmUgcnVuIGFzIGEgYmF0Y2ggZmlsZSB3aXRob3V0XG4gICAgLy8gYmVpbmcgZGV0ZWN0ZWQgYXMgb25lXG4gICAgcGFyc2VkLmNvbW1hbmQgPSBwYXJzZWQuY29tbWFuZC5yZXBsYWNlKC9cIi9nLCAnJyk7XG5cbiAgICAvLyBEZXRlY3QgJiBhZGQgc3VwcG9ydCBmb3Igc2hlYmFuZ3NcbiAgICBjb25zdCBjb21tYW5kRmlsZSA9IGRldGVjdFNoZWJhbmcocGFyc2VkKTtcblxuICAgIC8vIFdlIGRvbid0IG5lZWQgYSBzaGVsbCBpZiB0aGUgY29tbWFuZCBmaWxlbmFtZSBpcyBhbiBleGVjdXRhYmxlXG4gICAgY29uc3QgbmVlZHNTaGVsbCA9ICFpc0V4ZWN1dGFibGVSZWdFeHAudGVzdChjb21tYW5kRmlsZSk7XG5cbiAgICAvLyBJZiBhIHNoZWxsIGlzIHJlcXVpcmVkLCB1c2UgY21kLmV4ZSBhbmQgdGFrZSBjYXJlIG9mIGVzY2FwaW5nIGV2ZXJ5dGhpbmcgY29ycmVjdGx5XG4gICAgLy8gTm90ZSB0aGF0IGBmb3JjZVNoZWxsYCBpcyBhbiBoaWRkZW4gb3B0aW9uIHVzZWQgb25seSBpbiB0ZXN0c1xuICAgIGlmIChwYXJzZWQub3B0aW9ucy5mb3JjZVNoZWxsIHx8IG5lZWRzU2hlbGwpIHtcbiAgICAgICAgLy8gTm9ybWFsaXplIHBvc2l4IHBhdGhzIGludG8gT1MgY29tcGF0aWJsZSBwYXRocyAoZS5nLjogZm9vL2JhciAtPiBmb29cXGJhcilcbiAgICAgICAgLy8gVGhpcyBpcyBuZWNlc3Nhcnkgb3RoZXJ3aXNlIGl0IHdpbGwgYWx3YXlzIGZhaWwgd2l0aCBFTk9FTlQgaW4gdGhvc2UgY2FzZXNcbiAgICAgICAgcGFyc2VkLmNvbW1hbmQgPSBwYXRoLm5vcm1hbGl6ZShwYXJzZWQuY29tbWFuZCk7XG5cbiAgICAgICAgLy8gRXNjYXBlIGNvbW1hbmQgJiBhcmd1bWVudHNcbiAgICAgICAgLy8gQmF0Y2ggZmlsZXMgbmVlZCBhIGRpZmZlcmVudCBlc2NhcGluZyBzdHJhdGVneSwgc2VlIGBsaWIvdXRpbC9lc2NhcGUuanNgIGZvciBtb3JlIGluZm9ybWF0aW9uXG4gICAgICAgIGlmIChpc0JhdGNoRmlsZShwYXJzZWQsIGNvbW1hbmRGaWxlKSkge1xuICAgICAgICAgICAgLy8gUnVuIHRoZSBiYXRjaCBmaWxlIGJ5IGl0cyByZXNvbHZlZCBwYXRoLCBpZiBpdCB3YXMgZm91bmQsIG90aGVyd2lzZSBhcyB3cml0dGVuXG4gICAgICAgICAgICAvLyBXaGVuIGEgYmF0Y2ggZmlsZSBpcyBydW4gdGhyb3VnaCBhIHF1b3RlZCBuYW1lIGZvdW5kIGluIFBBVEgsIGUuZy4gYFwiZ3JhZGxlXCJgLCBjbWQuZXhlIHNldHMgYCV+ZHAwYCB0b1xuICAgICAgICAgICAgLy8gdGhlIGN1cnJlbnQgZGlyZWN0b3J5IGluc3RlYWQgb2YgdGhlIGJhdGNoIGZpbGUncyBkaXJlY3RvcnksIHdoaWNoIGJyZWFrcyBiYXRjaCBmaWxlcyB0aGF0IHVzZSBpdCB0b1xuICAgICAgICAgICAgLy8gZmluZCB0aGVpciBvd24gZmlsZXMsIHN1Y2ggYXMgR3JhZGxlJ3NcbiAgICAgICAgICAgIHBhcnNlZC5jb21tYW5kID0gZXNjYXBlLmJhdGNoQ29tbWFuZChjb21tYW5kRmlsZSA/IHBhdGgubm9ybWFsaXplKGNvbW1hbmRGaWxlKSA6IHBhcnNlZC5jb21tYW5kKTtcbiAgICAgICAgICAgIHBhcnNlZC5hcmdzID0gcGFyc2VkLmFyZ3MubWFwKChhcmcpID0+IGVzY2FwZS5iYXRjaEFyZ3VtZW50KGFyZykpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGFyc2VkLmNvbW1hbmQgPSBlc2NhcGUuY29tbWFuZChwYXJzZWQuY29tbWFuZCk7XG4gICAgICAgICAgICBwYXJzZWQuYXJncyA9IHBhcnNlZC5hcmdzLm1hcCgoYXJnKSA9PiBlc2NhcGUuYXJndW1lbnQoYXJnKSk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBzaGVsbENvbW1hbmQgPSBbcGFyc2VkLmNvbW1hbmRdLmNvbmNhdChwYXJzZWQuYXJncykuam9pbignICcpO1xuXG4gICAgICAgIC8vIEVuYWJsZSBjb21tYW5kIGV4dGVuc2lvbnMgd2l0aCAvZTpvbiwgbmVlZGVkIGJ5IHRoZSAlY2Q6fiwlIHRyaWNrLCBhcyB0aGV5IG1pZ2h0IGJlIGRpc2FibGVkIGluIHRoZSByZWdpc3RyeVxuICAgICAgICAvLyBEaXNhYmxlIGRlbGF5ZWQgZXhwYW5zaW9uIHdpdGggL3Y6b2ZmLCBvdGhlcndpc2UgIVZBUiEgd291bGQgYmUgZXhwYW5kZWQgaWYgZW5hYmxlZCBpbiB0aGUgcmVnaXN0cnlcbiAgICAgICAgcGFyc2VkLmFyZ3MgPSBbJy9kJywgJy9lOm9uJywgJy92Om9mZicsICcvcycsICcvYycsIGBcIiR7c2hlbGxDb21tYW5kfVwiYF07XG4gICAgICAgIHBhcnNlZC5jb21tYW5kID0gcHJvY2Vzcy5lbnYuY29tc3BlYyB8fCAnY21kLmV4ZSc7XG4gICAgICAgIHBhcnNlZC5vcHRpb25zLndpbmRvd3NWZXJiYXRpbUFyZ3VtZW50cyA9IHRydWU7IC8vIFRlbGwgbm9kZSdzIHNwYXduIHRoYXQgdGhlIGFyZ3VtZW50cyBhcmUgYWxyZWFkeSBlc2NhcGVkXG4gICAgfVxuXG4gICAgcmV0dXJuIHBhcnNlZDtcbn1cblxuZnVuY3Rpb24gcGFyc2UoY29tbWFuZCwgYXJncywgb3B0aW9ucykge1xuICAgIC8vIE5vcm1hbGl6ZSBhcmd1bWVudHMsIHNpbWlsYXIgdG8gbm9kZWpzXG4gICAgaWYgKGFyZ3MgJiYgIUFycmF5LmlzQXJyYXkoYXJncykpIHtcbiAgICAgICAgb3B0aW9ucyA9IGFyZ3M7XG4gICAgICAgIGFyZ3MgPSBudWxsO1xuICAgIH1cblxuICAgIGFyZ3MgPSBhcmdzID8gYXJncy5zbGljZSgwKSA6IFtdOyAvLyBDbG9uZSBhcnJheSB0byBhdm9pZCBjaGFuZ2luZyB0aGUgb3JpZ2luYWxcbiAgICBvcHRpb25zID0gT2JqZWN0LmFzc2lnbih7fSwgb3B0aW9ucyk7IC8vIENsb25lIG9iamVjdCB0byBhdm9pZCBjaGFuZ2luZyB0aGUgb3JpZ2luYWxcblxuICAgIC8vIEJ1aWxkIG91ciBwYXJzZWQgb2JqZWN0XG4gICAgY29uc3QgcGFyc2VkID0ge1xuICAgICAgICBjb21tYW5kLFxuICAgICAgICBhcmdzLFxuICAgICAgICBvcHRpb25zLFxuICAgICAgICBmaWxlOiB1bmRlZmluZWQsXG4gICAgICAgIG9yaWdpbmFsOiB7XG4gICAgICAgICAgICBjb21tYW5kLFxuICAgICAgICAgICAgYXJncyxcbiAgICAgICAgfSxcbiAgICB9O1xuXG4gICAgLy8gRGVsZWdhdGUgZnVydGhlciBwYXJzaW5nIHRvIHNoZWxsIG9yIG5vbi1zaGVsbFxuICAgIHJldHVybiBvcHRpb25zLnNoZWxsID8gcGFyc2VkIDogcGFyc2VOb25TaGVsbChwYXJzZWQpO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHBhcnNlO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgaXNXaW4gPSBwcm9jZXNzLnBsYXRmb3JtID09PSAnd2luMzInO1xuXG5mdW5jdGlvbiBub3RGb3VuZEVycm9yKG9yaWdpbmFsLCBzeXNjYWxsKSB7XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24obmV3IEVycm9yKGAke3N5c2NhbGx9ICR7b3JpZ2luYWwuY29tbWFuZH0gRU5PRU5UYCksIHtcbiAgICAgICAgY29kZTogJ0VOT0VOVCcsXG4gICAgICAgIGVycm5vOiAnRU5PRU5UJyxcbiAgICAgICAgc3lzY2FsbDogYCR7c3lzY2FsbH0gJHtvcmlnaW5hbC5jb21tYW5kfWAsXG4gICAgICAgIHBhdGg6IG9yaWdpbmFsLmNvbW1hbmQsXG4gICAgICAgIHNwYXduYXJnczogb3JpZ2luYWwuYXJncyxcbiAgICB9KTtcbn1cblxuZnVuY3Rpb24gaG9va0NoaWxkUHJvY2VzcyhjcCwgcGFyc2VkKSB7XG4gICAgaWYgKCFpc1dpbikge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgb3JpZ2luYWxFbWl0ID0gY3AuZW1pdDtcblxuICAgIGNwLmVtaXQgPSBmdW5jdGlvbiAobmFtZSwgYXJnMSkge1xuICAgICAgICAvLyBJZiBlbWl0dGluZyBcImV4aXRcIiBldmVudCBhbmQgZXhpdCBjb2RlIGlzIDEsIHdlIG5lZWQgdG8gY2hlY2sgaWZcbiAgICAgICAgLy8gdGhlIGNvbW1hbmQgZXhpc3RzIGFuZCBlbWl0IGFuIFwiZXJyb3JcIiBpbnN0ZWFkXG4gICAgICAgIC8vIFNlZSBodHRwczovL2dpdGh1Yi5jb20vSW5kaWdvVW5pdGVkL25vZGUtY3Jvc3Mtc3Bhd24vaXNzdWVzLzE2XG4gICAgICAgIGlmIChuYW1lID09PSAnZXhpdCcpIHtcbiAgICAgICAgICAgIGNvbnN0IGVyciA9IHZlcmlmeUVOT0VOVChhcmcxLCBwYXJzZWQpO1xuXG4gICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG9yaWdpbmFsRW1pdC5jYWxsKGNwLCAnZXJyb3InLCBlcnIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIG9yaWdpbmFsRW1pdC5hcHBseShjcCwgYXJndW1lbnRzKTsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBwcmVmZXItcmVzdC1wYXJhbXNcbiAgICB9O1xufVxuXG5mdW5jdGlvbiB2ZXJpZnlFTk9FTlQoc3RhdHVzLCBwYXJzZWQpIHtcbiAgICBpZiAoaXNXaW4gJiYgc3RhdHVzID09PSAxICYmICFwYXJzZWQuZmlsZSkge1xuICAgICAgICByZXR1cm4gbm90Rm91bmRFcnJvcihwYXJzZWQub3JpZ2luYWwsICdzcGF3bicpO1xuICAgIH1cblxuICAgIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiB2ZXJpZnlFTk9FTlRTeW5jKHN0YXR1cywgcGFyc2VkKSB7XG4gICAgaWYgKGlzV2luICYmIHN0YXR1cyA9PT0gMSAmJiAhcGFyc2VkLmZpbGUpIHtcbiAgICAgICAgcmV0dXJuIG5vdEZvdW5kRXJyb3IocGFyc2VkLm9yaWdpbmFsLCAnc3Bhd25TeW5jJyk7XG4gICAgfVxuXG4gICAgcmV0dXJuIG51bGw7XG59XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICAgIGhvb2tDaGlsZFByb2Nlc3MsXG4gICAgdmVyaWZ5RU5PRU5ULFxuICAgIHZlcmlmeUVOT0VOVFN5bmMsXG4gICAgbm90Rm91bmRFcnJvcixcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG5jb25zdCBjcCA9IHJlcXVpcmUoJ2NoaWxkX3Byb2Nlc3MnKTtcbmNvbnN0IHBhcnNlID0gcmVxdWlyZSgnLi9saWIvcGFyc2UnKTtcbmNvbnN0IGVub2VudCA9IHJlcXVpcmUoJy4vbGliL2Vub2VudCcpO1xuXG5mdW5jdGlvbiBzcGF3bihjb21tYW5kLCBhcmdzLCBvcHRpb25zKSB7XG4gICAgLy8gUGFyc2UgdGhlIGFyZ3VtZW50c1xuICAgIGNvbnN0IHBhcnNlZCA9IHBhcnNlKGNvbW1hbmQsIGFyZ3MsIG9wdGlvbnMpO1xuXG4gICAgLy8gU3Bhd24gdGhlIGNoaWxkIHByb2Nlc3NcbiAgICBjb25zdCBzcGF3bmVkID0gY3Auc3Bhd24ocGFyc2VkLmNvbW1hbmQsIHBhcnNlZC5hcmdzLCBwYXJzZWQub3B0aW9ucyk7XG5cbiAgICAvLyBIb29rIGludG8gY2hpbGQgcHJvY2VzcyBcImV4aXRcIiBldmVudCB0byBlbWl0IGFuIGVycm9yIGlmIHRoZSBjb21tYW5kXG4gICAgLy8gZG9lcyBub3QgZXhpc3RzLCBzZWU6IGh0dHBzOi8vZ2l0aHViLmNvbS9JbmRpZ29Vbml0ZWQvbm9kZS1jcm9zcy1zcGF3bi9pc3N1ZXMvMTZcbiAgICBlbm9lbnQuaG9va0NoaWxkUHJvY2VzcyhzcGF3bmVkLCBwYXJzZWQpO1xuXG4gICAgcmV0dXJuIHNwYXduZWQ7XG59XG5cbmZ1bmN0aW9uIHNwYXduU3luYyhjb21tYW5kLCBhcmdzLCBvcHRpb25zKSB7XG4gICAgLy8gUGFyc2UgdGhlIGFyZ3VtZW50c1xuICAgIGNvbnN0IHBhcnNlZCA9IHBhcnNlKGNvbW1hbmQsIGFyZ3MsIG9wdGlvbnMpO1xuXG4gICAgLy8gU3Bhd24gdGhlIGNoaWxkIHByb2Nlc3NcbiAgICBjb25zdCByZXN1bHQgPSBjcC5zcGF3blN5bmMocGFyc2VkLmNvbW1hbmQsIHBhcnNlZC5hcmdzLCBwYXJzZWQub3B0aW9ucyk7XG5cbiAgICAvLyBBbmFseXplIGlmIHRoZSBjb21tYW5kIGRvZXMgbm90IGV4aXN0LCBzZWU6IGh0dHBzOi8vZ2l0aHViLmNvbS9JbmRpZ29Vbml0ZWQvbm9kZS1jcm9zcy1zcGF3bi9pc3N1ZXMvMTZcbiAgICByZXN1bHQuZXJyb3IgPSByZXN1bHQuZXJyb3IgfHwgZW5vZW50LnZlcmlmeUVOT0VOVFN5bmMocmVzdWx0LnN0YXR1cywgcGFyc2VkKTtcblxuICAgIHJldHVybiByZXN1bHQ7XG59XG5cbm1vZHVsZS5leHBvcnRzID0gc3Bhd247XG5tb2R1bGUuZXhwb3J0cy5zcGF3biA9IHNwYXduO1xubW9kdWxlLmV4cG9ydHMuc3luYyA9IHNwYXduU3luYztcblxubW9kdWxlLmV4cG9ydHMuX3BhcnNlID0gcGFyc2U7XG5tb2R1bGUuZXhwb3J0cy5fZW5vZW50ID0gZW5vZW50O1xuIiwgIid1c2Ugc3RyaWN0JztcblxubW9kdWxlLmV4cG9ydHMgPSBpbnB1dCA9PiB7XG5cdGNvbnN0IExGID0gdHlwZW9mIGlucHV0ID09PSAnc3RyaW5nJyA/ICdcXG4nIDogJ1xcbicuY2hhckNvZGVBdCgpO1xuXHRjb25zdCBDUiA9IHR5cGVvZiBpbnB1dCA9PT0gJ3N0cmluZycgPyAnXFxyJyA6ICdcXHInLmNoYXJDb2RlQXQoKTtcblxuXHRpZiAoaW5wdXRbaW5wdXQubGVuZ3RoIC0gMV0gPT09IExGKSB7XG5cdFx0aW5wdXQgPSBpbnB1dC5zbGljZSgwLCBpbnB1dC5sZW5ndGggLSAxKTtcblx0fVxuXG5cdGlmIChpbnB1dFtpbnB1dC5sZW5ndGggLSAxXSA9PT0gQ1IpIHtcblx0XHRpbnB1dCA9IGlucHV0LnNsaWNlKDAsIGlucHV0Lmxlbmd0aCAtIDEpO1xuXHR9XG5cblx0cmV0dXJuIGlucHV0O1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCBwYXRoID0gcmVxdWlyZSgncGF0aCcpO1xuY29uc3QgcGF0aEtleSA9IHJlcXVpcmUoJ3BhdGgta2V5Jyk7XG5cbmNvbnN0IG5wbVJ1blBhdGggPSBvcHRpb25zID0+IHtcblx0b3B0aW9ucyA9IHtcblx0XHRjd2Q6IHByb2Nlc3MuY3dkKCksXG5cdFx0cGF0aDogcHJvY2Vzcy5lbnZbcGF0aEtleSgpXSxcblx0XHRleGVjUGF0aDogcHJvY2Vzcy5leGVjUGF0aCxcblx0XHQuLi5vcHRpb25zXG5cdH07XG5cblx0bGV0IHByZXZpb3VzO1xuXHRsZXQgY3dkUGF0aCA9IHBhdGgucmVzb2x2ZShvcHRpb25zLmN3ZCk7XG5cdGNvbnN0IHJlc3VsdCA9IFtdO1xuXG5cdHdoaWxlIChwcmV2aW91cyAhPT0gY3dkUGF0aCkge1xuXHRcdHJlc3VsdC5wdXNoKHBhdGguam9pbihjd2RQYXRoLCAnbm9kZV9tb2R1bGVzLy5iaW4nKSk7XG5cdFx0cHJldmlvdXMgPSBjd2RQYXRoO1xuXHRcdGN3ZFBhdGggPSBwYXRoLnJlc29sdmUoY3dkUGF0aCwgJy4uJyk7XG5cdH1cblxuXHQvLyBFbnN1cmUgdGhlIHJ1bm5pbmcgYG5vZGVgIGJpbmFyeSBpcyB1c2VkXG5cdGNvbnN0IGV4ZWNQYXRoRGlyID0gcGF0aC5yZXNvbHZlKG9wdGlvbnMuY3dkLCBvcHRpb25zLmV4ZWNQYXRoLCAnLi4nKTtcblx0cmVzdWx0LnB1c2goZXhlY1BhdGhEaXIpO1xuXG5cdHJldHVybiByZXN1bHQuY29uY2F0KG9wdGlvbnMucGF0aCkuam9pbihwYXRoLmRlbGltaXRlcik7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IG5wbVJ1blBhdGg7XG4vLyBUT0RPOiBSZW1vdmUgdGhpcyBmb3IgdGhlIG5leHQgbWFqb3IgcmVsZWFzZVxubW9kdWxlLmV4cG9ydHMuZGVmYXVsdCA9IG5wbVJ1blBhdGg7XG5cbm1vZHVsZS5leHBvcnRzLmVudiA9IG9wdGlvbnMgPT4ge1xuXHRvcHRpb25zID0ge1xuXHRcdGVudjogcHJvY2Vzcy5lbnYsXG5cdFx0Li4ub3B0aW9uc1xuXHR9O1xuXG5cdGNvbnN0IGVudiA9IHsuLi5vcHRpb25zLmVudn07XG5cdGNvbnN0IHBhdGggPSBwYXRoS2V5KHtlbnZ9KTtcblxuXHRvcHRpb25zLnBhdGggPSBlbnZbcGF0aF07XG5cdGVudltwYXRoXSA9IG1vZHVsZS5leHBvcnRzKG9wdGlvbnMpO1xuXG5cdHJldHVybiBlbnY7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgbWltaWNGbiA9ICh0bywgZnJvbSkgPT4ge1xuXHRmb3IgKGNvbnN0IHByb3Agb2YgUmVmbGVjdC5vd25LZXlzKGZyb20pKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KHRvLCBwcm9wLCBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKGZyb20sIHByb3ApKTtcblx0fVxuXG5cdHJldHVybiB0bztcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gbWltaWNGbjtcbi8vIFRPRE86IFJlbW92ZSB0aGlzIGZvciB0aGUgbmV4dCBtYWpvciByZWxlYXNlXG5tb2R1bGUuZXhwb3J0cy5kZWZhdWx0ID0gbWltaWNGbjtcbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCBtaW1pY0ZuID0gcmVxdWlyZSgnbWltaWMtZm4nKTtcblxuY29uc3QgY2FsbGVkRnVuY3Rpb25zID0gbmV3IFdlYWtNYXAoKTtcblxuY29uc3Qgb25ldGltZSA9IChmdW5jdGlvbl8sIG9wdGlvbnMgPSB7fSkgPT4ge1xuXHRpZiAodHlwZW9mIGZ1bmN0aW9uXyAhPT0gJ2Z1bmN0aW9uJykge1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIGEgZnVuY3Rpb24nKTtcblx0fVxuXG5cdGxldCByZXR1cm5WYWx1ZTtcblx0bGV0IGNhbGxDb3VudCA9IDA7XG5cdGNvbnN0IGZ1bmN0aW9uTmFtZSA9IGZ1bmN0aW9uXy5kaXNwbGF5TmFtZSB8fCBmdW5jdGlvbl8ubmFtZSB8fCAnPGFub255bW91cz4nO1xuXG5cdGNvbnN0IG9uZXRpbWUgPSBmdW5jdGlvbiAoLi4uYXJndW1lbnRzXykge1xuXHRcdGNhbGxlZEZ1bmN0aW9ucy5zZXQob25ldGltZSwgKytjYWxsQ291bnQpO1xuXG5cdFx0aWYgKGNhbGxDb3VudCA9PT0gMSkge1xuXHRcdFx0cmV0dXJuVmFsdWUgPSBmdW5jdGlvbl8uYXBwbHkodGhpcywgYXJndW1lbnRzXyk7XG5cdFx0XHRmdW5jdGlvbl8gPSBudWxsO1xuXHRcdH0gZWxzZSBpZiAob3B0aW9ucy50aHJvdyA9PT0gdHJ1ZSkge1xuXHRcdFx0dGhyb3cgbmV3IEVycm9yKGBGdW5jdGlvbiBcXGAke2Z1bmN0aW9uTmFtZX1cXGAgY2FuIG9ubHkgYmUgY2FsbGVkIG9uY2VgKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gcmV0dXJuVmFsdWU7XG5cdH07XG5cblx0bWltaWNGbihvbmV0aW1lLCBmdW5jdGlvbl8pO1xuXHRjYWxsZWRGdW5jdGlvbnMuc2V0KG9uZXRpbWUsIGNhbGxDb3VudCk7XG5cblx0cmV0dXJuIG9uZXRpbWU7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IG9uZXRpbWU7XG4vLyBUT0RPOiBSZW1vdmUgdGhpcyBmb3IgdGhlIG5leHQgbWFqb3IgcmVsZWFzZVxubW9kdWxlLmV4cG9ydHMuZGVmYXVsdCA9IG9uZXRpbWU7XG5cbm1vZHVsZS5leHBvcnRzLmNhbGxDb3VudCA9IGZ1bmN0aW9uXyA9PiB7XG5cdGlmICghY2FsbGVkRnVuY3Rpb25zLmhhcyhmdW5jdGlvbl8pKSB7XG5cdFx0dGhyb3cgbmV3IEVycm9yKGBUaGUgZ2l2ZW4gZnVuY3Rpb24gXFxgJHtmdW5jdGlvbl8ubmFtZX1cXGAgaXMgbm90IHdyYXBwZWQgYnkgdGhlIFxcYG9uZXRpbWVcXGAgcGFja2FnZWApO1xuXHR9XG5cblx0cmV0dXJuIGNhbGxlZEZ1bmN0aW9ucy5nZXQoZnVuY3Rpb25fKTtcbn07XG4iLCAiLyogZXNsaW50LWRpc2FibGUgbWF4LWxpbmVzICovXG4vLyBMaXN0IG9mIGtub3duIHByb2Nlc3Mgc2lnbmFscyB3aXRoIGluZm9ybWF0aW9uIGFib3V0IHRoZW1cbmV4cG9ydCBjb25zdCBTSUdOQUxTID0gW1xuICB7XG4gICAgbmFtZTogJ1NJR0hVUCcsXG4gICAgbnVtYmVyOiAxLFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdUZXJtaW5hbCBjbG9zZWQnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0lOVCcsXG4gICAgbnVtYmVyOiAyLFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdVc2VyIGludGVycnVwdGlvbiB3aXRoIENUUkwtQycsXG4gICAgc3RhbmRhcmQ6ICdhbnNpJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdRVUlUJyxcbiAgICBudW1iZXI6IDMsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246ICdVc2VyIGludGVycnVwdGlvbiB3aXRoIENUUkwtXFxcXCcsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHSUxMJyxcbiAgICBudW1iZXI6IDQsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246ICdJbnZhbGlkIG1hY2hpbmUgaW5zdHJ1Y3Rpb24nLFxuICAgIHN0YW5kYXJkOiAnYW5zaScsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVFJBUCcsXG4gICAgbnVtYmVyOiA1LFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnRGVidWdnZXIgYnJlYWtwb2ludCcsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHQUJSVCcsXG4gICAgbnVtYmVyOiA2LFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQWJvcnRlZCcsXG4gICAgc3RhbmRhcmQ6ICdhbnNpJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdJT1QnLFxuICAgIG51bWJlcjogNixcbiAgICBhY3Rpb246ICdjb3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Fib3J0ZWQnLFxuICAgIHN0YW5kYXJkOiAnYnNkJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdCVVMnLFxuICAgIG51bWJlcjogNyxcbiAgICBhY3Rpb246ICdjb3JlJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdCdXMgZXJyb3IgZHVlIHRvIG1pc2FsaWduZWQsIG5vbi1leGlzdGluZyBhZGRyZXNzIG9yIHBhZ2luZyBlcnJvcicsXG4gICAgc3RhbmRhcmQ6ICdic2QnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0VNVCcsXG4gICAgbnVtYmVyOiA3LFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdDb21tYW5kIHNob3VsZCBiZSBlbXVsYXRlZCBidXQgaXMgbm90IGltcGxlbWVudGVkJyxcbiAgICBzdGFuZGFyZDogJ290aGVyJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdGUEUnLFxuICAgIG51bWJlcjogOCxcbiAgICBhY3Rpb246ICdjb3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Zsb2F0aW5nIHBvaW50IGFyaXRobWV0aWMgZXJyb3InLFxuICAgIHN0YW5kYXJkOiAnYW5zaScsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHS0lMTCcsXG4gICAgbnVtYmVyOiA5LFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdGb3JjZWQgdGVybWluYXRpb24nLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICAgIGZvcmNlZDogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdVU1IxJyxcbiAgICBudW1iZXI6IDEwLFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdBcHBsaWNhdGlvbi1zcGVjaWZpYyBzaWduYWwnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1NFR1YnLFxuICAgIG51bWJlcjogMTEsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246ICdTZWdtZW50YXRpb24gZmF1bHQnLFxuICAgIHN0YW5kYXJkOiAnYW5zaScsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVVNSMicsXG4gICAgbnVtYmVyOiAxMixcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQXBwbGljYXRpb24tc3BlY2lmaWMgc2lnbmFsJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdQSVBFJyxcbiAgICBudW1iZXI6IDEzLFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdCcm9rZW4gcGlwZSBvciBzb2NrZXQnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0FMUk0nLFxuICAgIG51bWJlcjogMTQsXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1RpbWVvdXQgb3IgdGltZXInLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1RFUk0nLFxuICAgIG51bWJlcjogMTUsXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1Rlcm1pbmF0aW9uJyxcbiAgICBzdGFuZGFyZDogJ2Fuc2knLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1NUS0ZMVCcsXG4gICAgbnVtYmVyOiAxNixcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnU3RhY2sgaXMgZW1wdHkgb3Igb3ZlcmZsb3dlZCcsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHQ0hMRCcsXG4gICAgbnVtYmVyOiAxNyxcbiAgICBhY3Rpb246ICdpZ25vcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQ2hpbGQgcHJvY2VzcyB0ZXJtaW5hdGVkLCBwYXVzZWQgb3IgdW5wYXVzZWQnLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0NMRCcsXG4gICAgbnVtYmVyOiAxNyxcbiAgICBhY3Rpb246ICdpZ25vcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQ2hpbGQgcHJvY2VzcyB0ZXJtaW5hdGVkLCBwYXVzZWQgb3IgdW5wYXVzZWQnLFxuICAgIHN0YW5kYXJkOiAnb3RoZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR0NPTlQnLFxuICAgIG51bWJlcjogMTgsXG4gICAgYWN0aW9uOiAndW5wYXVzZScsXG4gICAgZGVzY3JpcHRpb246ICdVbnBhdXNlZCcsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gICAgZm9yY2VkOiB0cnVlLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1NUT1AnLFxuICAgIG51bWJlcjogMTksXG4gICAgYWN0aW9uOiAncGF1c2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnUGF1c2VkJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgICBmb3JjZWQ6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVFNUUCcsXG4gICAgbnVtYmVyOiAyMCxcbiAgICBhY3Rpb246ICdwYXVzZScsXG4gICAgZGVzY3JpcHRpb246ICdQYXVzZWQgdXNpbmcgQ1RSTC1aIG9yIFwic3VzcGVuZFwiJyxcbiAgICBzdGFuZGFyZDogJ3Bvc2l4JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdUVElOJyxcbiAgICBudW1iZXI6IDIxLFxuICAgIGFjdGlvbjogJ3BhdXNlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0JhY2tncm91bmQgcHJvY2VzcyBjYW5ub3QgcmVhZCB0ZXJtaW5hbCBpbnB1dCcsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHQlJFQUsnLFxuICAgIG51bWJlcjogMjEsXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1VzZXIgaW50ZXJydXB0aW9uIHdpdGggQ1RSTC1CUkVBSycsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVFRPVScsXG4gICAgbnVtYmVyOiAyMixcbiAgICBhY3Rpb246ICdwYXVzZScsXG4gICAgZGVzY3JpcHRpb246ICdCYWNrZ3JvdW5kIHByb2Nlc3MgY2Fubm90IHdyaXRlIHRvIHRlcm1pbmFsIG91dHB1dCcsXG4gICAgc3RhbmRhcmQ6ICdwb3NpeCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVVJHJyxcbiAgICBudW1iZXI6IDIzLFxuICAgIGFjdGlvbjogJ2lnbm9yZScsXG4gICAgZGVzY3JpcHRpb246ICdTb2NrZXQgcmVjZWl2ZWQgb3V0LW9mLWJhbmQgZGF0YScsXG4gICAgc3RhbmRhcmQ6ICdic2QnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1hDUFUnLFxuICAgIG51bWJlcjogMjQsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246ICdQcm9jZXNzIHRpbWVkIG91dCcsXG4gICAgc3RhbmRhcmQ6ICdic2QnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NJR1hGU1onLFxuICAgIG51bWJlcjogMjUsXG4gICAgYWN0aW9uOiAnY29yZScsXG4gICAgZGVzY3JpcHRpb246ICdGaWxlIHRvbyBiaWcnLFxuICAgIHN0YW5kYXJkOiAnYnNkJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdWVEFMUk0nLFxuICAgIG51bWJlcjogMjYsXG4gICAgYWN0aW9uOiAndGVybWluYXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1RpbWVvdXQgb3IgdGltZXInLFxuICAgIHN0YW5kYXJkOiAnYnNkJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdQUk9GJyxcbiAgICBudW1iZXI6IDI3LFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdUaW1lb3V0IG9yIHRpbWVyJyxcbiAgICBzdGFuZGFyZDogJ2JzZCcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHV0lOQ0gnLFxuICAgIG51bWJlcjogMjgsXG4gICAgYWN0aW9uOiAnaWdub3JlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1Rlcm1pbmFsIHdpbmRvdyBzaXplIGNoYW5nZWQnLFxuICAgIHN0YW5kYXJkOiAnYnNkJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTSUdJTycsXG4gICAgbnVtYmVyOiAyOSxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnSS9PIGlzIGF2YWlsYWJsZScsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHUE9MTCcsXG4gICAgbnVtYmVyOiAyOSxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnV2F0Y2hlZCBldmVudCcsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHSU5GTycsXG4gICAgbnVtYmVyOiAyOSxcbiAgICBhY3Rpb246ICdpZ25vcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnUmVxdWVzdCBmb3IgcHJvY2VzcyBpbmZvcm1hdGlvbicsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHUFdSJyxcbiAgICBudW1iZXI6IDMwLFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdEZXZpY2UgcnVubmluZyBvdXQgb2YgcG93ZXInLFxuICAgIHN0YW5kYXJkOiAnc3lzdGVtdicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHU1lTJyxcbiAgICBudW1iZXI6IDMxLFxuICAgIGFjdGlvbjogJ2NvcmUnLFxuICAgIGRlc2NyaXB0aW9uOiAnSW52YWxpZCBzeXN0ZW0gY2FsbCcsXG4gICAgc3RhbmRhcmQ6ICdvdGhlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnU0lHVU5VU0VEJyxcbiAgICBudW1iZXI6IDMxLFxuICAgIGFjdGlvbjogJ3Rlcm1pbmF0ZScsXG4gICAgZGVzY3JpcHRpb246ICdJbnZhbGlkIHN5c3RlbSBjYWxsJyxcbiAgICBzdGFuZGFyZDogJ290aGVyJyxcbiAgfSxcbl1cbi8qIGVzbGludC1lbmFibGUgbWF4LWxpbmVzICovXG4iLCAiLy8gTGlzdCBvZiByZWFsdGltZSBzaWduYWxzIHdpdGggaW5mb3JtYXRpb24gYWJvdXQgdGhlbVxuZXhwb3J0IGNvbnN0IGdldFJlYWx0aW1lU2lnbmFscyA9IGZ1bmN0aW9uKCkge1xuICBjb25zdCBsZW5ndGggPSBTSUdSVE1BWCAtIFNJR1JUTUlOICsgMVxuICByZXR1cm4gQXJyYXkuZnJvbSh7IGxlbmd0aCB9LCBnZXRSZWFsdGltZVNpZ25hbClcbn1cblxuY29uc3QgZ2V0UmVhbHRpbWVTaWduYWwgPSBmdW5jdGlvbih2YWx1ZSwgaW5kZXgpIHtcbiAgcmV0dXJuIHtcbiAgICBuYW1lOiBgU0lHUlQke2luZGV4ICsgMX1gLFxuICAgIG51bWJlcjogU0lHUlRNSU4gKyBpbmRleCxcbiAgICBhY3Rpb246ICd0ZXJtaW5hdGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQXBwbGljYXRpb24tc3BlY2lmaWMgc2lnbmFsIChyZWFsdGltZSknLFxuICAgIHN0YW5kYXJkOiAncG9zaXgnLFxuICB9XG59XG5cbmNvbnN0IFNJR1JUTUlOID0gMzRcbmV4cG9ydCBjb25zdCBTSUdSVE1BWCA9IDY0XG4iLCAiaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnb3MnXG5cbmltcG9ydCB7IFNJR05BTFMgfSBmcm9tICcuL2NvcmUuanMnXG5pbXBvcnQgeyBnZXRSZWFsdGltZVNpZ25hbHMgfSBmcm9tICcuL3JlYWx0aW1lLmpzJ1xuXG4vLyBSZXRyaWV2ZSBsaXN0IG9mIGtub3cgc2lnbmFscyAoaW5jbHVkaW5nIHJlYWx0aW1lKSB3aXRoIGluZm9ybWF0aW9uIGFib3V0XG4vLyB0aGVtXG5leHBvcnQgY29uc3QgZ2V0U2lnbmFscyA9IGZ1bmN0aW9uKCkge1xuICBjb25zdCByZWFsdGltZVNpZ25hbHMgPSBnZXRSZWFsdGltZVNpZ25hbHMoKVxuICBjb25zdCBzaWduYWxzID0gWy4uLlNJR05BTFMsIC4uLnJlYWx0aW1lU2lnbmFsc10ubWFwKG5vcm1hbGl6ZVNpZ25hbClcbiAgcmV0dXJuIHNpZ25hbHNcbn1cblxuLy8gTm9ybWFsaXplIHNpZ25hbDpcbi8vICAtIGBudW1iZXJgOiBzaWduYWwgbnVtYmVycyBhcmUgT1Mtc3BlY2lmaWMuIFRoaXMgaXMgdGFrZW4gaW50byBhY2NvdW50IGJ5XG4vLyAgICBgb3MuY29uc3RhbnRzLnNpZ25hbHNgLiBIb3dldmVyIHdlIHByb3ZpZGUgYSBkZWZhdWx0IGBudW1iZXJgIHNpbmNlIHNvbWVcbi8vICAgICBzaWduYWxzIGFyZSBub3QgZGVmaW5lZCBmb3Igc29tZSBPUy5cbi8vICAtIGBmb3JjZWRgOiBzZXQgZGVmYXVsdCB0byBgZmFsc2VgXG4vLyAgLSBgc3VwcG9ydGVkYDogc2V0IHZhbHVlXG5jb25zdCBub3JtYWxpemVTaWduYWwgPSBmdW5jdGlvbih7XG4gIG5hbWUsXG4gIG51bWJlcjogZGVmYXVsdE51bWJlcixcbiAgZGVzY3JpcHRpb24sXG4gIGFjdGlvbixcbiAgZm9yY2VkID0gZmFsc2UsXG4gIHN0YW5kYXJkLFxufSkge1xuICBjb25zdCB7XG4gICAgc2lnbmFsczogeyBbbmFtZV06IGNvbnN0YW50U2lnbmFsIH0sXG4gIH0gPSBjb25zdGFudHNcbiAgY29uc3Qgc3VwcG9ydGVkID0gY29uc3RhbnRTaWduYWwgIT09IHVuZGVmaW5lZFxuICBjb25zdCBudW1iZXIgPSBzdXBwb3J0ZWQgPyBjb25zdGFudFNpZ25hbCA6IGRlZmF1bHROdW1iZXJcbiAgcmV0dXJuIHsgbmFtZSwgbnVtYmVyLCBkZXNjcmlwdGlvbiwgc3VwcG9ydGVkLCBhY3Rpb24sIGZvcmNlZCwgc3RhbmRhcmQgfVxufVxuIiwgImltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJ29zJ1xuXG5pbXBvcnQgeyBnZXRTaWduYWxzIH0gZnJvbSAnLi9zaWduYWxzLmpzJ1xuaW1wb3J0IHsgU0lHUlRNQVggfSBmcm9tICcuL3JlYWx0aW1lLmpzJ1xuXG4vLyBSZXRyaWV2ZSBgc2lnbmFsc0J5TmFtZWAsIGFuIG9iamVjdCBtYXBwaW5nIHNpZ25hbCBuYW1lIHRvIHNpZ25hbCBwcm9wZXJ0aWVzLlxuLy8gV2UgbWFrZSBzdXJlIHRoZSBvYmplY3QgaXMgc29ydGVkIGJ5IGBudW1iZXJgLlxuY29uc3QgZ2V0U2lnbmFsc0J5TmFtZSA9IGZ1bmN0aW9uKCkge1xuICBjb25zdCBzaWduYWxzID0gZ2V0U2lnbmFscygpXG4gIHJldHVybiBzaWduYWxzLnJlZHVjZShnZXRTaWduYWxCeU5hbWUsIHt9KVxufVxuXG5jb25zdCBnZXRTaWduYWxCeU5hbWUgPSBmdW5jdGlvbihcbiAgc2lnbmFsQnlOYW1lTWVtbyxcbiAgeyBuYW1lLCBudW1iZXIsIGRlc2NyaXB0aW9uLCBzdXBwb3J0ZWQsIGFjdGlvbiwgZm9yY2VkLCBzdGFuZGFyZCB9LFxuKSB7XG4gIHJldHVybiB7XG4gICAgLi4uc2lnbmFsQnlOYW1lTWVtbyxcbiAgICBbbmFtZV06IHsgbmFtZSwgbnVtYmVyLCBkZXNjcmlwdGlvbiwgc3VwcG9ydGVkLCBhY3Rpb24sIGZvcmNlZCwgc3RhbmRhcmQgfSxcbiAgfVxufVxuXG5leHBvcnQgY29uc3Qgc2lnbmFsc0J5TmFtZSA9IGdldFNpZ25hbHNCeU5hbWUoKVxuXG4vLyBSZXRyaWV2ZSBgc2lnbmFsc0J5TnVtYmVyYCwgYW4gb2JqZWN0IG1hcHBpbmcgc2lnbmFsIG51bWJlciB0byBzaWduYWxcbi8vIHByb3BlcnRpZXMuXG4vLyBXZSBtYWtlIHN1cmUgdGhlIG9iamVjdCBpcyBzb3J0ZWQgYnkgYG51bWJlcmAuXG5jb25zdCBnZXRTaWduYWxzQnlOdW1iZXIgPSBmdW5jdGlvbigpIHtcbiAgY29uc3Qgc2lnbmFscyA9IGdldFNpZ25hbHMoKVxuICBjb25zdCBsZW5ndGggPSBTSUdSVE1BWCArIDFcbiAgY29uc3Qgc2lnbmFsc0EgPSBBcnJheS5mcm9tKHsgbGVuZ3RoIH0sICh2YWx1ZSwgbnVtYmVyKSA9PlxuICAgIGdldFNpZ25hbEJ5TnVtYmVyKG51bWJlciwgc2lnbmFscyksXG4gIClcbiAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIC4uLnNpZ25hbHNBKVxufVxuXG5jb25zdCBnZXRTaWduYWxCeU51bWJlciA9IGZ1bmN0aW9uKG51bWJlciwgc2lnbmFscykge1xuICBjb25zdCBzaWduYWwgPSBmaW5kU2lnbmFsQnlOdW1iZXIobnVtYmVyLCBzaWduYWxzKVxuXG4gIGlmIChzaWduYWwgPT09IHVuZGVmaW5lZCkge1xuICAgIHJldHVybiB7fVxuICB9XG5cbiAgY29uc3QgeyBuYW1lLCBkZXNjcmlwdGlvbiwgc3VwcG9ydGVkLCBhY3Rpb24sIGZvcmNlZCwgc3RhbmRhcmQgfSA9IHNpZ25hbFxuICByZXR1cm4ge1xuICAgIFtudW1iZXJdOiB7XG4gICAgICBuYW1lLFxuICAgICAgbnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb24sXG4gICAgICBzdXBwb3J0ZWQsXG4gICAgICBhY3Rpb24sXG4gICAgICBmb3JjZWQsXG4gICAgICBzdGFuZGFyZCxcbiAgICB9LFxuICB9XG59XG5cbi8vIFNldmVyYWwgc2lnbmFscyBtaWdodCBlbmQgdXAgc2hhcmluZyB0aGUgc2FtZSBudW1iZXIgYmVjYXVzZSBvZiBPUy1zcGVjaWZpY1xuLy8gbnVtYmVycywgaW4gd2hpY2ggY2FzZSB0aG9zZSBwcmV2YWlsLlxuY29uc3QgZmluZFNpZ25hbEJ5TnVtYmVyID0gZnVuY3Rpb24obnVtYmVyLCBzaWduYWxzKSB7XG4gIGNvbnN0IHNpZ25hbCA9IHNpZ25hbHMuZmluZCgoeyBuYW1lIH0pID0+IGNvbnN0YW50cy5zaWduYWxzW25hbWVdID09PSBudW1iZXIpXG5cbiAgaWYgKHNpZ25hbCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgcmV0dXJuIHNpZ25hbFxuICB9XG5cbiAgcmV0dXJuIHNpZ25hbHMuZmluZChzaWduYWxBID0+IHNpZ25hbEEubnVtYmVyID09PSBudW1iZXIpXG59XG5cbmV4cG9ydCBjb25zdCBzaWduYWxzQnlOdW1iZXIgPSBnZXRTaWduYWxzQnlOdW1iZXIoKVxuIiwgIid1c2Ugc3RyaWN0JztcbmNvbnN0IHtzaWduYWxzQnlOYW1lfSA9IHJlcXVpcmUoJ2h1bWFuLXNpZ25hbHMnKTtcblxuY29uc3QgZ2V0RXJyb3JQcmVmaXggPSAoe3RpbWVkT3V0LCB0aW1lb3V0LCBlcnJvckNvZGUsIHNpZ25hbCwgc2lnbmFsRGVzY3JpcHRpb24sIGV4aXRDb2RlLCBpc0NhbmNlbGVkfSkgPT4ge1xuXHRpZiAodGltZWRPdXQpIHtcblx0XHRyZXR1cm4gYHRpbWVkIG91dCBhZnRlciAke3RpbWVvdXR9IG1pbGxpc2Vjb25kc2A7XG5cdH1cblxuXHRpZiAoaXNDYW5jZWxlZCkge1xuXHRcdHJldHVybiAnd2FzIGNhbmNlbGVkJztcblx0fVxuXG5cdGlmIChlcnJvckNvZGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBgZmFpbGVkIHdpdGggJHtlcnJvckNvZGV9YDtcblx0fVxuXG5cdGlmIChzaWduYWwgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBgd2FzIGtpbGxlZCB3aXRoICR7c2lnbmFsfSAoJHtzaWduYWxEZXNjcmlwdGlvbn0pYDtcblx0fVxuXG5cdGlmIChleGl0Q29kZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGBmYWlsZWQgd2l0aCBleGl0IGNvZGUgJHtleGl0Q29kZX1gO1xuXHR9XG5cblx0cmV0dXJuICdmYWlsZWQnO1xufTtcblxuY29uc3QgbWFrZUVycm9yID0gKHtcblx0c3Rkb3V0LFxuXHRzdGRlcnIsXG5cdGFsbCxcblx0ZXJyb3IsXG5cdHNpZ25hbCxcblx0ZXhpdENvZGUsXG5cdGNvbW1hbmQsXG5cdGVzY2FwZWRDb21tYW5kLFxuXHR0aW1lZE91dCxcblx0aXNDYW5jZWxlZCxcblx0a2lsbGVkLFxuXHRwYXJzZWQ6IHtvcHRpb25zOiB7dGltZW91dH19XG59KSA9PiB7XG5cdC8vIGBzaWduYWxgIGFuZCBgZXhpdENvZGVgIGVtaXR0ZWQgb24gYHNwYXduZWQub24oJ2V4aXQnKWAgZXZlbnQgY2FuIGJlIGBudWxsYC5cblx0Ly8gV2Ugbm9ybWFsaXplIHRoZW0gdG8gYHVuZGVmaW5lZGBcblx0ZXhpdENvZGUgPSBleGl0Q29kZSA9PT0gbnVsbCA/IHVuZGVmaW5lZCA6IGV4aXRDb2RlO1xuXHRzaWduYWwgPSBzaWduYWwgPT09IG51bGwgPyB1bmRlZmluZWQgOiBzaWduYWw7XG5cdGNvbnN0IHNpZ25hbERlc2NyaXB0aW9uID0gc2lnbmFsID09PSB1bmRlZmluZWQgPyB1bmRlZmluZWQgOiBzaWduYWxzQnlOYW1lW3NpZ25hbF0uZGVzY3JpcHRpb247XG5cblx0Y29uc3QgZXJyb3JDb2RlID0gZXJyb3IgJiYgZXJyb3IuY29kZTtcblxuXHRjb25zdCBwcmVmaXggPSBnZXRFcnJvclByZWZpeCh7dGltZWRPdXQsIHRpbWVvdXQsIGVycm9yQ29kZSwgc2lnbmFsLCBzaWduYWxEZXNjcmlwdGlvbiwgZXhpdENvZGUsIGlzQ2FuY2VsZWR9KTtcblx0Y29uc3QgZXhlY2FNZXNzYWdlID0gYENvbW1hbmQgJHtwcmVmaXh9OiAke2NvbW1hbmR9YDtcblx0Y29uc3QgaXNFcnJvciA9IE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChlcnJvcikgPT09ICdbb2JqZWN0IEVycm9yXSc7XG5cdGNvbnN0IHNob3J0TWVzc2FnZSA9IGlzRXJyb3IgPyBgJHtleGVjYU1lc3NhZ2V9XFxuJHtlcnJvci5tZXNzYWdlfWAgOiBleGVjYU1lc3NhZ2U7XG5cdGNvbnN0IG1lc3NhZ2UgPSBbc2hvcnRNZXNzYWdlLCBzdGRlcnIsIHN0ZG91dF0uZmlsdGVyKEJvb2xlYW4pLmpvaW4oJ1xcbicpO1xuXG5cdGlmIChpc0Vycm9yKSB7XG5cdFx0ZXJyb3Iub3JpZ2luYWxNZXNzYWdlID0gZXJyb3IubWVzc2FnZTtcblx0XHRlcnJvci5tZXNzYWdlID0gbWVzc2FnZTtcblx0fSBlbHNlIHtcblx0XHRlcnJvciA9IG5ldyBFcnJvcihtZXNzYWdlKTtcblx0fVxuXG5cdGVycm9yLnNob3J0TWVzc2FnZSA9IHNob3J0TWVzc2FnZTtcblx0ZXJyb3IuY29tbWFuZCA9IGNvbW1hbmQ7XG5cdGVycm9yLmVzY2FwZWRDb21tYW5kID0gZXNjYXBlZENvbW1hbmQ7XG5cdGVycm9yLmV4aXRDb2RlID0gZXhpdENvZGU7XG5cdGVycm9yLnNpZ25hbCA9IHNpZ25hbDtcblx0ZXJyb3Iuc2lnbmFsRGVzY3JpcHRpb24gPSBzaWduYWxEZXNjcmlwdGlvbjtcblx0ZXJyb3Iuc3Rkb3V0ID0gc3Rkb3V0O1xuXHRlcnJvci5zdGRlcnIgPSBzdGRlcnI7XG5cblx0aWYgKGFsbCAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0ZXJyb3IuYWxsID0gYWxsO1xuXHR9XG5cblx0aWYgKCdidWZmZXJlZERhdGEnIGluIGVycm9yKSB7XG5cdFx0ZGVsZXRlIGVycm9yLmJ1ZmZlcmVkRGF0YTtcblx0fVxuXG5cdGVycm9yLmZhaWxlZCA9IHRydWU7XG5cdGVycm9yLnRpbWVkT3V0ID0gQm9vbGVhbih0aW1lZE91dCk7XG5cdGVycm9yLmlzQ2FuY2VsZWQgPSBpc0NhbmNlbGVkO1xuXHRlcnJvci5raWxsZWQgPSBraWxsZWQgJiYgIXRpbWVkT3V0O1xuXG5cdHJldHVybiBlcnJvcjtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gbWFrZUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcbmNvbnN0IGFsaWFzZXMgPSBbJ3N0ZGluJywgJ3N0ZG91dCcsICdzdGRlcnInXTtcblxuY29uc3QgaGFzQWxpYXMgPSBvcHRpb25zID0+IGFsaWFzZXMuc29tZShhbGlhcyA9PiBvcHRpb25zW2FsaWFzXSAhPT0gdW5kZWZpbmVkKTtcblxuY29uc3Qgbm9ybWFsaXplU3RkaW8gPSBvcHRpb25zID0+IHtcblx0aWYgKCFvcHRpb25zKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3Qge3N0ZGlvfSA9IG9wdGlvbnM7XG5cblx0aWYgKHN0ZGlvID09PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gYWxpYXNlcy5tYXAoYWxpYXMgPT4gb3B0aW9uc1thbGlhc10pO1xuXHR9XG5cblx0aWYgKGhhc0FsaWFzKG9wdGlvbnMpKSB7XG5cdFx0dGhyb3cgbmV3IEVycm9yKGBJdCdzIG5vdCBwb3NzaWJsZSB0byBwcm92aWRlIFxcYHN0ZGlvXFxgIGluIGNvbWJpbmF0aW9uIHdpdGggb25lIG9mICR7YWxpYXNlcy5tYXAoYWxpYXMgPT4gYFxcYCR7YWxpYXN9XFxgYCkuam9pbignLCAnKX1gKTtcblx0fVxuXG5cdGlmICh0eXBlb2Ygc3RkaW8gPT09ICdzdHJpbmcnKSB7XG5cdFx0cmV0dXJuIHN0ZGlvO1xuXHR9XG5cblx0aWYgKCFBcnJheS5pc0FycmF5KHN0ZGlvKSkge1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGVkIFxcYHN0ZGlvXFxgIHRvIGJlIG9mIHR5cGUgXFxgc3RyaW5nXFxgIG9yIFxcYEFycmF5XFxgLCBnb3QgXFxgJHt0eXBlb2Ygc3RkaW99XFxgYCk7XG5cdH1cblxuXHRjb25zdCBsZW5ndGggPSBNYXRoLm1heChzdGRpby5sZW5ndGgsIGFsaWFzZXMubGVuZ3RoKTtcblx0cmV0dXJuIEFycmF5LmZyb20oe2xlbmd0aH0sICh2YWx1ZSwgaW5kZXgpID0+IHN0ZGlvW2luZGV4XSk7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IG5vcm1hbGl6ZVN0ZGlvO1xuXG4vLyBgaXBjYCBpcyBwdXNoZWQgdW5sZXNzIGl0IGlzIGFscmVhZHkgcHJlc2VudFxubW9kdWxlLmV4cG9ydHMubm9kZSA9IG9wdGlvbnMgPT4ge1xuXHRjb25zdCBzdGRpbyA9IG5vcm1hbGl6ZVN0ZGlvKG9wdGlvbnMpO1xuXG5cdGlmIChzdGRpbyA9PT0gJ2lwYycpIHtcblx0XHRyZXR1cm4gJ2lwYyc7XG5cdH1cblxuXHRpZiAoc3RkaW8gPT09IHVuZGVmaW5lZCB8fCB0eXBlb2Ygc3RkaW8gPT09ICdzdHJpbmcnKSB7XG5cdFx0cmV0dXJuIFtzdGRpbywgc3RkaW8sIHN0ZGlvLCAnaXBjJ107XG5cdH1cblxuXHRpZiAoc3RkaW8uaW5jbHVkZXMoJ2lwYycpKSB7XG5cdFx0cmV0dXJuIHN0ZGlvO1xuXHR9XG5cblx0cmV0dXJuIFsuLi5zdGRpbywgJ2lwYyddO1xufTtcbiIsICIvLyBUaGlzIGlzIG5vdCB0aGUgc2V0IG9mIGFsbCBwb3NzaWJsZSBzaWduYWxzLlxuLy9cbi8vIEl0IElTLCBob3dldmVyLCB0aGUgc2V0IG9mIGFsbCBzaWduYWxzIHRoYXQgdHJpZ2dlclxuLy8gYW4gZXhpdCBvbiBlaXRoZXIgTGludXggb3IgQlNEIHN5c3RlbXMuICBMaW51eCBpcyBhXG4vLyBzdXBlcnNldCBvZiB0aGUgc2lnbmFsIG5hbWVzIHN1cHBvcnRlZCBvbiBCU0QsIGFuZFxuLy8gdGhlIHVua25vd24gc2lnbmFscyBqdXN0IGZhaWwgdG8gcmVnaXN0ZXIsIHNvIHdlIGNhblxuLy8gY2F0Y2ggdGhhdCBlYXNpbHkgZW5vdWdoLlxuLy9cbi8vIERvbid0IGJvdGhlciB3aXRoIFNJR0tJTEwuICBJdCdzIHVuY2F0Y2hhYmxlLCB3aGljaFxuLy8gbWVhbnMgdGhhdCB3ZSBjYW4ndCBmaXJlIGFueSBjYWxsYmFja3MgYW55d2F5LlxuLy9cbi8vIElmIGEgdXNlciBkb2VzIGhhcHBlbiB0byByZWdpc3RlciBhIGhhbmRsZXIgb24gYSBub24tXG4vLyBmYXRhbCBzaWduYWwgbGlrZSBTSUdXSU5DSCBvciBzb21ldGhpbmcsIGFuZCB0aGVuXG4vLyBleGl0LCBpdCdsbCBlbmQgdXAgZmlyaW5nIGBwcm9jZXNzLmVtaXQoJ2V4aXQnKWAsIHNvXG4vLyB0aGUgaGFuZGxlciB3aWxsIGJlIGZpcmVkIGFueXdheS5cbi8vXG4vLyBTSUdCVVMsIFNJR0ZQRSwgU0lHU0VHViBhbmQgU0lHSUxMLCB3aGVuIG5vdCByYWlzZWRcbi8vIGFydGlmaWNpYWxseSwgaW5oZXJlbnRseSBsZWF2ZSB0aGUgcHJvY2VzcyBpbiBhXG4vLyBzdGF0ZSBmcm9tIHdoaWNoIGl0IGlzIG5vdCBzYWZlIHRvIHRyeSBhbmQgZW50ZXIgSlNcbi8vIGxpc3RlbmVycy5cbm1vZHVsZS5leHBvcnRzID0gW1xuICAnU0lHQUJSVCcsXG4gICdTSUdBTFJNJyxcbiAgJ1NJR0hVUCcsXG4gICdTSUdJTlQnLFxuICAnU0lHVEVSTSdcbl1cblxuaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09ICd3aW4zMicpIHtcbiAgbW9kdWxlLmV4cG9ydHMucHVzaChcbiAgICAnU0lHVlRBTFJNJyxcbiAgICAnU0lHWENQVScsXG4gICAgJ1NJR1hGU1onLFxuICAgICdTSUdVU1IyJyxcbiAgICAnU0lHVFJBUCcsXG4gICAgJ1NJR1NZUycsXG4gICAgJ1NJR1FVSVQnLFxuICAgICdTSUdJT1QnXG4gICAgLy8gc2hvdWxkIGRldGVjdCBwcm9maWxlciBhbmQgZW5hYmxlL2Rpc2FibGUgYWNjb3JkaW5nbHkuXG4gICAgLy8gc2VlICMyMVxuICAgIC8vICdTSUdQUk9GJ1xuICApXG59XG5cbmlmIChwcm9jZXNzLnBsYXRmb3JtID09PSAnbGludXgnKSB7XG4gIG1vZHVsZS5leHBvcnRzLnB1c2goXG4gICAgJ1NJR0lPJyxcbiAgICAnU0lHUE9MTCcsXG4gICAgJ1NJR1BXUicsXG4gICAgJ1NJR1NUS0ZMVCcsXG4gICAgJ1NJR1VOVVNFRCdcbiAgKVxufVxuIiwgIi8vIE5vdGU6IHNpbmNlIG55YyB1c2VzIHRoaXMgbW9kdWxlIHRvIG91dHB1dCBjb3ZlcmFnZSwgYW55IGxpbmVzXG4vLyB0aGF0IGFyZSBpbiB0aGUgZGlyZWN0IHN5bmMgZmxvdyBvZiBueWMncyBvdXRwdXRDb3ZlcmFnZSBhcmVcbi8vIGlnbm9yZWQsIHNpbmNlIHdlIGNhbiBuZXZlciBnZXQgY292ZXJhZ2UgZm9yIHRoZW0uXG4vLyBncmFiIGEgcmVmZXJlbmNlIHRvIG5vZGUncyByZWFsIHByb2Nlc3Mgb2JqZWN0IHJpZ2h0IGF3YXlcbnZhciBwcm9jZXNzID0gZ2xvYmFsLnByb2Nlc3NcblxuY29uc3QgcHJvY2Vzc09rID0gZnVuY3Rpb24gKHByb2Nlc3MpIHtcbiAgcmV0dXJuIHByb2Nlc3MgJiZcbiAgICB0eXBlb2YgcHJvY2VzcyA9PT0gJ29iamVjdCcgJiZcbiAgICB0eXBlb2YgcHJvY2Vzcy5yZW1vdmVMaXN0ZW5lciA9PT0gJ2Z1bmN0aW9uJyAmJlxuICAgIHR5cGVvZiBwcm9jZXNzLmVtaXQgPT09ICdmdW5jdGlvbicgJiZcbiAgICB0eXBlb2YgcHJvY2Vzcy5yZWFsbHlFeGl0ID09PSAnZnVuY3Rpb24nICYmXG4gICAgdHlwZW9mIHByb2Nlc3MubGlzdGVuZXJzID09PSAnZnVuY3Rpb24nICYmXG4gICAgdHlwZW9mIHByb2Nlc3Mua2lsbCA9PT0gJ2Z1bmN0aW9uJyAmJlxuICAgIHR5cGVvZiBwcm9jZXNzLnBpZCA9PT0gJ251bWJlcicgJiZcbiAgICB0eXBlb2YgcHJvY2Vzcy5vbiA9PT0gJ2Z1bmN0aW9uJ1xufVxuXG4vLyBzb21lIGtpbmQgb2Ygbm9uLW5vZGUgZW52aXJvbm1lbnQsIGp1c3Qgbm8tb3Bcbi8qIGlzdGFuYnVsIGlnbm9yZSBpZiAqL1xuaWYgKCFwcm9jZXNzT2socHJvY2VzcykpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uICgpIHt9XG4gIH1cbn0gZWxzZSB7XG4gIHZhciBhc3NlcnQgPSByZXF1aXJlKCdhc3NlcnQnKVxuICB2YXIgc2lnbmFscyA9IHJlcXVpcmUoJy4vc2lnbmFscy5qcycpXG4gIHZhciBpc1dpbiA9IC9ed2luL2kudGVzdChwcm9jZXNzLnBsYXRmb3JtKVxuXG4gIHZhciBFRSA9IHJlcXVpcmUoJ2V2ZW50cycpXG4gIC8qIGlzdGFuYnVsIGlnbm9yZSBpZiAqL1xuICBpZiAodHlwZW9mIEVFICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgRUUgPSBFRS5FdmVudEVtaXR0ZXJcbiAgfVxuXG4gIHZhciBlbWl0dGVyXG4gIGlmIChwcm9jZXNzLl9fc2lnbmFsX2V4aXRfZW1pdHRlcl9fKSB7XG4gICAgZW1pdHRlciA9IHByb2Nlc3MuX19zaWduYWxfZXhpdF9lbWl0dGVyX19cbiAgfSBlbHNlIHtcbiAgICBlbWl0dGVyID0gcHJvY2Vzcy5fX3NpZ25hbF9leGl0X2VtaXR0ZXJfXyA9IG5ldyBFRSgpXG4gICAgZW1pdHRlci5jb3VudCA9IDBcbiAgICBlbWl0dGVyLmVtaXR0ZWQgPSB7fVxuICB9XG5cbiAgLy8gQmVjYXVzZSB0aGlzIGVtaXR0ZXIgaXMgYSBnbG9iYWwsIHdlIGhhdmUgdG8gY2hlY2sgdG8gc2VlIGlmIGFcbiAgLy8gcHJldmlvdXMgdmVyc2lvbiBvZiB0aGlzIGxpYnJhcnkgZmFpbGVkIHRvIGVuYWJsZSBpbmZpbml0ZSBsaXN0ZW5lcnMuXG4gIC8vIEkga25vdyB3aGF0IHlvdSdyZSBhYm91dCB0byBzYXkuICBCdXQgbGl0ZXJhbGx5IGV2ZXJ5dGhpbmcgYWJvdXRcbiAgLy8gc2lnbmFsLWV4aXQgaXMgYSBjb21wcm9taXNlIHdpdGggZXZpbC4gIEdldCB1c2VkIHRvIGl0LlxuICBpZiAoIWVtaXR0ZXIuaW5maW5pdGUpIHtcbiAgICBlbWl0dGVyLnNldE1heExpc3RlbmVycyhJbmZpbml0eSlcbiAgICBlbWl0dGVyLmluZmluaXRlID0gdHJ1ZVxuICB9XG5cbiAgbW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoY2IsIG9wdHMpIHtcbiAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgaWYgKi9cbiAgICBpZiAoIXByb2Nlc3NPayhnbG9iYWwucHJvY2VzcykpIHtcbiAgICAgIHJldHVybiBmdW5jdGlvbiAoKSB7fVxuICAgIH1cbiAgICBhc3NlcnQuZXF1YWwodHlwZW9mIGNiLCAnZnVuY3Rpb24nLCAnYSBjYWxsYmFjayBtdXN0IGJlIHByb3ZpZGVkIGZvciBleGl0IGhhbmRsZXInKVxuXG4gICAgaWYgKGxvYWRlZCA9PT0gZmFsc2UpIHtcbiAgICAgIGxvYWQoKVxuICAgIH1cblxuICAgIHZhciBldiA9ICdleGl0J1xuICAgIGlmIChvcHRzICYmIG9wdHMuYWx3YXlzTGFzdCkge1xuICAgICAgZXYgPSAnYWZ0ZXJleGl0J1xuICAgIH1cblxuICAgIHZhciByZW1vdmUgPSBmdW5jdGlvbiAoKSB7XG4gICAgICBlbWl0dGVyLnJlbW92ZUxpc3RlbmVyKGV2LCBjYilcbiAgICAgIGlmIChlbWl0dGVyLmxpc3RlbmVycygnZXhpdCcpLmxlbmd0aCA9PT0gMCAmJlxuICAgICAgICAgIGVtaXR0ZXIubGlzdGVuZXJzKCdhZnRlcmV4aXQnKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgdW5sb2FkKClcbiAgICAgIH1cbiAgICB9XG4gICAgZW1pdHRlci5vbihldiwgY2IpXG5cbiAgICByZXR1cm4gcmVtb3ZlXG4gIH1cblxuICB2YXIgdW5sb2FkID0gZnVuY3Rpb24gdW5sb2FkICgpIHtcbiAgICBpZiAoIWxvYWRlZCB8fCAhcHJvY2Vzc09rKGdsb2JhbC5wcm9jZXNzKSkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGxvYWRlZCA9IGZhbHNlXG5cbiAgICBzaWduYWxzLmZvckVhY2goZnVuY3Rpb24gKHNpZykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgcHJvY2Vzcy5yZW1vdmVMaXN0ZW5lcihzaWcsIHNpZ0xpc3RlbmVyc1tzaWddKVxuICAgICAgfSBjYXRjaCAoZXIpIHt9XG4gICAgfSlcbiAgICBwcm9jZXNzLmVtaXQgPSBvcmlnaW5hbFByb2Nlc3NFbWl0XG4gICAgcHJvY2Vzcy5yZWFsbHlFeGl0ID0gb3JpZ2luYWxQcm9jZXNzUmVhbGx5RXhpdFxuICAgIGVtaXR0ZXIuY291bnQgLT0gMVxuICB9XG4gIG1vZHVsZS5leHBvcnRzLnVubG9hZCA9IHVubG9hZFxuXG4gIHZhciBlbWl0ID0gZnVuY3Rpb24gZW1pdCAoZXZlbnQsIGNvZGUsIHNpZ25hbCkge1xuICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBpZiAqL1xuICAgIGlmIChlbWl0dGVyLmVtaXR0ZWRbZXZlbnRdKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgZW1pdHRlci5lbWl0dGVkW2V2ZW50XSA9IHRydWVcbiAgICBlbWl0dGVyLmVtaXQoZXZlbnQsIGNvZGUsIHNpZ25hbClcbiAgfVxuXG4gIC8vIHsgPHNpZ25hbD46IDxsaXN0ZW5lciBmbj4sIC4uLiB9XG4gIHZhciBzaWdMaXN0ZW5lcnMgPSB7fVxuICBzaWduYWxzLmZvckVhY2goZnVuY3Rpb24gKHNpZykge1xuICAgIHNpZ0xpc3RlbmVyc1tzaWddID0gZnVuY3Rpb24gbGlzdGVuZXIgKCkge1xuICAgICAgLyogaXN0YW5idWwgaWdub3JlIGlmICovXG4gICAgICBpZiAoIXByb2Nlc3NPayhnbG9iYWwucHJvY2VzcykpIHtcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICAvLyBJZiB0aGVyZSBhcmUgbm8gb3RoZXIgbGlzdGVuZXJzLCBhbiBleGl0IGlzIGNvbWluZyFcbiAgICAgIC8vIFNpbXBsZXN0IHdheTogcmVtb3ZlIHVzIGFuZCB0aGVuIHJlLXNlbmQgdGhlIHNpZ25hbC5cbiAgICAgIC8vIFdlIGtub3cgdGhhdCB0aGlzIHdpbGwga2lsbCB0aGUgcHJvY2Vzcywgc28gd2UgY2FuXG4gICAgICAvLyBzYWZlbHkgZW1pdCBub3cuXG4gICAgICB2YXIgbGlzdGVuZXJzID0gcHJvY2Vzcy5saXN0ZW5lcnMoc2lnKVxuICAgICAgaWYgKGxpc3RlbmVycy5sZW5ndGggPT09IGVtaXR0ZXIuY291bnQpIHtcbiAgICAgICAgdW5sb2FkKClcbiAgICAgICAgZW1pdCgnZXhpdCcsIG51bGwsIHNpZylcbiAgICAgICAgLyogaXN0YW5idWwgaWdub3JlIG5leHQgKi9cbiAgICAgICAgZW1pdCgnYWZ0ZXJleGl0JywgbnVsbCwgc2lnKVxuICAgICAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL1xuICAgICAgICBpZiAoaXNXaW4gJiYgc2lnID09PSAnU0lHSFVQJykge1xuICAgICAgICAgIC8vIFwiU0lHSFVQXCIgdGhyb3dzIGFuIGBFTk9TWVNgIGVycm9yIG9uIFdpbmRvd3MsXG4gICAgICAgICAgLy8gc28gdXNlIGEgc3VwcG9ydGVkIHNpZ25hbCBpbnN0ZWFkXG4gICAgICAgICAgc2lnID0gJ1NJR0lOVCdcbiAgICAgICAgfVxuICAgICAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL1xuICAgICAgICBwcm9jZXNzLmtpbGwocHJvY2Vzcy5waWQsIHNpZylcbiAgICAgIH1cbiAgICB9XG4gIH0pXG5cbiAgbW9kdWxlLmV4cG9ydHMuc2lnbmFscyA9IGZ1bmN0aW9uICgpIHtcbiAgICByZXR1cm4gc2lnbmFsc1xuICB9XG5cbiAgdmFyIGxvYWRlZCA9IGZhbHNlXG5cbiAgdmFyIGxvYWQgPSBmdW5jdGlvbiBsb2FkICgpIHtcbiAgICBpZiAobG9hZGVkIHx8ICFwcm9jZXNzT2soZ2xvYmFsLnByb2Nlc3MpKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgbG9hZGVkID0gdHJ1ZVxuXG4gICAgLy8gVGhpcyBpcyB0aGUgbnVtYmVyIG9mIG9uU2lnbmFsRXhpdCdzIHRoYXQgYXJlIGluIHBsYXkuXG4gICAgLy8gSXQncyBpbXBvcnRhbnQgc28gdGhhdCB3ZSBjYW4gY291bnQgdGhlIGNvcnJlY3QgbnVtYmVyIG9mXG4gICAgLy8gbGlzdGVuZXJzIG9uIHNpZ25hbHMsIGFuZCBkb24ndCB3YWl0IGZvciB0aGUgb3RoZXIgb25lIHRvXG4gICAgLy8gaGFuZGxlIGl0IGluc3RlYWQgb2YgdXMuXG4gICAgZW1pdHRlci5jb3VudCArPSAxXG5cbiAgICBzaWduYWxzID0gc2lnbmFscy5maWx0ZXIoZnVuY3Rpb24gKHNpZykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgcHJvY2Vzcy5vbihzaWcsIHNpZ0xpc3RlbmVyc1tzaWddKVxuICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgfSBjYXRjaCAoZXIpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICB9XG4gICAgfSlcblxuICAgIHByb2Nlc3MuZW1pdCA9IHByb2Nlc3NFbWl0XG4gICAgcHJvY2Vzcy5yZWFsbHlFeGl0ID0gcHJvY2Vzc1JlYWxseUV4aXRcbiAgfVxuICBtb2R1bGUuZXhwb3J0cy5sb2FkID0gbG9hZFxuXG4gIHZhciBvcmlnaW5hbFByb2Nlc3NSZWFsbHlFeGl0ID0gcHJvY2Vzcy5yZWFsbHlFeGl0XG4gIHZhciBwcm9jZXNzUmVhbGx5RXhpdCA9IGZ1bmN0aW9uIHByb2Nlc3NSZWFsbHlFeGl0IChjb2RlKSB7XG4gICAgLyogaXN0YW5idWwgaWdub3JlIGlmICovXG4gICAgaWYgKCFwcm9jZXNzT2soZ2xvYmFsLnByb2Nlc3MpKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgcHJvY2Vzcy5leGl0Q29kZSA9IGNvZGUgfHwgLyogaXN0YW5idWwgaWdub3JlIG5leHQgKi8gMFxuICAgIGVtaXQoJ2V4aXQnLCBwcm9jZXNzLmV4aXRDb2RlLCBudWxsKVxuICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICovXG4gICAgZW1pdCgnYWZ0ZXJleGl0JywgcHJvY2Vzcy5leGl0Q29kZSwgbnVsbClcbiAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAqL1xuICAgIG9yaWdpbmFsUHJvY2Vzc1JlYWxseUV4aXQuY2FsbChwcm9jZXNzLCBwcm9jZXNzLmV4aXRDb2RlKVxuICB9XG5cbiAgdmFyIG9yaWdpbmFsUHJvY2Vzc0VtaXQgPSBwcm9jZXNzLmVtaXRcbiAgdmFyIHByb2Nlc3NFbWl0ID0gZnVuY3Rpb24gcHJvY2Vzc0VtaXQgKGV2LCBhcmcpIHtcbiAgICBpZiAoZXYgPT09ICdleGl0JyAmJiBwcm9jZXNzT2soZ2xvYmFsLnByb2Nlc3MpKSB7XG4gICAgICAvKiBpc3RhbmJ1bCBpZ25vcmUgZWxzZSAqL1xuICAgICAgaWYgKGFyZyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHByb2Nlc3MuZXhpdENvZGUgPSBhcmdcbiAgICAgIH1cbiAgICAgIHZhciByZXQgPSBvcmlnaW5hbFByb2Nlc3NFbWl0LmFwcGx5KHRoaXMsIGFyZ3VtZW50cylcbiAgICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICovXG4gICAgICBlbWl0KCdleGl0JywgcHJvY2Vzcy5leGl0Q29kZSwgbnVsbClcbiAgICAgIC8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICovXG4gICAgICBlbWl0KCdhZnRlcmV4aXQnLCBwcm9jZXNzLmV4aXRDb2RlLCBudWxsKVxuICAgICAgLyogaXN0YW5idWwgaWdub3JlIG5leHQgKi9cbiAgICAgIHJldHVybiByZXRcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIG9yaWdpbmFsUHJvY2Vzc0VtaXQuYXBwbHkodGhpcywgYXJndW1lbnRzKVxuICAgIH1cbiAgfVxufVxuIiwgIid1c2Ugc3RyaWN0JztcbmNvbnN0IG9zID0gcmVxdWlyZSgnb3MnKTtcbmNvbnN0IG9uRXhpdCA9IHJlcXVpcmUoJ3NpZ25hbC1leGl0Jyk7XG5cbmNvbnN0IERFRkFVTFRfRk9SQ0VfS0lMTF9USU1FT1VUID0gMTAwMCAqIDU7XG5cbi8vIE1vbmtleS1wYXRjaGVzIGBjaGlsZFByb2Nlc3Mua2lsbCgpYCB0byBhZGQgYGZvcmNlS2lsbEFmdGVyVGltZW91dGAgYmVoYXZpb3JcbmNvbnN0IHNwYXduZWRLaWxsID0gKGtpbGwsIHNpZ25hbCA9ICdTSUdURVJNJywgb3B0aW9ucyA9IHt9KSA9PiB7XG5cdGNvbnN0IGtpbGxSZXN1bHQgPSBraWxsKHNpZ25hbCk7XG5cdHNldEtpbGxUaW1lb3V0KGtpbGwsIHNpZ25hbCwgb3B0aW9ucywga2lsbFJlc3VsdCk7XG5cdHJldHVybiBraWxsUmVzdWx0O1xufTtcblxuY29uc3Qgc2V0S2lsbFRpbWVvdXQgPSAoa2lsbCwgc2lnbmFsLCBvcHRpb25zLCBraWxsUmVzdWx0KSA9PiB7XG5cdGlmICghc2hvdWxkRm9yY2VLaWxsKHNpZ25hbCwgb3B0aW9ucywga2lsbFJlc3VsdCkpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCB0aW1lb3V0ID0gZ2V0Rm9yY2VLaWxsQWZ0ZXJUaW1lb3V0KG9wdGlvbnMpO1xuXHRjb25zdCB0ID0gc2V0VGltZW91dCgoKSA9PiB7XG5cdFx0a2lsbCgnU0lHS0lMTCcpO1xuXHR9LCB0aW1lb3V0KTtcblxuXHQvLyBHdWFyZGVkIGJlY2F1c2UgdGhlcmUncyBubyBgLnVucmVmKClgIHdoZW4gYGV4ZWNhYCBpcyB1c2VkIGluIHRoZSByZW5kZXJlclxuXHQvLyBwcm9jZXNzIGluIEVsZWN0cm9uLiBUaGlzIGNhbm5vdCBiZSB0ZXN0ZWQgc2luY2Ugd2UgZG9uJ3QgcnVuIHRlc3RzIGluXG5cdC8vIEVsZWN0cm9uLlxuXHQvLyBpc3RhbmJ1bCBpZ25vcmUgZWxzZVxuXHRpZiAodC51bnJlZikge1xuXHRcdHQudW5yZWYoKTtcblx0fVxufTtcblxuY29uc3Qgc2hvdWxkRm9yY2VLaWxsID0gKHNpZ25hbCwge2ZvcmNlS2lsbEFmdGVyVGltZW91dH0sIGtpbGxSZXN1bHQpID0+IHtcblx0cmV0dXJuIGlzU2lndGVybShzaWduYWwpICYmIGZvcmNlS2lsbEFmdGVyVGltZW91dCAhPT0gZmFsc2UgJiYga2lsbFJlc3VsdDtcbn07XG5cbmNvbnN0IGlzU2lndGVybSA9IHNpZ25hbCA9PiB7XG5cdHJldHVybiBzaWduYWwgPT09IG9zLmNvbnN0YW50cy5zaWduYWxzLlNJR1RFUk0gfHxcblx0XHQodHlwZW9mIHNpZ25hbCA9PT0gJ3N0cmluZycgJiYgc2lnbmFsLnRvVXBwZXJDYXNlKCkgPT09ICdTSUdURVJNJyk7XG59O1xuXG5jb25zdCBnZXRGb3JjZUtpbGxBZnRlclRpbWVvdXQgPSAoe2ZvcmNlS2lsbEFmdGVyVGltZW91dCA9IHRydWV9KSA9PiB7XG5cdGlmIChmb3JjZUtpbGxBZnRlclRpbWVvdXQgPT09IHRydWUpIHtcblx0XHRyZXR1cm4gREVGQVVMVF9GT1JDRV9LSUxMX1RJTUVPVVQ7XG5cdH1cblxuXHRpZiAoIU51bWJlci5pc0Zpbml0ZShmb3JjZUtpbGxBZnRlclRpbWVvdXQpIHx8IGZvcmNlS2lsbEFmdGVyVGltZW91dCA8IDApIHtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKGBFeHBlY3RlZCB0aGUgXFxgZm9yY2VLaWxsQWZ0ZXJUaW1lb3V0XFxgIG9wdGlvbiB0byBiZSBhIG5vbi1uZWdhdGl2ZSBpbnRlZ2VyLCBnb3QgXFxgJHtmb3JjZUtpbGxBZnRlclRpbWVvdXR9XFxgICgke3R5cGVvZiBmb3JjZUtpbGxBZnRlclRpbWVvdXR9KWApO1xuXHR9XG5cblx0cmV0dXJuIGZvcmNlS2lsbEFmdGVyVGltZW91dDtcbn07XG5cbi8vIGBjaGlsZFByb2Nlc3MuY2FuY2VsKClgXG5jb25zdCBzcGF3bmVkQ2FuY2VsID0gKHNwYXduZWQsIGNvbnRleHQpID0+IHtcblx0Y29uc3Qga2lsbFJlc3VsdCA9IHNwYXduZWQua2lsbCgpO1xuXG5cdGlmIChraWxsUmVzdWx0KSB7XG5cdFx0Y29udGV4dC5pc0NhbmNlbGVkID0gdHJ1ZTtcblx0fVxufTtcblxuY29uc3QgdGltZW91dEtpbGwgPSAoc3Bhd25lZCwgc2lnbmFsLCByZWplY3QpID0+IHtcblx0c3Bhd25lZC5raWxsKHNpZ25hbCk7XG5cdHJlamVjdChPYmplY3QuYXNzaWduKG5ldyBFcnJvcignVGltZWQgb3V0JyksIHt0aW1lZE91dDogdHJ1ZSwgc2lnbmFsfSkpO1xufTtcblxuLy8gYHRpbWVvdXRgIG9wdGlvbiBoYW5kbGluZ1xuY29uc3Qgc2V0dXBUaW1lb3V0ID0gKHNwYXduZWQsIHt0aW1lb3V0LCBraWxsU2lnbmFsID0gJ1NJR1RFUk0nfSwgc3Bhd25lZFByb21pc2UpID0+IHtcblx0aWYgKHRpbWVvdXQgPT09IDAgfHwgdGltZW91dCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIHNwYXduZWRQcm9taXNlO1xuXHR9XG5cblx0bGV0IHRpbWVvdXRJZDtcblx0Y29uc3QgdGltZW91dFByb21pc2UgPSBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0dGltZW91dElkID0gc2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHR0aW1lb3V0S2lsbChzcGF3bmVkLCBraWxsU2lnbmFsLCByZWplY3QpO1xuXHRcdH0sIHRpbWVvdXQpO1xuXHR9KTtcblxuXHRjb25zdCBzYWZlU3Bhd25lZFByb21pc2UgPSBzcGF3bmVkUHJvbWlzZS5maW5hbGx5KCgpID0+IHtcblx0XHRjbGVhclRpbWVvdXQodGltZW91dElkKTtcblx0fSk7XG5cblx0cmV0dXJuIFByb21pc2UucmFjZShbdGltZW91dFByb21pc2UsIHNhZmVTcGF3bmVkUHJvbWlzZV0pO1xufTtcblxuY29uc3QgdmFsaWRhdGVUaW1lb3V0ID0gKHt0aW1lb3V0fSkgPT4ge1xuXHRpZiAodGltZW91dCAhPT0gdW5kZWZpbmVkICYmICghTnVtYmVyLmlzRmluaXRlKHRpbWVvdXQpIHx8IHRpbWVvdXQgPCAwKSkge1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGVkIHRoZSBcXGB0aW1lb3V0XFxgIG9wdGlvbiB0byBiZSBhIG5vbi1uZWdhdGl2ZSBpbnRlZ2VyLCBnb3QgXFxgJHt0aW1lb3V0fVxcYCAoJHt0eXBlb2YgdGltZW91dH0pYCk7XG5cdH1cbn07XG5cbi8vIGBjbGVhbnVwYCBvcHRpb24gaGFuZGxpbmdcbmNvbnN0IHNldEV4aXRIYW5kbGVyID0gYXN5bmMgKHNwYXduZWQsIHtjbGVhbnVwLCBkZXRhY2hlZH0sIHRpbWVkUHJvbWlzZSkgPT4ge1xuXHRpZiAoIWNsZWFudXAgfHwgZGV0YWNoZWQpIHtcblx0XHRyZXR1cm4gdGltZWRQcm9taXNlO1xuXHR9XG5cblx0Y29uc3QgcmVtb3ZlRXhpdEhhbmRsZXIgPSBvbkV4aXQoKCkgPT4ge1xuXHRcdHNwYXduZWQua2lsbCgpO1xuXHR9KTtcblxuXHRyZXR1cm4gdGltZWRQcm9taXNlLmZpbmFsbHkoKCkgPT4ge1xuXHRcdHJlbW92ZUV4aXRIYW5kbGVyKCk7XG5cdH0pO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG5cdHNwYXduZWRLaWxsLFxuXHRzcGF3bmVkQ2FuY2VsLFxuXHRzZXR1cFRpbWVvdXQsXG5cdHZhbGlkYXRlVGltZW91dCxcblx0c2V0RXhpdEhhbmRsZXJcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG5jb25zdCBpc1N0cmVhbSA9IHN0cmVhbSA9PlxuXHRzdHJlYW0gIT09IG51bGwgJiZcblx0dHlwZW9mIHN0cmVhbSA9PT0gJ29iamVjdCcgJiZcblx0dHlwZW9mIHN0cmVhbS5waXBlID09PSAnZnVuY3Rpb24nO1xuXG5pc1N0cmVhbS53cml0YWJsZSA9IHN0cmVhbSA9PlxuXHRpc1N0cmVhbShzdHJlYW0pICYmXG5cdHN0cmVhbS53cml0YWJsZSAhPT0gZmFsc2UgJiZcblx0dHlwZW9mIHN0cmVhbS5fd3JpdGUgPT09ICdmdW5jdGlvbicgJiZcblx0dHlwZW9mIHN0cmVhbS5fd3JpdGFibGVTdGF0ZSA9PT0gJ29iamVjdCc7XG5cbmlzU3RyZWFtLnJlYWRhYmxlID0gc3RyZWFtID0+XG5cdGlzU3RyZWFtKHN0cmVhbSkgJiZcblx0c3RyZWFtLnJlYWRhYmxlICE9PSBmYWxzZSAmJlxuXHR0eXBlb2Ygc3RyZWFtLl9yZWFkID09PSAnZnVuY3Rpb24nICYmXG5cdHR5cGVvZiBzdHJlYW0uX3JlYWRhYmxlU3RhdGUgPT09ICdvYmplY3QnO1xuXG5pc1N0cmVhbS5kdXBsZXggPSBzdHJlYW0gPT5cblx0aXNTdHJlYW0ud3JpdGFibGUoc3RyZWFtKSAmJlxuXHRpc1N0cmVhbS5yZWFkYWJsZShzdHJlYW0pO1xuXG5pc1N0cmVhbS50cmFuc2Zvcm0gPSBzdHJlYW0gPT5cblx0aXNTdHJlYW0uZHVwbGV4KHN0cmVhbSkgJiZcblx0dHlwZW9mIHN0cmVhbS5fdHJhbnNmb3JtID09PSAnZnVuY3Rpb24nO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGlzU3RyZWFtO1xuIiwgIid1c2Ugc3RyaWN0JztcbmNvbnN0IHtQYXNzVGhyb3VnaDogUGFzc1Rocm91Z2hTdHJlYW19ID0gcmVxdWlyZSgnc3RyZWFtJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gb3B0aW9ucyA9PiB7XG5cdG9wdGlvbnMgPSB7Li4ub3B0aW9uc307XG5cblx0Y29uc3Qge2FycmF5fSA9IG9wdGlvbnM7XG5cdGxldCB7ZW5jb2Rpbmd9ID0gb3B0aW9ucztcblx0Y29uc3QgaXNCdWZmZXIgPSBlbmNvZGluZyA9PT0gJ2J1ZmZlcic7XG5cdGxldCBvYmplY3RNb2RlID0gZmFsc2U7XG5cblx0aWYgKGFycmF5KSB7XG5cdFx0b2JqZWN0TW9kZSA9ICEoZW5jb2RpbmcgfHwgaXNCdWZmZXIpO1xuXHR9IGVsc2Uge1xuXHRcdGVuY29kaW5nID0gZW5jb2RpbmcgfHwgJ3V0ZjgnO1xuXHR9XG5cblx0aWYgKGlzQnVmZmVyKSB7XG5cdFx0ZW5jb2RpbmcgPSBudWxsO1xuXHR9XG5cblx0Y29uc3Qgc3RyZWFtID0gbmV3IFBhc3NUaHJvdWdoU3RyZWFtKHtvYmplY3RNb2RlfSk7XG5cblx0aWYgKGVuY29kaW5nKSB7XG5cdFx0c3RyZWFtLnNldEVuY29kaW5nKGVuY29kaW5nKTtcblx0fVxuXG5cdGxldCBsZW5ndGggPSAwO1xuXHRjb25zdCBjaHVua3MgPSBbXTtcblxuXHRzdHJlYW0ub24oJ2RhdGEnLCBjaHVuayA9PiB7XG5cdFx0Y2h1bmtzLnB1c2goY2h1bmspO1xuXG5cdFx0aWYgKG9iamVjdE1vZGUpIHtcblx0XHRcdGxlbmd0aCA9IGNodW5rcy5sZW5ndGg7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGxlbmd0aCArPSBjaHVuay5sZW5ndGg7XG5cdFx0fVxuXHR9KTtcblxuXHRzdHJlYW0uZ2V0QnVmZmVyZWRWYWx1ZSA9ICgpID0+IHtcblx0XHRpZiAoYXJyYXkpIHtcblx0XHRcdHJldHVybiBjaHVua3M7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGlzQnVmZmVyID8gQnVmZmVyLmNvbmNhdChjaHVua3MsIGxlbmd0aCkgOiBjaHVua3Muam9pbignJyk7XG5cdH07XG5cblx0c3RyZWFtLmdldEJ1ZmZlcmVkTGVuZ3RoID0gKCkgPT4gbGVuZ3RoO1xuXG5cdHJldHVybiBzdHJlYW07XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbmNvbnN0IHtjb25zdGFudHM6IEJ1ZmZlckNvbnN0YW50c30gPSByZXF1aXJlKCdidWZmZXInKTtcbmNvbnN0IHN0cmVhbSA9IHJlcXVpcmUoJ3N0cmVhbScpO1xuY29uc3Qge3Byb21pc2lmeX0gPSByZXF1aXJlKCd1dGlsJyk7XG5jb25zdCBidWZmZXJTdHJlYW0gPSByZXF1aXJlKCcuL2J1ZmZlci1zdHJlYW0nKTtcblxuY29uc3Qgc3RyZWFtUGlwZWxpbmVQcm9taXNpZmllZCA9IHByb21pc2lmeShzdHJlYW0ucGlwZWxpbmUpO1xuXG5jbGFzcyBNYXhCdWZmZXJFcnJvciBleHRlbmRzIEVycm9yIHtcblx0Y29uc3RydWN0b3IoKSB7XG5cdFx0c3VwZXIoJ21heEJ1ZmZlciBleGNlZWRlZCcpO1xuXHRcdHRoaXMubmFtZSA9ICdNYXhCdWZmZXJFcnJvcic7XG5cdH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0U3RyZWFtKGlucHV0U3RyZWFtLCBvcHRpb25zKSB7XG5cdGlmICghaW5wdXRTdHJlYW0pIHtcblx0XHR0aHJvdyBuZXcgRXJyb3IoJ0V4cGVjdGVkIGEgc3RyZWFtJyk7XG5cdH1cblxuXHRvcHRpb25zID0ge1xuXHRcdG1heEJ1ZmZlcjogSW5maW5pdHksXG5cdFx0Li4ub3B0aW9uc1xuXHR9O1xuXG5cdGNvbnN0IHttYXhCdWZmZXJ9ID0gb3B0aW9ucztcblx0Y29uc3Qgc3RyZWFtID0gYnVmZmVyU3RyZWFtKG9wdGlvbnMpO1xuXG5cdGF3YWl0IG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRjb25zdCByZWplY3RQcm9taXNlID0gZXJyb3IgPT4ge1xuXHRcdFx0Ly8gRG9uJ3QgcmV0cmlldmUgYW4gb3ZlcnNpemVkIGJ1ZmZlci5cblx0XHRcdGlmIChlcnJvciAmJiBzdHJlYW0uZ2V0QnVmZmVyZWRMZW5ndGgoKSA8PSBCdWZmZXJDb25zdGFudHMuTUFYX0xFTkdUSCkge1xuXHRcdFx0XHRlcnJvci5idWZmZXJlZERhdGEgPSBzdHJlYW0uZ2V0QnVmZmVyZWRWYWx1ZSgpO1xuXHRcdFx0fVxuXG5cdFx0XHRyZWplY3QoZXJyb3IpO1xuXHRcdH07XG5cblx0XHQoYXN5bmMgKCkgPT4ge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YXdhaXQgc3RyZWFtUGlwZWxpbmVQcm9taXNpZmllZChpbnB1dFN0cmVhbSwgc3RyZWFtKTtcblx0XHRcdFx0cmVzb2x2ZSgpO1xuXHRcdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdFx0cmVqZWN0UHJvbWlzZShlcnJvcik7XG5cdFx0XHR9XG5cdFx0fSkoKTtcblxuXHRcdHN0cmVhbS5vbignZGF0YScsICgpID0+IHtcblx0XHRcdGlmIChzdHJlYW0uZ2V0QnVmZmVyZWRMZW5ndGgoKSA+IG1heEJ1ZmZlcikge1xuXHRcdFx0XHRyZWplY3RQcm9taXNlKG5ldyBNYXhCdWZmZXJFcnJvcigpKTtcblx0XHRcdH1cblx0XHR9KTtcblx0fSk7XG5cblx0cmV0dXJuIHN0cmVhbS5nZXRCdWZmZXJlZFZhbHVlKCk7XG59XG5cbm1vZHVsZS5leHBvcnRzID0gZ2V0U3RyZWFtO1xubW9kdWxlLmV4cG9ydHMuYnVmZmVyID0gKHN0cmVhbSwgb3B0aW9ucykgPT4gZ2V0U3RyZWFtKHN0cmVhbSwgey4uLm9wdGlvbnMsIGVuY29kaW5nOiAnYnVmZmVyJ30pO1xubW9kdWxlLmV4cG9ydHMuYXJyYXkgPSAoc3RyZWFtLCBvcHRpb25zKSA9PiBnZXRTdHJlYW0oc3RyZWFtLCB7Li4ub3B0aW9ucywgYXJyYXk6IHRydWV9KTtcbm1vZHVsZS5leHBvcnRzLk1heEJ1ZmZlckVycm9yID0gTWF4QnVmZmVyRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG5jb25zdCB7IFBhc3NUaHJvdWdoIH0gPSByZXF1aXJlKCdzdHJlYW0nKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoLypzdHJlYW1zLi4uKi8pIHtcbiAgdmFyIHNvdXJjZXMgPSBbXVxuICB2YXIgb3V0cHV0ICA9IG5ldyBQYXNzVGhyb3VnaCh7b2JqZWN0TW9kZTogdHJ1ZX0pXG5cbiAgb3V0cHV0LnNldE1heExpc3RlbmVycygwKVxuXG4gIG91dHB1dC5hZGQgPSBhZGRcbiAgb3V0cHV0LmlzRW1wdHkgPSBpc0VtcHR5XG5cbiAgb3V0cHV0Lm9uKCd1bnBpcGUnLCByZW1vdmUpXG5cbiAgQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJndW1lbnRzKS5mb3JFYWNoKGFkZClcblxuICByZXR1cm4gb3V0cHV0XG5cbiAgZnVuY3Rpb24gYWRkIChzb3VyY2UpIHtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShzb3VyY2UpKSB7XG4gICAgICBzb3VyY2UuZm9yRWFjaChhZGQpXG4gICAgICByZXR1cm4gdGhpc1xuICAgIH1cblxuICAgIHNvdXJjZXMucHVzaChzb3VyY2UpO1xuICAgIHNvdXJjZS5vbmNlKCdlbmQnLCByZW1vdmUuYmluZChudWxsLCBzb3VyY2UpKVxuICAgIHNvdXJjZS5vbmNlKCdlcnJvcicsIG91dHB1dC5lbWl0LmJpbmQob3V0cHV0LCAnZXJyb3InKSlcbiAgICBzb3VyY2UucGlwZShvdXRwdXQsIHtlbmQ6IGZhbHNlfSlcbiAgICByZXR1cm4gdGhpc1xuICB9XG5cbiAgZnVuY3Rpb24gaXNFbXB0eSAoKSB7XG4gICAgcmV0dXJuIHNvdXJjZXMubGVuZ3RoID09IDA7XG4gIH1cblxuICBmdW5jdGlvbiByZW1vdmUgKHNvdXJjZSkge1xuICAgIHNvdXJjZXMgPSBzb3VyY2VzLmZpbHRlcihmdW5jdGlvbiAoaXQpIHsgcmV0dXJuIGl0ICE9PSBzb3VyY2UgfSlcbiAgICBpZiAoIXNvdXJjZXMubGVuZ3RoICYmIG91dHB1dC5yZWFkYWJsZSkgeyBvdXRwdXQuZW5kKCkgfVxuICB9XG59XG4iLCAiJ3VzZSBzdHJpY3QnO1xuY29uc3QgaXNTdHJlYW0gPSByZXF1aXJlKCdpcy1zdHJlYW0nKTtcbmNvbnN0IGdldFN0cmVhbSA9IHJlcXVpcmUoJ2dldC1zdHJlYW0nKTtcbmNvbnN0IG1lcmdlU3RyZWFtID0gcmVxdWlyZSgnbWVyZ2Utc3RyZWFtJyk7XG5cbi8vIGBpbnB1dGAgb3B0aW9uXG5jb25zdCBoYW5kbGVJbnB1dCA9IChzcGF3bmVkLCBpbnB1dCkgPT4ge1xuXHQvLyBDaGVja2luZyBmb3Igc3RkaW4gaXMgd29ya2Fyb3VuZCBmb3IgaHR0cHM6Ly9naXRodWIuY29tL25vZGVqcy9ub2RlL2lzc3Vlcy8yNjg1MlxuXHQvLyBAdG9kbyByZW1vdmUgYHx8IHNwYXduZWQuc3RkaW4gPT09IHVuZGVmaW5lZGAgb25jZSB3ZSBkcm9wIHN1cHBvcnQgZm9yIE5vZGUuanMgPD0xMi4yLjBcblx0aWYgKGlucHV0ID09PSB1bmRlZmluZWQgfHwgc3Bhd25lZC5zdGRpbiA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0aWYgKGlzU3RyZWFtKGlucHV0KSkge1xuXHRcdGlucHV0LnBpcGUoc3Bhd25lZC5zdGRpbik7XG5cdH0gZWxzZSB7XG5cdFx0c3Bhd25lZC5zdGRpbi5lbmQoaW5wdXQpO1xuXHR9XG59O1xuXG4vLyBgYWxsYCBpbnRlcmxlYXZlcyBgc3Rkb3V0YCBhbmQgYHN0ZGVycmBcbmNvbnN0IG1ha2VBbGxTdHJlYW0gPSAoc3Bhd25lZCwge2FsbH0pID0+IHtcblx0aWYgKCFhbGwgfHwgKCFzcGF3bmVkLnN0ZG91dCAmJiAhc3Bhd25lZC5zdGRlcnIpKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgbWl4ZWQgPSBtZXJnZVN0cmVhbSgpO1xuXG5cdGlmIChzcGF3bmVkLnN0ZG91dCkge1xuXHRcdG1peGVkLmFkZChzcGF3bmVkLnN0ZG91dCk7XG5cdH1cblxuXHRpZiAoc3Bhd25lZC5zdGRlcnIpIHtcblx0XHRtaXhlZC5hZGQoc3Bhd25lZC5zdGRlcnIpO1xuXHR9XG5cblx0cmV0dXJuIG1peGVkO1xufTtcblxuLy8gT24gZmFpbHVyZSwgYHJlc3VsdC5zdGRvdXR8c3RkZXJyfGFsbGAgc2hvdWxkIGNvbnRhaW4gdGhlIGN1cnJlbnRseSBidWZmZXJlZCBzdHJlYW1cbmNvbnN0IGdldEJ1ZmZlcmVkRGF0YSA9IGFzeW5jIChzdHJlYW0sIHN0cmVhbVByb21pc2UpID0+IHtcblx0aWYgKCFzdHJlYW0pIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRzdHJlYW0uZGVzdHJveSgpO1xuXG5cdHRyeSB7XG5cdFx0cmV0dXJuIGF3YWl0IHN0cmVhbVByb21pc2U7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0cmV0dXJuIGVycm9yLmJ1ZmZlcmVkRGF0YTtcblx0fVxufTtcblxuY29uc3QgZ2V0U3RyZWFtUHJvbWlzZSA9IChzdHJlYW0sIHtlbmNvZGluZywgYnVmZmVyLCBtYXhCdWZmZXJ9KSA9PiB7XG5cdGlmICghc3RyZWFtIHx8ICFidWZmZXIpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRpZiAoZW5jb2RpbmcpIHtcblx0XHRyZXR1cm4gZ2V0U3RyZWFtKHN0cmVhbSwge2VuY29kaW5nLCBtYXhCdWZmZXJ9KTtcblx0fVxuXG5cdHJldHVybiBnZXRTdHJlYW0uYnVmZmVyKHN0cmVhbSwge21heEJ1ZmZlcn0pO1xufTtcblxuLy8gUmV0cmlldmUgcmVzdWx0IG9mIGNoaWxkIHByb2Nlc3M6IGV4aXQgY29kZSwgc2lnbmFsLCBlcnJvciwgc3RyZWFtcyAoc3Rkb3V0L3N0ZGVyci9hbGwpXG5jb25zdCBnZXRTcGF3bmVkUmVzdWx0ID0gYXN5bmMgKHtzdGRvdXQsIHN0ZGVyciwgYWxsfSwge2VuY29kaW5nLCBidWZmZXIsIG1heEJ1ZmZlcn0sIHByb2Nlc3NEb25lKSA9PiB7XG5cdGNvbnN0IHN0ZG91dFByb21pc2UgPSBnZXRTdHJlYW1Qcm9taXNlKHN0ZG91dCwge2VuY29kaW5nLCBidWZmZXIsIG1heEJ1ZmZlcn0pO1xuXHRjb25zdCBzdGRlcnJQcm9taXNlID0gZ2V0U3RyZWFtUHJvbWlzZShzdGRlcnIsIHtlbmNvZGluZywgYnVmZmVyLCBtYXhCdWZmZXJ9KTtcblx0Y29uc3QgYWxsUHJvbWlzZSA9IGdldFN0cmVhbVByb21pc2UoYWxsLCB7ZW5jb2RpbmcsIGJ1ZmZlciwgbWF4QnVmZmVyOiBtYXhCdWZmZXIgKiAyfSk7XG5cblx0dHJ5IHtcblx0XHRyZXR1cm4gYXdhaXQgUHJvbWlzZS5hbGwoW3Byb2Nlc3NEb25lLCBzdGRvdXRQcm9taXNlLCBzdGRlcnJQcm9taXNlLCBhbGxQcm9taXNlXSk7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0cmV0dXJuIFByb21pc2UuYWxsKFtcblx0XHRcdHtlcnJvciwgc2lnbmFsOiBlcnJvci5zaWduYWwsIHRpbWVkT3V0OiBlcnJvci50aW1lZE91dH0sXG5cdFx0XHRnZXRCdWZmZXJlZERhdGEoc3Rkb3V0LCBzdGRvdXRQcm9taXNlKSxcblx0XHRcdGdldEJ1ZmZlcmVkRGF0YShzdGRlcnIsIHN0ZGVyclByb21pc2UpLFxuXHRcdFx0Z2V0QnVmZmVyZWREYXRhKGFsbCwgYWxsUHJvbWlzZSlcblx0XHRdKTtcblx0fVxufTtcblxuY29uc3QgdmFsaWRhdGVJbnB1dFN5bmMgPSAoe2lucHV0fSkgPT4ge1xuXHRpZiAoaXNTdHJlYW0oaW5wdXQpKSB7XG5cdFx0dGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGBpbnB1dGAgb3B0aW9uIGNhbm5vdCBiZSBhIHN0cmVhbSBpbiBzeW5jIG1vZGUnKTtcblx0fVxufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG5cdGhhbmRsZUlucHV0LFxuXHRtYWtlQWxsU3RyZWFtLFxuXHRnZXRTcGF3bmVkUmVzdWx0LFxuXHR2YWxpZGF0ZUlucHV0U3luY1xufTtcblxuIiwgIid1c2Ugc3RyaWN0JztcblxuY29uc3QgbmF0aXZlUHJvbWlzZVByb3RvdHlwZSA9IChhc3luYyAoKSA9PiB7fSkoKS5jb25zdHJ1Y3Rvci5wcm90b3R5cGU7XG5jb25zdCBkZXNjcmlwdG9ycyA9IFsndGhlbicsICdjYXRjaCcsICdmaW5hbGx5J10ubWFwKHByb3BlcnR5ID0+IFtcblx0cHJvcGVydHksXG5cdFJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG5hdGl2ZVByb21pc2VQcm90b3R5cGUsIHByb3BlcnR5KVxuXSk7XG5cbi8vIFRoZSByZXR1cm4gdmFsdWUgaXMgYSBtaXhpbiBvZiBgY2hpbGRQcm9jZXNzYCBhbmQgYFByb21pc2VgXG5jb25zdCBtZXJnZVByb21pc2UgPSAoc3Bhd25lZCwgcHJvbWlzZSkgPT4ge1xuXHRmb3IgKGNvbnN0IFtwcm9wZXJ0eSwgZGVzY3JpcHRvcl0gb2YgZGVzY3JpcHRvcnMpIHtcblx0XHQvLyBTdGFydGluZyB0aGUgbWFpbiBgcHJvbWlzZWAgaXMgZGVmZXJyZWQgdG8gYXZvaWQgY29uc3VtaW5nIHN0cmVhbXNcblx0XHRjb25zdCB2YWx1ZSA9IHR5cGVvZiBwcm9taXNlID09PSAnZnVuY3Rpb24nID9cblx0XHRcdCguLi5hcmdzKSA9PiBSZWZsZWN0LmFwcGx5KGRlc2NyaXB0b3IudmFsdWUsIHByb21pc2UoKSwgYXJncykgOlxuXHRcdFx0ZGVzY3JpcHRvci52YWx1ZS5iaW5kKHByb21pc2UpO1xuXG5cdFx0UmVmbGVjdC5kZWZpbmVQcm9wZXJ0eShzcGF3bmVkLCBwcm9wZXJ0eSwgey4uLmRlc2NyaXB0b3IsIHZhbHVlfSk7XG5cdH1cblxuXHRyZXR1cm4gc3Bhd25lZDtcbn07XG5cbi8vIFVzZSBwcm9taXNlcyBpbnN0ZWFkIG9mIGBjaGlsZF9wcm9jZXNzYCBldmVudHNcbmNvbnN0IGdldFNwYXduZWRQcm9taXNlID0gc3Bhd25lZCA9PiB7XG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0c3Bhd25lZC5vbignZXhpdCcsIChleGl0Q29kZSwgc2lnbmFsKSA9PiB7XG5cdFx0XHRyZXNvbHZlKHtleGl0Q29kZSwgc2lnbmFsfSk7XG5cdFx0fSk7XG5cblx0XHRzcGF3bmVkLm9uKCdlcnJvcicsIGVycm9yID0+IHtcblx0XHRcdHJlamVjdChlcnJvcik7XG5cdFx0fSk7XG5cblx0XHRpZiAoc3Bhd25lZC5zdGRpbikge1xuXHRcdFx0c3Bhd25lZC5zdGRpbi5vbignZXJyb3InLCBlcnJvciA9PiB7XG5cdFx0XHRcdHJlamVjdChlcnJvcik7XG5cdFx0XHR9KTtcblx0XHR9XG5cdH0pO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG5cdG1lcmdlUHJvbWlzZSxcblx0Z2V0U3Bhd25lZFByb21pc2Vcbn07XG5cbiIsICIndXNlIHN0cmljdCc7XG5jb25zdCBub3JtYWxpemVBcmdzID0gKGZpbGUsIGFyZ3MgPSBbXSkgPT4ge1xuXHRpZiAoIUFycmF5LmlzQXJyYXkoYXJncykpIHtcblx0XHRyZXR1cm4gW2ZpbGVdO1xuXHR9XG5cblx0cmV0dXJuIFtmaWxlLCAuLi5hcmdzXTtcbn07XG5cbmNvbnN0IE5PX0VTQ0FQRV9SRUdFWFAgPSAvXltcXHcuLV0rJC87XG5jb25zdCBET1VCTEVfUVVPVEVTX1JFR0VYUCA9IC9cIi9nO1xuXG5jb25zdCBlc2NhcGVBcmcgPSBhcmcgPT4ge1xuXHRpZiAodHlwZW9mIGFyZyAhPT0gJ3N0cmluZycgfHwgTk9fRVNDQVBFX1JFR0VYUC50ZXN0KGFyZykpIHtcblx0XHRyZXR1cm4gYXJnO1xuXHR9XG5cblx0cmV0dXJuIGBcIiR7YXJnLnJlcGxhY2UoRE9VQkxFX1FVT1RFU19SRUdFWFAsICdcXFxcXCInKX1cImA7XG59O1xuXG5jb25zdCBqb2luQ29tbWFuZCA9IChmaWxlLCBhcmdzKSA9PiB7XG5cdHJldHVybiBub3JtYWxpemVBcmdzKGZpbGUsIGFyZ3MpLmpvaW4oJyAnKTtcbn07XG5cbmNvbnN0IGdldEVzY2FwZWRDb21tYW5kID0gKGZpbGUsIGFyZ3MpID0+IHtcblx0cmV0dXJuIG5vcm1hbGl6ZUFyZ3MoZmlsZSwgYXJncykubWFwKGFyZyA9PiBlc2NhcGVBcmcoYXJnKSkuam9pbignICcpO1xufTtcblxuY29uc3QgU1BBQ0VTX1JFR0VYUCA9IC8gKy9nO1xuXG4vLyBIYW5kbGUgYGV4ZWNhLmNvbW1hbmQoKWBcbmNvbnN0IHBhcnNlQ29tbWFuZCA9IGNvbW1hbmQgPT4ge1xuXHRjb25zdCB0b2tlbnMgPSBbXTtcblx0Zm9yIChjb25zdCB0b2tlbiBvZiBjb21tYW5kLnRyaW0oKS5zcGxpdChTUEFDRVNfUkVHRVhQKSkge1xuXHRcdC8vIEFsbG93IHNwYWNlcyB0byBiZSBlc2NhcGVkIGJ5IGEgYmFja3NsYXNoIGlmIG5vdCBtZWFudCBhcyBhIGRlbGltaXRlclxuXHRcdGNvbnN0IHByZXZpb3VzVG9rZW4gPSB0b2tlbnNbdG9rZW5zLmxlbmd0aCAtIDFdO1xuXHRcdGlmIChwcmV2aW91c1Rva2VuICYmIHByZXZpb3VzVG9rZW4uZW5kc1dpdGgoJ1xcXFwnKSkge1xuXHRcdFx0Ly8gTWVyZ2UgcHJldmlvdXMgdG9rZW4gd2l0aCBjdXJyZW50IG9uZVxuXHRcdFx0dG9rZW5zW3Rva2Vucy5sZW5ndGggLSAxXSA9IGAke3ByZXZpb3VzVG9rZW4uc2xpY2UoMCwgLTEpfSAke3Rva2VufWA7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRva2Vucy5wdXNoKHRva2VuKTtcblx0XHR9XG5cdH1cblxuXHRyZXR1cm4gdG9rZW5zO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG5cdGpvaW5Db21tYW5kLFxuXHRnZXRFc2NhcGVkQ29tbWFuZCxcblx0cGFyc2VDb21tYW5kXG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbmNvbnN0IHBhdGggPSByZXF1aXJlKCdwYXRoJyk7XG5jb25zdCBjaGlsZFByb2Nlc3MgPSByZXF1aXJlKCdjaGlsZF9wcm9jZXNzJyk7XG5jb25zdCBjcm9zc1NwYXduID0gcmVxdWlyZSgnY3Jvc3Mtc3Bhd24nKTtcbmNvbnN0IHN0cmlwRmluYWxOZXdsaW5lID0gcmVxdWlyZSgnc3RyaXAtZmluYWwtbmV3bGluZScpO1xuY29uc3QgbnBtUnVuUGF0aCA9IHJlcXVpcmUoJ25wbS1ydW4tcGF0aCcpO1xuY29uc3Qgb25ldGltZSA9IHJlcXVpcmUoJ29uZXRpbWUnKTtcbmNvbnN0IG1ha2VFcnJvciA9IHJlcXVpcmUoJy4vbGliL2Vycm9yJyk7XG5jb25zdCBub3JtYWxpemVTdGRpbyA9IHJlcXVpcmUoJy4vbGliL3N0ZGlvJyk7XG5jb25zdCB7c3Bhd25lZEtpbGwsIHNwYXduZWRDYW5jZWwsIHNldHVwVGltZW91dCwgdmFsaWRhdGVUaW1lb3V0LCBzZXRFeGl0SGFuZGxlcn0gPSByZXF1aXJlKCcuL2xpYi9raWxsJyk7XG5jb25zdCB7aGFuZGxlSW5wdXQsIGdldFNwYXduZWRSZXN1bHQsIG1ha2VBbGxTdHJlYW0sIHZhbGlkYXRlSW5wdXRTeW5jfSA9IHJlcXVpcmUoJy4vbGliL3N0cmVhbScpO1xuY29uc3Qge21lcmdlUHJvbWlzZSwgZ2V0U3Bhd25lZFByb21pc2V9ID0gcmVxdWlyZSgnLi9saWIvcHJvbWlzZScpO1xuY29uc3Qge2pvaW5Db21tYW5kLCBwYXJzZUNvbW1hbmQsIGdldEVzY2FwZWRDb21tYW5kfSA9IHJlcXVpcmUoJy4vbGliL2NvbW1hbmQnKTtcblxuY29uc3QgREVGQVVMVF9NQVhfQlVGRkVSID0gMTAwMCAqIDEwMDAgKiAxMDA7XG5cbmNvbnN0IGdldEVudiA9ICh7ZW52OiBlbnZPcHRpb24sIGV4dGVuZEVudiwgcHJlZmVyTG9jYWwsIGxvY2FsRGlyLCBleGVjUGF0aH0pID0+IHtcblx0Y29uc3QgZW52ID0gZXh0ZW5kRW52ID8gey4uLnByb2Nlc3MuZW52LCAuLi5lbnZPcHRpb259IDogZW52T3B0aW9uO1xuXG5cdGlmIChwcmVmZXJMb2NhbCkge1xuXHRcdHJldHVybiBucG1SdW5QYXRoLmVudih7ZW52LCBjd2Q6IGxvY2FsRGlyLCBleGVjUGF0aH0pO1xuXHR9XG5cblx0cmV0dXJuIGVudjtcbn07XG5cbmNvbnN0IGhhbmRsZUFyZ3VtZW50cyA9IChmaWxlLCBhcmdzLCBvcHRpb25zID0ge30pID0+IHtcblx0Y29uc3QgcGFyc2VkID0gY3Jvc3NTcGF3bi5fcGFyc2UoZmlsZSwgYXJncywgb3B0aW9ucyk7XG5cdGZpbGUgPSBwYXJzZWQuY29tbWFuZDtcblx0YXJncyA9IHBhcnNlZC5hcmdzO1xuXHRvcHRpb25zID0gcGFyc2VkLm9wdGlvbnM7XG5cblx0b3B0aW9ucyA9IHtcblx0XHRtYXhCdWZmZXI6IERFRkFVTFRfTUFYX0JVRkZFUixcblx0XHRidWZmZXI6IHRydWUsXG5cdFx0c3RyaXBGaW5hbE5ld2xpbmU6IHRydWUsXG5cdFx0ZXh0ZW5kRW52OiB0cnVlLFxuXHRcdHByZWZlckxvY2FsOiBmYWxzZSxcblx0XHRsb2NhbERpcjogb3B0aW9ucy5jd2QgfHwgcHJvY2Vzcy5jd2QoKSxcblx0XHRleGVjUGF0aDogcHJvY2Vzcy5leGVjUGF0aCxcblx0XHRlbmNvZGluZzogJ3V0ZjgnLFxuXHRcdHJlamVjdDogdHJ1ZSxcblx0XHRjbGVhbnVwOiB0cnVlLFxuXHRcdGFsbDogZmFsc2UsXG5cdFx0d2luZG93c0hpZGU6IHRydWUsXG5cdFx0Li4ub3B0aW9uc1xuXHR9O1xuXG5cdG9wdGlvbnMuZW52ID0gZ2V0RW52KG9wdGlvbnMpO1xuXG5cdG9wdGlvbnMuc3RkaW8gPSBub3JtYWxpemVTdGRpbyhvcHRpb25zKTtcblxuXHRpZiAocHJvY2Vzcy5wbGF0Zm9ybSA9PT0gJ3dpbjMyJyAmJiBwYXRoLmJhc2VuYW1lKGZpbGUsICcuZXhlJykgPT09ICdjbWQnKSB7XG5cdFx0Ly8gIzExNlxuXHRcdGFyZ3MudW5zaGlmdCgnL3EnKTtcblx0fVxuXG5cdHJldHVybiB7ZmlsZSwgYXJncywgb3B0aW9ucywgcGFyc2VkfTtcbn07XG5cbmNvbnN0IGhhbmRsZU91dHB1dCA9IChvcHRpb25zLCB2YWx1ZSwgZXJyb3IpID0+IHtcblx0aWYgKHR5cGVvZiB2YWx1ZSAhPT0gJ3N0cmluZycgJiYgIUJ1ZmZlci5pc0J1ZmZlcih2YWx1ZSkpIHtcblx0XHQvLyBXaGVuIGBleGVjYS5zeW5jKClgIGVycm9ycywgd2Ugbm9ybWFsaXplIGl0IHRvICcnIHRvIG1pbWljIGBleGVjYSgpYFxuXHRcdHJldHVybiBlcnJvciA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogJyc7XG5cdH1cblxuXHRpZiAob3B0aW9ucy5zdHJpcEZpbmFsTmV3bGluZSkge1xuXHRcdHJldHVybiBzdHJpcEZpbmFsTmV3bGluZSh2YWx1ZSk7XG5cdH1cblxuXHRyZXR1cm4gdmFsdWU7XG59O1xuXG5jb25zdCBleGVjYSA9IChmaWxlLCBhcmdzLCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IHBhcnNlZCA9IGhhbmRsZUFyZ3VtZW50cyhmaWxlLCBhcmdzLCBvcHRpb25zKTtcblx0Y29uc3QgY29tbWFuZCA9IGpvaW5Db21tYW5kKGZpbGUsIGFyZ3MpO1xuXHRjb25zdCBlc2NhcGVkQ29tbWFuZCA9IGdldEVzY2FwZWRDb21tYW5kKGZpbGUsIGFyZ3MpO1xuXG5cdHZhbGlkYXRlVGltZW91dChwYXJzZWQub3B0aW9ucyk7XG5cblx0bGV0IHNwYXduZWQ7XG5cdHRyeSB7XG5cdFx0c3Bhd25lZCA9IGNoaWxkUHJvY2Vzcy5zcGF3bihwYXJzZWQuZmlsZSwgcGFyc2VkLmFyZ3MsIHBhcnNlZC5vcHRpb25zKTtcblx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHQvLyBFbnN1cmUgdGhlIHJldHVybmVkIGVycm9yIGlzIGFsd2F5cyBib3RoIGEgcHJvbWlzZSBhbmQgYSBjaGlsZCBwcm9jZXNzXG5cdFx0Y29uc3QgZHVtbXlTcGF3bmVkID0gbmV3IGNoaWxkUHJvY2Vzcy5DaGlsZFByb2Nlc3MoKTtcblx0XHRjb25zdCBlcnJvclByb21pc2UgPSBQcm9taXNlLnJlamVjdChtYWtlRXJyb3Ioe1xuXHRcdFx0ZXJyb3IsXG5cdFx0XHRzdGRvdXQ6ICcnLFxuXHRcdFx0c3RkZXJyOiAnJyxcblx0XHRcdGFsbDogJycsXG5cdFx0XHRjb21tYW5kLFxuXHRcdFx0ZXNjYXBlZENvbW1hbmQsXG5cdFx0XHRwYXJzZWQsXG5cdFx0XHR0aW1lZE91dDogZmFsc2UsXG5cdFx0XHRpc0NhbmNlbGVkOiBmYWxzZSxcblx0XHRcdGtpbGxlZDogZmFsc2Vcblx0XHR9KSk7XG5cdFx0cmV0dXJuIG1lcmdlUHJvbWlzZShkdW1teVNwYXduZWQsIGVycm9yUHJvbWlzZSk7XG5cdH1cblxuXHRjb25zdCBzcGF3bmVkUHJvbWlzZSA9IGdldFNwYXduZWRQcm9taXNlKHNwYXduZWQpO1xuXHRjb25zdCB0aW1lZFByb21pc2UgPSBzZXR1cFRpbWVvdXQoc3Bhd25lZCwgcGFyc2VkLm9wdGlvbnMsIHNwYXduZWRQcm9taXNlKTtcblx0Y29uc3QgcHJvY2Vzc0RvbmUgPSBzZXRFeGl0SGFuZGxlcihzcGF3bmVkLCBwYXJzZWQub3B0aW9ucywgdGltZWRQcm9taXNlKTtcblxuXHRjb25zdCBjb250ZXh0ID0ge2lzQ2FuY2VsZWQ6IGZhbHNlfTtcblxuXHRzcGF3bmVkLmtpbGwgPSBzcGF3bmVkS2lsbC5iaW5kKG51bGwsIHNwYXduZWQua2lsbC5iaW5kKHNwYXduZWQpKTtcblx0c3Bhd25lZC5jYW5jZWwgPSBzcGF3bmVkQ2FuY2VsLmJpbmQobnVsbCwgc3Bhd25lZCwgY29udGV4dCk7XG5cblx0Y29uc3QgaGFuZGxlUHJvbWlzZSA9IGFzeW5jICgpID0+IHtcblx0XHRjb25zdCBbe2Vycm9yLCBleGl0Q29kZSwgc2lnbmFsLCB0aW1lZE91dH0sIHN0ZG91dFJlc3VsdCwgc3RkZXJyUmVzdWx0LCBhbGxSZXN1bHRdID0gYXdhaXQgZ2V0U3Bhd25lZFJlc3VsdChzcGF3bmVkLCBwYXJzZWQub3B0aW9ucywgcHJvY2Vzc0RvbmUpO1xuXHRcdGNvbnN0IHN0ZG91dCA9IGhhbmRsZU91dHB1dChwYXJzZWQub3B0aW9ucywgc3Rkb3V0UmVzdWx0KTtcblx0XHRjb25zdCBzdGRlcnIgPSBoYW5kbGVPdXRwdXQocGFyc2VkLm9wdGlvbnMsIHN0ZGVyclJlc3VsdCk7XG5cdFx0Y29uc3QgYWxsID0gaGFuZGxlT3V0cHV0KHBhcnNlZC5vcHRpb25zLCBhbGxSZXN1bHQpO1xuXG5cdFx0aWYgKGVycm9yIHx8IGV4aXRDb2RlICE9PSAwIHx8IHNpZ25hbCAhPT0gbnVsbCkge1xuXHRcdFx0Y29uc3QgcmV0dXJuZWRFcnJvciA9IG1ha2VFcnJvcih7XG5cdFx0XHRcdGVycm9yLFxuXHRcdFx0XHRleGl0Q29kZSxcblx0XHRcdFx0c2lnbmFsLFxuXHRcdFx0XHRzdGRvdXQsXG5cdFx0XHRcdHN0ZGVycixcblx0XHRcdFx0YWxsLFxuXHRcdFx0XHRjb21tYW5kLFxuXHRcdFx0XHRlc2NhcGVkQ29tbWFuZCxcblx0XHRcdFx0cGFyc2VkLFxuXHRcdFx0XHR0aW1lZE91dCxcblx0XHRcdFx0aXNDYW5jZWxlZDogY29udGV4dC5pc0NhbmNlbGVkLFxuXHRcdFx0XHRraWxsZWQ6IHNwYXduZWQua2lsbGVkXG5cdFx0XHR9KTtcblxuXHRcdFx0aWYgKCFwYXJzZWQub3B0aW9ucy5yZWplY3QpIHtcblx0XHRcdFx0cmV0dXJuIHJldHVybmVkRXJyb3I7XG5cdFx0XHR9XG5cblx0XHRcdHRocm93IHJldHVybmVkRXJyb3I7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHtcblx0XHRcdGNvbW1hbmQsXG5cdFx0XHRlc2NhcGVkQ29tbWFuZCxcblx0XHRcdGV4aXRDb2RlOiAwLFxuXHRcdFx0c3Rkb3V0LFxuXHRcdFx0c3RkZXJyLFxuXHRcdFx0YWxsLFxuXHRcdFx0ZmFpbGVkOiBmYWxzZSxcblx0XHRcdHRpbWVkT3V0OiBmYWxzZSxcblx0XHRcdGlzQ2FuY2VsZWQ6IGZhbHNlLFxuXHRcdFx0a2lsbGVkOiBmYWxzZVxuXHRcdH07XG5cdH07XG5cblx0Y29uc3QgaGFuZGxlUHJvbWlzZU9uY2UgPSBvbmV0aW1lKGhhbmRsZVByb21pc2UpO1xuXG5cdGhhbmRsZUlucHV0KHNwYXduZWQsIHBhcnNlZC5vcHRpb25zLmlucHV0KTtcblxuXHRzcGF3bmVkLmFsbCA9IG1ha2VBbGxTdHJlYW0oc3Bhd25lZCwgcGFyc2VkLm9wdGlvbnMpO1xuXG5cdHJldHVybiBtZXJnZVByb21pc2Uoc3Bhd25lZCwgaGFuZGxlUHJvbWlzZU9uY2UpO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBleGVjYTtcblxubW9kdWxlLmV4cG9ydHMuc3luYyA9IChmaWxlLCBhcmdzLCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IHBhcnNlZCA9IGhhbmRsZUFyZ3VtZW50cyhmaWxlLCBhcmdzLCBvcHRpb25zKTtcblx0Y29uc3QgY29tbWFuZCA9IGpvaW5Db21tYW5kKGZpbGUsIGFyZ3MpO1xuXHRjb25zdCBlc2NhcGVkQ29tbWFuZCA9IGdldEVzY2FwZWRDb21tYW5kKGZpbGUsIGFyZ3MpO1xuXG5cdHZhbGlkYXRlSW5wdXRTeW5jKHBhcnNlZC5vcHRpb25zKTtcblxuXHRsZXQgcmVzdWx0O1xuXHR0cnkge1xuXHRcdHJlc3VsdCA9IGNoaWxkUHJvY2Vzcy5zcGF3blN5bmMocGFyc2VkLmZpbGUsIHBhcnNlZC5hcmdzLCBwYXJzZWQub3B0aW9ucyk7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0dGhyb3cgbWFrZUVycm9yKHtcblx0XHRcdGVycm9yLFxuXHRcdFx0c3Rkb3V0OiAnJyxcblx0XHRcdHN0ZGVycjogJycsXG5cdFx0XHRhbGw6ICcnLFxuXHRcdFx0Y29tbWFuZCxcblx0XHRcdGVzY2FwZWRDb21tYW5kLFxuXHRcdFx0cGFyc2VkLFxuXHRcdFx0dGltZWRPdXQ6IGZhbHNlLFxuXHRcdFx0aXNDYW5jZWxlZDogZmFsc2UsXG5cdFx0XHRraWxsZWQ6IGZhbHNlXG5cdFx0fSk7XG5cdH1cblxuXHRjb25zdCBzdGRvdXQgPSBoYW5kbGVPdXRwdXQocGFyc2VkLm9wdGlvbnMsIHJlc3VsdC5zdGRvdXQsIHJlc3VsdC5lcnJvcik7XG5cdGNvbnN0IHN0ZGVyciA9IGhhbmRsZU91dHB1dChwYXJzZWQub3B0aW9ucywgcmVzdWx0LnN0ZGVyciwgcmVzdWx0LmVycm9yKTtcblxuXHRpZiAocmVzdWx0LmVycm9yIHx8IHJlc3VsdC5zdGF0dXMgIT09IDAgfHwgcmVzdWx0LnNpZ25hbCAhPT0gbnVsbCkge1xuXHRcdGNvbnN0IGVycm9yID0gbWFrZUVycm9yKHtcblx0XHRcdHN0ZG91dCxcblx0XHRcdHN0ZGVycixcblx0XHRcdGVycm9yOiByZXN1bHQuZXJyb3IsXG5cdFx0XHRzaWduYWw6IHJlc3VsdC5zaWduYWwsXG5cdFx0XHRleGl0Q29kZTogcmVzdWx0LnN0YXR1cyxcblx0XHRcdGNvbW1hbmQsXG5cdFx0XHRlc2NhcGVkQ29tbWFuZCxcblx0XHRcdHBhcnNlZCxcblx0XHRcdHRpbWVkT3V0OiByZXN1bHQuZXJyb3IgJiYgcmVzdWx0LmVycm9yLmNvZGUgPT09ICdFVElNRURPVVQnLFxuXHRcdFx0aXNDYW5jZWxlZDogZmFsc2UsXG5cdFx0XHRraWxsZWQ6IHJlc3VsdC5zaWduYWwgIT09IG51bGxcblx0XHR9KTtcblxuXHRcdGlmICghcGFyc2VkLm9wdGlvbnMucmVqZWN0KSB7XG5cdFx0XHRyZXR1cm4gZXJyb3I7XG5cdFx0fVxuXG5cdFx0dGhyb3cgZXJyb3I7XG5cdH1cblxuXHRyZXR1cm4ge1xuXHRcdGNvbW1hbmQsXG5cdFx0ZXNjYXBlZENvbW1hbmQsXG5cdFx0ZXhpdENvZGU6IDAsXG5cdFx0c3Rkb3V0LFxuXHRcdHN0ZGVycixcblx0XHRmYWlsZWQ6IGZhbHNlLFxuXHRcdHRpbWVkT3V0OiBmYWxzZSxcblx0XHRpc0NhbmNlbGVkOiBmYWxzZSxcblx0XHRraWxsZWQ6IGZhbHNlXG5cdH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cy5jb21tYW5kID0gKGNvbW1hbmQsIG9wdGlvbnMpID0+IHtcblx0Y29uc3QgW2ZpbGUsIC4uLmFyZ3NdID0gcGFyc2VDb21tYW5kKGNvbW1hbmQpO1xuXHRyZXR1cm4gZXhlY2EoZmlsZSwgYXJncywgb3B0aW9ucyk7XG59O1xuXG5tb2R1bGUuZXhwb3J0cy5jb21tYW5kU3luYyA9IChjb21tYW5kLCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IFtmaWxlLCAuLi5hcmdzXSA9IHBhcnNlQ29tbWFuZChjb21tYW5kKTtcblx0cmV0dXJuIGV4ZWNhLnN5bmMoZmlsZSwgYXJncywgb3B0aW9ucyk7XG59O1xuXG5tb2R1bGUuZXhwb3J0cy5ub2RlID0gKHNjcmlwdFBhdGgsIGFyZ3MsIG9wdGlvbnMgPSB7fSkgPT4ge1xuXHRpZiAoYXJncyAmJiAhQXJyYXkuaXNBcnJheShhcmdzKSAmJiB0eXBlb2YgYXJncyA9PT0gJ29iamVjdCcpIHtcblx0XHRvcHRpb25zID0gYXJncztcblx0XHRhcmdzID0gW107XG5cdH1cblxuXHRjb25zdCBzdGRpbyA9IG5vcm1hbGl6ZVN0ZGlvLm5vZGUob3B0aW9ucyk7XG5cdGNvbnN0IGRlZmF1bHRFeGVjQXJndiA9IHByb2Nlc3MuZXhlY0FyZ3YuZmlsdGVyKGFyZyA9PiAhYXJnLnN0YXJ0c1dpdGgoJy0taW5zcGVjdCcpKTtcblxuXHRjb25zdCB7XG5cdFx0bm9kZVBhdGggPSBwcm9jZXNzLmV4ZWNQYXRoLFxuXHRcdG5vZGVPcHRpb25zID0gZGVmYXVsdEV4ZWNBcmd2XG5cdH0gPSBvcHRpb25zO1xuXG5cdHJldHVybiBleGVjYShcblx0XHRub2RlUGF0aCxcblx0XHRbXG5cdFx0XHQuLi5ub2RlT3B0aW9ucyxcblx0XHRcdHNjcmlwdFBhdGgsXG5cdFx0XHQuLi4oQXJyYXkuaXNBcnJheShhcmdzKSA/IGFyZ3MgOiBbXSlcblx0XHRdLFxuXHRcdHtcblx0XHRcdC4uLm9wdGlvbnMsXG5cdFx0XHRzdGRpbjogdW5kZWZpbmVkLFxuXHRcdFx0c3Rkb3V0OiB1bmRlZmluZWQsXG5cdFx0XHRzdGRlcnI6IHVuZGVmaW5lZCxcblx0XHRcdHN0ZGlvLFxuXHRcdFx0c2hlbGw6IGZhbHNlXG5cdFx0fVxuXHQpO1xufTtcbiIsICJpbXBvcnQgcGF0aCBmcm9tICdub2RlOnBhdGgnO1xuXG4vKipcbiAqIFByZXBlbmRzIHBhdGggZW50cmllcyB3aGlsZSBwcmVzZXJ2aW5nIGV4aXN0aW5nIGVudHJpZXMgYW5kIG9yZGVyLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcHJlcGVuZFBhdGhFbnRyaWVzKFxuICBwYXRoVmFsdWU6IHN0cmluZyxcbiAgZGlyZWN0b3JpZXM6IHN0cmluZ1tdXG4pOiBzdHJpbmcge1xuICBjb25zdCBwYXRoUGFydHMgPSBwYXRoVmFsdWUuc3BsaXQocGF0aC5kZWxpbWl0ZXIpLmZpbHRlcihCb29sZWFuKTtcbiAgY29uc3QgcHJlcGVuZGVkOiBzdHJpbmdbXSA9IFtdO1xuXG4gIGZvciAoY29uc3QgZGlyZWN0b3J5IG9mIGRpcmVjdG9yaWVzKSB7XG4gICAgaWYgKCFwYXRoUGFydHMuaW5jbHVkZXMoZGlyZWN0b3J5KSAmJiAhcHJlcGVuZGVkLmluY2x1ZGVzKGRpcmVjdG9yeSkpIHtcbiAgICAgIHByZXBlbmRlZC5wdXNoKGRpcmVjdG9yeSk7XG4gICAgfVxuICB9XG5cbiAgaWYgKHByZXBlbmRlZC5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4gcGF0aFZhbHVlO1xuICB9XG5cbiAgcmV0dXJuIHBhdGhWYWx1ZSA9PT0gJycgfHwgcGF0aFZhbHVlID09PSBwYXRoLmRlbGltaXRlclxuICAgID8gYCR7cHJlcGVuZGVkLmpvaW4ocGF0aC5kZWxpbWl0ZXIpfSR7cGF0aFZhbHVlfWBcbiAgICA6IFsuLi5wcmVwZW5kZWQsIHBhdGhWYWx1ZV0uam9pbihwYXRoLmRlbGltaXRlcik7XG59XG5cbi8qKlxuICogU3BsaXRzIGEgUEFUSCB2YWx1ZSBpbnRvIG5vbi1lbXB0eSBkaXJlY3RvcnkgZW50cmllcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNwbGl0UGF0aChwYXRoVmFsdWU6IHN0cmluZyk6IHN0cmluZ1tdIHtcbiAgcmV0dXJuIHBhdGhWYWx1ZS5zcGxpdChwYXRoLmRlbGltaXRlcikuZmlsdGVyKEJvb2xlYW4pO1xufVxuXG4vKipcbiAqIFJlYWRzIFBBVEggZnJvbSBhbiBlbnZpcm9ubWVudCBvYmplY3Qgd2l0aCBXaW5kb3dzIGNhc2luZyBjb21wYXRpYmlsaXR5LlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0RW52UGF0aChlbnY6IE5vZGVKUy5Qcm9jZXNzRW52ID0gcHJvY2Vzcy5lbnYpOiBzdHJpbmcge1xuICBpZiAocHJvY2Vzcy5wbGF0Zm9ybSAhPT0gJ3dpbjMyJykge1xuICAgIHJldHVybiBlbnYuUEFUSCA/PyAnJztcbiAgfVxuXG4gIGNvbnN0IHBhdGhLZXlzID0gT2JqZWN0LmtleXMoZW52KS5maWx0ZXIoa2V5ID0+IGtleS50b0xvd2VyQ2FzZSgpID09PSAncGF0aCcpO1xuXG4gIGZvciAobGV0IGluZGV4ID0gcGF0aEtleXMubGVuZ3RoIC0gMTsgaW5kZXggPj0gMDsgaW5kZXgtLSkge1xuICAgIGNvbnN0IHZhbHVlID0gZW52W3BhdGhLZXlzW2luZGV4XV07XG4gICAgaWYgKHZhbHVlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHJldHVybiB2YWx1ZTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gJyc7XG59XG5cbi8qKlxuICogV3JpdGVzIFBBVEggdG8gYW4gZW52aXJvbm1lbnQgb2JqZWN0IHdpdGggbm9ybWFsaXplZCBXaW5kb3dzIGNhc2luZy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldEVudlBhdGgoXG4gIGVudjogTm9kZUpTLlByb2Nlc3NFbnYgPSBwcm9jZXNzLmVudixcbiAgcGF0aFZhbHVlOiBzdHJpbmdcbik6IE5vZGVKUy5Qcm9jZXNzRW52IHtcbiAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09ICd3aW4zMicpIHtcbiAgICByZXR1cm4ge1xuICAgICAgLi4uZW52LFxuICAgICAgUEFUSDogcGF0aFZhbHVlLFxuICAgIH07XG4gIH1cblxuICBjb25zdCBub3JtYWxpemVkRW52ID0geyAuLi5lbnYgfTtcblxuICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhub3JtYWxpemVkRW52KSkge1xuICAgIGlmIChrZXkgIT09ICdQQVRIJyAmJiBrZXkudG9Mb3dlckNhc2UoKSA9PT0gJ3BhdGgnKSB7XG4gICAgICBkZWxldGUgbm9ybWFsaXplZEVudltrZXldO1xuICAgIH1cbiAgfVxuXG4gIG5vcm1hbGl6ZWRFbnYuUEFUSCA9IHBhdGhWYWx1ZTtcbiAgcmV0dXJuIG5vcm1hbGl6ZWRFbnY7XG59XG4iLCAiLyoqXG4gKiBDb252ZXJ0cyBhbnkgdGhyb3duIHZhbHVlIGludG8gYSBtZXNzYWdlIHN1aXRhYmxlIGZvciBkaWFnbm9zdGljcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEVycm9yTWVzc2FnZShlcnJvcjogdW5rbm93bik6IHN0cmluZyB7XG4gIGlmIChlcnJvciBpbnN0YW5jZW9mIEVycm9yKSB7XG4gICAgcmV0dXJuIGVycm9yLm1lc3NhZ2U7XG4gIH1cblxuICByZXR1cm4gU3RyaW5nKGVycm9yKTtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHdoZXRoZXIgYSBmaWxlc3lzdGVtIGVycm9yIG1lYW5zIHRoZSByZXF1ZXN0ZWQgcGF0aCBpcyBhYnNlbnQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc01pc3NpbmdQYXRoRXJyb3IoZXJyb3I6IHVua25vd24pOiBib29sZWFuIHtcbiAgcmV0dXJuIChcbiAgICB0eXBlb2YgZXJyb3IgPT09ICdvYmplY3QnICYmXG4gICAgZXJyb3IgIT09IG51bGwgJiZcbiAgICAnY29kZScgaW4gZXJyb3IgJiZcbiAgICAoZXJyb3IuY29kZSA9PT0gJ0VOT0VOVCcgfHwgZXJyb3IuY29kZSA9PT0gJ0VOT1RESVInKVxuICApO1xufVxuIiwgImltcG9ydCB0eXBlIHsgU3RhdHMgfSBmcm9tICdub2RlOmZzJztcbmltcG9ydCB7IHJlYWxwYXRoLCBzdGF0IH0gZnJvbSAnbm9kZTpmcy9wcm9taXNlcyc7XG5pbXBvcnQgcGF0aCBmcm9tICdub2RlOnBhdGgnO1xuaW1wb3J0IHsgZ2V0RXJyb3JNZXNzYWdlLCBpc01pc3NpbmdQYXRoRXJyb3IgfSBmcm9tICcuL2VycnV0aWxzJztcblxuLyoqXG4gKiBSZXN1bHQgb2YgcmVhZGluZyBmaWxlc3lzdGVtIG1ldGFkYXRhIGZvciBhIHBhdGggdGhhdCBtYXkgbm90IGV4aXN0LlxuICovXG50eXBlIE1heWJlU3RhdHNSZXN1bHQgPVxuICB8IHsgc3RhdHM6IFN0YXRzIH1cbiAgfCB7IG1pc3Npbmc6IHRydWUgfVxuICB8IHsgcmVhc29uOiBzdHJpbmcgfTtcblxuLyoqXG4gKiBSZXNvbHZlcyBhIHBhdGggdGhyb3VnaCBzeW1saW5rcywgZmFsbGluZyBiYWNrIHRvIHRoZSBvcmlnaW5hbCBwYXRoIG9uIG1pc3MuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRDYW5vbmljYWxQYXRoKGZpbGVQYXRoOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZz4ge1xuICB0cnkge1xuICAgIHJldHVybiBhd2FpdCByZWFscGF0aChmaWxlUGF0aCk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmaWxlUGF0aDtcbiAgfVxufVxuXG4vKipcbiAqIFJldHVybnMgdGhlIGluY2x1c2l2ZSBkaXJlY3RvcnkgY2hhaW4gZnJvbSBgcGFyZW50YCB0byBgY2hpbGRgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0RGlyZWN0b3JpZXNCZXR3ZWVuKHBhcmVudDogc3RyaW5nLCBjaGlsZDogc3RyaW5nKTogc3RyaW5nW10ge1xuICBjb25zdCBkaXJlY3RvcmllcyA9IFtdO1xuICBsZXQgY3VycmVudCA9IHBhdGgucmVzb2x2ZShjaGlsZCk7XG4gIGNvbnN0IHJlc29sdmVkUGFyZW50ID0gcGF0aC5yZXNvbHZlKHBhcmVudCk7XG5cbiAgd2hpbGUgKHRydWUpIHtcbiAgICBkaXJlY3Rvcmllcy5wdXNoKGN1cnJlbnQpO1xuXG4gICAgaWYgKGN1cnJlbnQgPT09IHJlc29sdmVkUGFyZW50KSB7XG4gICAgICByZXR1cm4gZGlyZWN0b3JpZXMucmV2ZXJzZSgpO1xuICAgIH1cblxuICAgIGNvbnN0IG5leHQgPSBwYXRoLmRpcm5hbWUoY3VycmVudCk7XG4gICAgaWYgKG5leHQgPT09IGN1cnJlbnQpIHtcbiAgICAgIHJldHVybiBbXTtcbiAgICB9XG5cbiAgICBjdXJyZW50ID0gbmV4dDtcbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHN0YXQgbWV0YWRhdGEgd2hpbGUgZGlzdGluZ3Vpc2hpbmcgYWJzZW50IHBhdGhzIGZyb20gaW5zcGVjdGlvbiBlcnJvcnMuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzdGF0SWZFeGlzdHMoXG4gIGZpbGVQYXRoOiBzdHJpbmdcbik6IFByb21pc2U8TWF5YmVTdGF0c1Jlc3VsdD4ge1xuICB0cnkge1xuICAgIHJldHVybiB7IHN0YXRzOiBhd2FpdCBzdGF0KGZpbGVQYXRoKSB9O1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGlmIChpc01pc3NpbmdQYXRoRXJyb3IoZXJyb3IpKSB7XG4gICAgICByZXR1cm4geyBtaXNzaW5nOiB0cnVlIH07XG4gICAgfVxuXG4gICAgcmV0dXJuIHsgcmVhc29uOiBgY291bGQgbm90IGluc3BlY3Q6ICR7Z2V0RXJyb3JNZXNzYWdlKGVycm9yKX1gIH07XG4gIH1cbn1cblxuLyoqXG4gKiBSZXR1cm5zIHdoZXRoZXIgYSByZXNvbHZlZCBleGVjdXRhYmxlIHNob3VsZCBiZSBpbnZva2VkIHRocm91Z2ggTm9kZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzTm9kZVNjcmlwdChmaWxlUGF0aDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiBbJy5qcycsICcuY2pzJywgJy5tanMnXS5pbmNsdWRlcyhwYXRoLmV4dG5hbWUoZmlsZVBhdGgpKTtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHdoZXRoZXIgYGNoaWxkYCBpcyBlcXVhbCB0byBvciBuZXN0ZWQgYmVsb3cgYHBhcmVudGAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc1N1YnBhdGgocGFyZW50OiBzdHJpbmcsIGNoaWxkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgY29uc3QgcmVsYXRpdmVQYXRoID0gcGF0aC5yZWxhdGl2ZShwYXJlbnQsIGNoaWxkKTtcblxuICByZXR1cm4gKFxuICAgIHJlbGF0aXZlUGF0aCA9PT0gJycgfHxcbiAgICAocmVsYXRpdmVQYXRoICE9PSAnJyAmJlxuICAgICAgIXJlbGF0aXZlUGF0aC5zdGFydHNXaXRoKCcuLicpICYmXG4gICAgICAhcGF0aC5pc0Fic29sdXRlKHJlbGF0aXZlUGF0aCkpXG4gICk7XG59XG5cbi8qKlxuICogU3RyaXBzIFdpbmRvd3MgZXhlY3V0YWJsZSBleHRlbnNpb25zIGJlZm9yZSBtYXRjaGluZyBwYWNrYWdlIGJpbiBuYW1lcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldENvbW1hbmRCYXNlKGNvbW1hbmQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGV4dGVuc2lvbiA9IHBhdGguZXh0bmFtZShjb21tYW5kKS50b0xvd2VyQ2FzZSgpO1xuXG4gIGlmIChwcm9jZXNzLnBsYXRmb3JtID09PSAnd2luMzInICYmIFsnLmNtZCcsICcuZXhlJ10uaW5jbHVkZXMoZXh0ZW5zaW9uKSkge1xuICAgIHJldHVybiBwYXRoLmJhc2VuYW1lKGNvbW1hbmQsIGV4dGVuc2lvbik7XG4gIH1cblxuICByZXR1cm4gcGF0aC5iYXNlbmFtZShjb21tYW5kKTtcbn1cbiIsICJpbXBvcnQgeyBzdGF0IH0gZnJvbSAnbm9kZTpmcy9wcm9taXNlcyc7XG5pbXBvcnQgcGF0aCBmcm9tICdub2RlOnBhdGgnO1xuaW1wb3J0IHsgZ2V0RXJyb3JNZXNzYWdlIH0gZnJvbSAnLi9lcnJ1dGlscyc7XG5pbXBvcnQgeyBnZXREaXJlY3Rvcmllc0JldHdlZW4sIHN0YXRJZkV4aXN0cyB9IGZyb20gJy4vZnN1dGlscyc7XG5cbi8qKlxuICogRXhwbGFpbnMgd2h5IGEgYG5vZGVfbW9kdWxlc2AgZGlyZWN0b3J5IHNob3VsZCBiZSBza2lwcGVkLCBvciBgbnVsbGAgaWYgc2FmZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFNraXBwZWROb2RlTW9kdWxlc1JlYXNvbihcbiAgbm9kZU1vZHVsZXNEaXJlY3Rvcnk6IHN0cmluZyxcbiAgcGFyZW50RGlyZWN0b3JpZXM/OiBzdHJpbmdbXVxuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IHBhcmVudERpcmVjdG9yeSA9IHBhdGguZGlybmFtZShub2RlTW9kdWxlc0RpcmVjdG9yeSk7XG4gIHBhcmVudERpcmVjdG9yaWVzID8/PSBbcGFyZW50RGlyZWN0b3J5XTtcblxuICBmb3IgKGNvbnN0IGRpcmVjdG9yeSBvZiBwYXJlbnREaXJlY3Rvcmllcykge1xuICAgIGxldCB1bnNhZmVQYXJlbnRSZWFzb246IHN0cmluZyB8IG51bGw7XG5cbiAgICB0cnkge1xuICAgICAgdW5zYWZlUGFyZW50UmVhc29uID0gYXdhaXQgZ2V0VW5zYWZlRGlyZWN0b3J5UmVhc29uKGRpcmVjdG9yeSk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHVuc2FmZVBhcmVudFJlYXNvbiA9IGBjb3VsZCBub3QgaW5zcGVjdDogJHtnZXRFcnJvck1lc3NhZ2UoZXJyb3IpfWA7XG4gICAgfVxuXG4gICAgaWYgKHVuc2FmZVBhcmVudFJlYXNvbikge1xuICAgICAgcmV0dXJuIGAke2RpcmVjdG9yeX0gaXMgJHt1bnNhZmVQYXJlbnRSZWFzb259YDtcbiAgICB9XG4gIH1cblxuICBjb25zdCByZXN1bHQgPSBhd2FpdCBzdGF0SWZFeGlzdHMobm9kZU1vZHVsZXNEaXJlY3RvcnkpO1xuXG4gIGlmICgnbWlzc2luZycgaW4gcmVzdWx0KSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBpZiAoJ3JlYXNvbicgaW4gcmVzdWx0KSB7XG4gICAgcmV0dXJuIHJlc3VsdC5yZWFzb247XG4gIH1cblxuICBpZiAoIXJlc3VsdC5zdGF0cy5pc0RpcmVjdG9yeSgpKSB7XG4gICAgcmV0dXJuICdub3QgYSBkaXJlY3RvcnknO1xuICB9XG5cbiAgY29uc3QgdW5zYWZlTm9kZU1vZHVsZXNSZWFzb24gPSBnZXRVbnNhZmVTdGF0c1JlYXNvbihyZXN1bHQuc3RhdHMpO1xuXG4gIGlmICh1bnNhZmVOb2RlTW9kdWxlc1JlYXNvbikge1xuICAgIHJldHVybiB1bnNhZmVOb2RlTW9kdWxlc1JlYXNvbjtcbiAgfVxuXG4gIHJldHVybiBhd2FpdCBnZXRTa2lwcGVkTG9jYWxCaW5EaXJlY3RvcnlSZWFzb24oXG4gICAgcGF0aC5qb2luKG5vZGVNb2R1bGVzRGlyZWN0b3J5LCAnLmJpbicpXG4gICk7XG59XG5cbi8qKlxuICogRXhwbGFpbnMgd2h5IGEgYC5iaW5gIGRpcmVjdG9yeSBzaG91bGQgYmUgc2tpcHBlZCwgb3IgYG51bGxgIGlmIHNhZmUuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldFNraXBwZWRMb2NhbEJpbkRpcmVjdG9yeVJlYXNvbihcbiAgbG9jYWxCaW5EaXJlY3Rvcnk6IHN0cmluZ1xuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHN0YXRJZkV4aXN0cyhsb2NhbEJpbkRpcmVjdG9yeSk7XG5cbiAgaWYgKCdtaXNzaW5nJyBpbiByZXN1bHQpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGlmICgncmVhc29uJyBpbiByZXN1bHQpIHtcbiAgICByZXR1cm4gYCR7bG9jYWxCaW5EaXJlY3Rvcnl9ICR7cmVzdWx0LnJlYXNvbn1gO1xuICB9XG5cbiAgaWYgKCFyZXN1bHQuc3RhdHMuaXNEaXJlY3RvcnkoKSkge1xuICAgIHJldHVybiBgJHtsb2NhbEJpbkRpcmVjdG9yeX0gaXMgbm90IGEgZGlyZWN0b3J5YDtcbiAgfVxuXG4gIGNvbnN0IHVuc2FmZUxvY2FsQmluUmVhc29uID0gZ2V0VW5zYWZlU3RhdHNSZWFzb24ocmVzdWx0LnN0YXRzKTtcblxuICByZXR1cm4gdW5zYWZlTG9jYWxCaW5SZWFzb25cbiAgICA/IGAke2xvY2FsQmluRGlyZWN0b3J5fSBpcyAke3Vuc2FmZUxvY2FsQmluUmVhc29ufWBcbiAgICA6IG51bGw7XG59XG5cbi8qKlxuICogVmFsaWRhdGVzIHBhY2thZ2UgYW5kIGZpbGUgcGF0aHMgZm9yIGEgZGVjbGFyZWQgcGFja2FnZSBiaW4gdGFyZ2V0LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0VW5zYWZlUGFja2FnZUJpblJlYXNvbihcbiAgbm9kZU1vZHVsZXNEaXJlY3Rvcnk6IHN0cmluZyxcbiAgcGFja2FnZURpcmVjdG9yeTogc3RyaW5nLFxuICBiaW5QYXRoOiBzdHJpbmdcbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBjb25zdCB1bnNhZmVQYWNrYWdlRGlyZWN0b3J5UmVhc29uID0gYXdhaXQgZ2V0VW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbihcbiAgICBub2RlTW9kdWxlc0RpcmVjdG9yeSxcbiAgICBwYWNrYWdlRGlyZWN0b3J5XG4gICk7XG5cbiAgaWYgKHVuc2FmZVBhY2thZ2VEaXJlY3RvcnlSZWFzb24pIHtcbiAgICByZXR1cm4gdW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbjtcbiAgfVxuXG4gIHJldHVybiBhd2FpdCBnZXRVbnNhZmVQYWNrYWdlRmlsZVJlYXNvbihwYWNrYWdlRGlyZWN0b3J5LCBiaW5QYXRoKTtcbn1cblxuLyoqXG4gKiBWYWxpZGF0ZXMgdGhhdCBlYWNoIHBhY2thZ2UgZGlyZWN0b3J5IHNlZ21lbnQgaXMgc2FmZSBhbmQgdW5kZXIgbm9kZV9tb2R1bGVzLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0VW5zYWZlUGFja2FnZURpcmVjdG9yeVJlYXNvbihcbiAgbm9kZU1vZHVsZXNEaXJlY3Rvcnk6IHN0cmluZyxcbiAgcGFja2FnZURpcmVjdG9yeTogc3RyaW5nXG4pOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgY29uc3QgZGlyZWN0b3JpZXNUb0NoZWNrID0gZ2V0RGlyZWN0b3JpZXNCZXR3ZWVuKFxuICAgIG5vZGVNb2R1bGVzRGlyZWN0b3J5LFxuICAgIHBhY2thZ2VEaXJlY3RvcnlcbiAgKTtcblxuICBpZiAoZGlyZWN0b3JpZXNUb0NoZWNrLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiBgJHtwYWNrYWdlRGlyZWN0b3J5fSByZXNvbHZlcyBvdXRzaWRlIGxvY2FsIG5vZGVfbW9kdWxlc2A7XG4gIH1cblxuICBmb3IgKGNvbnN0IGRpcmVjdG9yeSBvZiBkaXJlY3Rvcmllc1RvQ2hlY2spIHtcbiAgICBjb25zdCByZWFzb24gPSBhd2FpdCBnZXRVbnNhZmVEaXJlY3RvcnlSZWFzb24oZGlyZWN0b3J5KTtcblxuICAgIGlmIChyZWFzb24pIHtcbiAgICAgIHJldHVybiBgJHtkaXJlY3Rvcnl9IGlzICR7cmVhc29ufWA7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG5cbi8qKlxuICogVmFsaWRhdGVzIHRoYXQgcGFja2FnZSBmaWxlIGFuY2VzdG9ycyBhbmQgdGhlIGZpbGUgaXRzZWxmIGFyZSBzYWZlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0VW5zYWZlUGFja2FnZUZpbGVSZWFzb24oXG4gIHBhY2thZ2VEaXJlY3Rvcnk6IHN0cmluZyxcbiAgZmlsZVBhdGg6IHN0cmluZ1xuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IGRpcmVjdG9yaWVzVG9DaGVjayA9IGdldERpcmVjdG9yaWVzQmV0d2VlbihcbiAgICBwYWNrYWdlRGlyZWN0b3J5LFxuICAgIHBhdGguZGlybmFtZShmaWxlUGF0aClcbiAgKTtcblxuICBpZiAoZGlyZWN0b3JpZXNUb0NoZWNrLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiBgJHtmaWxlUGF0aH0gcmVzb2x2ZXMgb3V0c2lkZSBwYWNrYWdlYDtcbiAgfVxuXG4gIGZvciAoY29uc3QgZGlyZWN0b3J5IG9mIGRpcmVjdG9yaWVzVG9DaGVjaykge1xuICAgIGNvbnN0IHJlYXNvbiA9IGF3YWl0IGdldFVuc2FmZURpcmVjdG9yeVJlYXNvbihkaXJlY3RvcnkpO1xuXG4gICAgaWYgKHJlYXNvbikge1xuICAgICAgcmV0dXJuIGAke2RpcmVjdG9yeX0gaXMgJHtyZWFzb259YDtcbiAgICB9XG4gIH1cblxuICBjb25zdCByZWFzb24gPSBhd2FpdCBnZXRVbnNhZmVGaWxlUmVhc29uKGZpbGVQYXRoKTtcblxuICByZXR1cm4gcmVhc29uID8gYCR7ZmlsZVBhdGh9IGlzICR7cmVhc29ufWAgOiBudWxsO1xufVxuXG4vKipcbiAqIFJlcG9ydHMgdW5zYWZlIG93bmVyc2hpcCBvciB3cml0ZSBwZXJtaXNzaW9ucyBmb3IgYSBkaXJlY3RvcnkgcGF0aC5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFVuc2FmZURpcmVjdG9yeVJlYXNvbihcbiAgZGlyZWN0b3J5OiBzdHJpbmdcbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBjb25zdCBzdGF0cyA9IGF3YWl0IHN0YXQoZGlyZWN0b3J5KTtcblxuICBpZiAoIXN0YXRzLmlzRGlyZWN0b3J5KCkpIHtcbiAgICByZXR1cm4gJ25vdCBhIGRpcmVjdG9yeSc7XG4gIH1cblxuICByZXR1cm4gZ2V0VW5zYWZlU3RhdHNSZWFzb24oc3RhdHMpO1xufVxuXG4vKipcbiAqIFJlcG9ydHMgdW5zYWZlIG93bmVyc2hpcCBvciB3cml0ZSBwZXJtaXNzaW9ucyBmb3IgYSBmaWxlIHBhdGguXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldFVuc2FmZUZpbGVSZWFzb24oZmlsZVBhdGg6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBjb25zdCBzdGF0cyA9IGF3YWl0IHN0YXQoZmlsZVBhdGgpO1xuXG4gIGlmICghc3RhdHMuaXNGaWxlKCkpIHtcbiAgICByZXR1cm4gJ25vdCBhIGZpbGUnO1xuICB9XG5cbiAgcmV0dXJuIGdldFVuc2FmZVN0YXRzUmVhc29uKHN0YXRzKTtcbn1cblxuLyoqXG4gKiBSZXBvcnRzIHVuc2FmZSBvd25lcnNoaXAgb3Igd3JpdGUgcGVybWlzc2lvbnMgZnJvbSBmaWxlc3lzdGVtIG1ldGFkYXRhLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0VW5zYWZlU3RhdHNSZWFzb24oc3RhdHM6IHtcbiAgbW9kZTogbnVtYmVyO1xuICB1aWQ6IG51bWJlcjtcbn0pOiBzdHJpbmcgfCBudWxsIHtcbiAgY29uc3QgZ2V0dWlkID0gcHJvY2Vzcy5nZXRldWlkID8/IHByb2Nlc3MuZ2V0dWlkO1xuXG4gIGlmICh0eXBlb2YgZ2V0dWlkICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBjb25zdCB1aWQgPSBnZXR1aWQoKTtcblxuICBpZiAoKHN0YXRzLm1vZGUgJiAwbzAyMikgIT09IDApIHtcbiAgICBpZiAoKHN0YXRzLm1vZGUgJiAwbzAwMikgIT09IDApIHtcbiAgICAgIHJldHVybiAnd29ybGQtd3JpdGFibGUnO1xuICAgIH1cblxuICAgIHJldHVybiAnZ3JvdXAtd3JpdGFibGUnO1xuICB9XG5cbiAgaWYgKHN0YXRzLnVpZCAhPT0gdWlkKSB7XG4gICAgcmV0dXJuIGBvd25lZCBieSB1aWQgJHtzdGF0cy51aWR9LCBjdXJyZW50IHVpZCBpcyAke3VpZH1gO1xuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG4iLCAiaW1wb3J0IHsgYWNjZXNzLCBjb25zdGFudHMsIHJlYWRGaWxlLCByZWFscGF0aCwgc3RhdCB9IGZyb20gJ25vZGU6ZnMvcHJvbWlzZXMnO1xuaW1wb3J0IHBhdGggZnJvbSAnbm9kZTpwYXRoJztcbmltcG9ydCB0eXBlIHtcbiAgTG9jYWxCaW5TZWFyY2hEaWFnbm9zdGljcyxcbiAgUmVzb2x1dGlvbkRpYWdub3N0aWNzLFxuICBTa2lwcGVkTm9kZU1vZHVsZXMsXG59IGZyb20gJy4vZGlhZ25vc3RpY3MnO1xuaW1wb3J0IHsgZ2V0RW52UGF0aCwgcHJlcGVuZFBhdGhFbnRyaWVzLCBzcGxpdFBhdGggfSBmcm9tICcuL2VudnBhdGgnO1xuaW1wb3J0IHsgZ2V0RXJyb3JNZXNzYWdlLCBpc01pc3NpbmdQYXRoRXJyb3IgfSBmcm9tICcuL2VycnV0aWxzJztcbmltcG9ydCB7XG4gIGdldENhbm9uaWNhbFBhdGgsXG4gIGdldENvbW1hbmRCYXNlLFxuICBnZXREaXJlY3Rvcmllc0JldHdlZW4sXG4gIGlzTm9kZVNjcmlwdCxcbiAgaXNTdWJwYXRoLFxufSBmcm9tICcuL2ZzdXRpbHMnO1xuaW1wb3J0IHtcbiAgZ2V0U2tpcHBlZE5vZGVNb2R1bGVzUmVhc29uLFxuICBnZXRVbnNhZmVQYWNrYWdlQmluUmVhc29uLFxuICBnZXRVbnNhZmVQYWNrYWdlRGlyZWN0b3J5UmVhc29uLFxuICBnZXRVbnNhZmVQYWNrYWdlRmlsZVJlYXNvbixcbn0gZnJvbSAnLi9zYWZldHknO1xuaW1wb3J0IHR5cGUgeyBGaW5kVmVyY2VsQ2xpT3B0aW9ucywgVmVyY2VsQ2xpSW52b2NhdGlvbiB9IGZyb20gJy4vdHlwZXMnO1xuXG4vKipcbiAqIFJlc29sdmVkIGV4ZWN1dGFibGUgcGF0aCBhbmQgc291cmNlIGJlZm9yZSBjb252ZXJzaW9uIHRvIGludm9jYXRpb24gYXJncy5cbiAqL1xuaW50ZXJmYWNlIFJlc29sdmVkQ29tbWFuZCB7XG4gIHJlYWxQYXRoOiBzdHJpbmc7XG4gIHNvdXJjZTogVmVyY2VsQ2xpSW52b2NhdGlvblsnc291cmNlJ107XG59XG5cbi8qKlxuICogSW50ZXJuYWwgcmVzdWx0IG9mIENMSSByZXNvbHV0aW9uLCBpbmNsdWRpbmcgc3VjY2Vzc2Z1bCBhbmQgbWlzc2luZyBsb29rdXBzLlxuICovXG50eXBlIFZlcmNlbENsaVJlc29sdXRpb24gPSBSZXNvbHZlZFZlcmNlbENsaUludm9jYXRpb24gfCBNaXNzaW5nVmVyY2VsQ2xpO1xuXG4vKipcbiAqIFN1Y2Nlc3NmdWwgQ0xJIGxvb2t1cCByZXN1bHQgd2l0aCBkaWFnbm9zdGljcyBwcmVzZXJ2ZWQgZm9yIGNhbGxlcnMgdXBzdHJlYW0uXG4gKi9cbmludGVyZmFjZSBSZXNvbHZlZFZlcmNlbENsaUludm9jYXRpb24gZXh0ZW5kcyBWZXJjZWxDbGlJbnZvY2F0aW9uIHtcbiAgZm91bmQ6IHRydWU7XG4gIGRpYWdub3N0aWNzOiBSZXNvbHV0aW9uRGlhZ25vc3RpY3M7XG59XG5cbi8qKlxuICogTWlzc2luZyBDTEkgbG9va3VwIHJlc3VsdCB3aXRoIGRpYWdub3N0aWNzIGV4cGxhaW5pbmcgc2tpcHBlZCBjYW5kaWRhdGVzLlxuICovXG5pbnRlcmZhY2UgTWlzc2luZ1ZlcmNlbENsaSB7XG4gIGZvdW5kOiBmYWxzZTtcbiAgZGlhZ25vc3RpY3M6IFJlc29sdXRpb25EaWFnbm9zdGljcztcbn1cblxuLyoqXG4gKiBUcnVzdGVkIGxvY2FsIGJpbiBkaXJlY3RvcmllcyBhbmQgdGhlIGRpYWdub3N0aWNzIGNvbGxlY3RlZCB3aGlsZSBmaW5kaW5nIHRoZW0uXG4gKi9cbmludGVyZmFjZSBMb2NhbEJpblNlYXJjaCB7XG4gIGRpcmVjdG9yaWVzOiBzdHJpbmdbXTtcbiAgZGlhZ25vc3RpY3M6IExvY2FsQmluU2VhcmNoRGlhZ25vc3RpY3M7XG59XG5cbi8qKlxuICogQW5jZXN0b3IgZGlyZWN0b3J5IHdhbGsgcmVzdWx0IGFuZCB0aGUgYm91bmRhcnkgdGhhdCBzdG9wcGVkIHRyYXZlcnNhbC5cbiAqL1xuaW50ZXJmYWNlIEFuY2VzdG9yRGlyZWN0b3J5U2VhcmNoIHtcbiAgZGlyZWN0b3JpZXM6IHN0cmluZ1tdO1xuICBzdG9wcGVkQXQ6IHN0cmluZztcbiAgc3RvcFJlYXNvbjogTG9jYWxCaW5TZWFyY2hEaWFnbm9zdGljc1snc3RvcFJlYXNvbiddO1xuICBtYXJrZXJQYXRoPzogc3RyaW5nO1xufVxuXG4vKipcbiAqIFByb2plY3Qgcm9vdCBtYXJrZXIgdXNlZCB0byBzdG9wIGxvY2FsIGJpbiB0cmF2ZXJzYWwuXG4gKi9cbmludGVyZmFjZSBQcm9qZWN0Um9vdE1hcmtlciB7XG4gIHBhdGg6IHN0cmluZztcbn1cblxuLyoqXG4gKiBSZXN1bHQgb2YgdmFsaWRhdGluZyB0aGUgYHZlcmNlbGAgcGFja2FnZSBiaW4gZGVjbGFyYXRpb24uXG4gKi9cbnR5cGUgTG9jYWxWZXJjZWxQYWNrYWdlQmluUmVzdWx0ID0geyBiaW5QYXRoOiBzdHJpbmcgfSB8IHsgcmVhc29uOiBzdHJpbmcgfTtcblxuLyoqXG4gKiBWZXJpZmllZCBsb2NhbCBwYWNrYWdlIG1ldGFkYXRhIG5lZWRlZCB0byByZXNvbHZlIHRoZSBkZWNsYXJlZCBiaW4uXG4gKi9cbmludGVyZmFjZSBMb2NhbFZlcmNlbFBhY2thZ2Uge1xuICByZWFsTm9kZU1vZHVsZXNEaXJlY3Rvcnk6IHN0cmluZztcbiAgcmVhbFBhY2thZ2VEaXJlY3Rvcnk6IHN0cmluZztcbiAgcGFja2FnZUpzb246IHsgbmFtZT86IHVua25vd247IGJpbj86IHVua25vd24gfTtcbn1cblxuLyoqXG4gKiBDbGFzc2lmaWNhdGlvbiBmb3IgYSBjb25jcmV0ZSBQQVRIIGhpdCB0aGF0IG1heSBiZSBhIGxvY2FsIGJpbiBjYW5kaWRhdGUuXG4gKi9cbnR5cGUgUGF0aExvY2FsQmluQ2FuZGlkYXRlID0geyBkaXJlY3Rvcnk6IHN0cmluZyB9IHwgeyByZWFzb246IHN0cmluZyB9IHwgbnVsbDtcblxuLyoqXG4gKiBBIFBBVEggZW50cnkgdGhhdCBpcyBub3Qgc2VhcmNoZWQgYmVjYXVzZSB0aGUgY2hlY2tvdXQgY291bGQgc3VwcGx5IGl0LlxuICovXG5pbnRlcmZhY2UgU2tpcHBlZFBhdGhFbnRyeSB7XG4gIGRpcmVjdG9yeTogc3RyaW5nO1xuICByZWFzb246IHN0cmluZztcbn1cblxuLy8gQ2FjaGUgbWlzc2VzIHRvbyBzbyByZXBlYXRlZCBjYWxscyBkbyBub3Qga2VlcCByZXNjYW5uaW5nIFBBVEggaW4gbG9uZy1saXZlZFxuLy8gcHJvY2Vzc2VzLiBDYWxsZXJzIGNhbiBjbGVhciB0aGUgY2FjaGUgdG8gZm9yY2UgcmUtcmVzb2x1dGlvbiBhZnRlciBpbnN0YWxscy5cbmNvbnN0IGNsaUludm9jYXRpb25DYWNoZSA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPFZlcmNlbENsaVJlc29sdXRpb24+PigpO1xuXG4vKipcbiAqIFJlc29sdmVzIHRoZSBWZXJjZWwgQ0xJIGZyb20gdGhlIG5lYXJlc3QgYG5vZGVfbW9kdWxlcy8uYmluYCBkaXJlY3Rvcmllc1xuICogZmlyc3QsIHRoZW4gZmFsbHMgYmFjayB0byB0aGUgcHJvdmlkZWQgYFBBVEhgLlxuICpcbiAqIFJldHVybnMgYG51bGxgIHdoZW4gbm8gdXNhYmxlIENMSSBleGVjdXRhYmxlIGNhbiBiZSBmb3VuZC5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZpbmRWZXJjZWxDbGkoXG4gIG9wdGlvbnM6IEZpbmRWZXJjZWxDbGlPcHRpb25zID0ge31cbik6IFByb21pc2U8VmVyY2VsQ2xpSW52b2NhdGlvbiB8IG51bGw+IHtcbiAgY29uc3QgY3dkID0gcGF0aC5yZXNvbHZlKG9wdGlvbnMuY3dkID8/IHByb2Nlc3MuY3dkKCkpO1xuICBjb25zdCBwYXRoVmFsdWUgPSBvcHRpb25zLnBhdGggPz8gZ2V0RW52UGF0aChwcm9jZXNzLmVudik7XG4gIGNvbnN0IGxvY2FsQmluID0gb3B0aW9ucy5sb2NhbEJpbiAhPT0gZmFsc2U7XG4gIGNvbnN0IHJlc29sdXRpb24gPSBhd2FpdCByZXNvbHZlQ2FjaGVkQ2xpSW52b2NhdGlvbihjd2QsIHBhdGhWYWx1ZSwgbG9jYWxCaW4pO1xuXG4gIHJldHVybiByZXNvbHV0aW9uLmZvdW5kID8gdG9WZXJjZWxDbGlJbnZvY2F0aW9uKHJlc29sdXRpb24pIDogbnVsbDtcbn1cblxuLyoqXG4gKiBSZXNvbHZlcyBhbmQgY2FjaGVzIHRoZSBmdWxsIENMSSByZXNvbHV0aW9uLCBpbmNsdWRpbmcgbWlzcyBkaWFnbm9zdGljcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVDYWNoZWRDbGlJbnZvY2F0aW9uKFxuICBjd2Q6IHN0cmluZyxcbiAgcGF0aFZhbHVlOiBzdHJpbmcsXG4gIGxvY2FsQmluID0gdHJ1ZVxuKTogUHJvbWlzZTxcbiAgfCBSZXNvbHZlZFZlcmNlbENsaUludm9jYXRpb25cbiAgfCB7XG4gICAgICBmb3VuZDogZmFsc2U7XG4gICAgICBkaWFnbm9zdGljczogUmVzb2x1dGlvbkRpYWdub3N0aWNzO1xuICAgIH1cbj4ge1xuICBjb25zdCBjYWNoZUtleSA9IGdldENsaUludm9jYXRpb25DYWNoZUtleShjd2QsIHBhdGhWYWx1ZSwgbG9jYWxCaW4pO1xuXG4gIGlmIChjbGlJbnZvY2F0aW9uQ2FjaGUuaGFzKGNhY2hlS2V5KSkge1xuICAgIHJldHVybiBjbGlJbnZvY2F0aW9uQ2FjaGUuZ2V0KGNhY2hlS2V5KSE7XG4gIH1cblxuICBjb25zdCByZXNvbHV0aW9uID0gcmVzb2x2ZUNsaUludm9jYXRpb24oY3dkLCBwYXRoVmFsdWUsIGxvY2FsQmluKS5jYXRjaChcbiAgICBlcnJvciA9PiB7XG4gICAgICBjbGlJbnZvY2F0aW9uQ2FjaGUuZGVsZXRlKGNhY2hlS2V5KTtcbiAgICAgIHRocm93IGVycm9yO1xuICAgIH1cbiAgKTtcblxuICBjbGlJbnZvY2F0aW9uQ2FjaGUuc2V0KGNhY2hlS2V5LCByZXNvbHV0aW9uKTtcbiAgcmV0dXJuIHJlc29sdXRpb247XG59XG5cbi8qKlxuICogUmVtb3ZlcyBpbnRlcm5hbCByZXNvbHV0aW9uIGRpYWdub3N0aWNzIGZyb20gYSBzdWNjZXNzZnVsIENMSSBsb29rdXAgcmVzdWx0LlxuICovXG5leHBvcnQgZnVuY3Rpb24gdG9WZXJjZWxDbGlJbnZvY2F0aW9uKFxuICByZXNvbHV0aW9uOiBSZXNvbHZlZFZlcmNlbENsaUludm9jYXRpb25cbik6IFZlcmNlbENsaUludm9jYXRpb24ge1xuICByZXR1cm4ge1xuICAgIGNvbW1hbmQ6IHJlc29sdXRpb24uY29tbWFuZCxcbiAgICBjb21tYW5kQXJnczogcmVzb2x1dGlvbi5jb21tYW5kQXJncyxcbiAgICBzb3VyY2U6IHJlc29sdXRpb24uc291cmNlLFxuICB9O1xufVxuXG4vKipcbiAqIENsZWFycyBjYWNoZWQgcG9zaXRpdmUgYW5kIG5lZ2F0aXZlIENMSSByZXNvbHV0aW9ucy5cbiAqXG4gKiBDYWxsIHRoaXMgYWZ0ZXIgaW5zdGFsbGluZyBvciByZW1vdmluZyB0aGUgQ0xJIGluIGEgbG9uZy1saXZlZCBwcm9jZXNzIHRoYXRcbiAqIG5lZWRzIHRvIHJlLXJlc29sdmUgdGhlIGV4ZWN1dGFibGUgZnJvbSBkaXNrLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY2xlYXJWZXJjZWxDbGlMb29rdXBDYWNoZSgpIHtcbiAgY2xpSW52b2NhdGlvbkNhY2hlLmNsZWFyKCk7XG59XG5cbi8qKlxuICogQ2xlYXJzIG9uZSBjYWNoZWQgQ0xJIHJlc29sdXRpb24gZm9yIHJldHJ5IGFmdGVyIGEgc3RhbGUgZXhlY3V0YWJsZSBmYWlsZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjbGVhckNhY2hlZENsaUludm9jYXRpb24oXG4gIGN3ZDogc3RyaW5nLFxuICBwYXRoVmFsdWU6IHN0cmluZyxcbiAgbG9jYWxCaW4gPSB0cnVlXG4pIHtcbiAgY2xpSW52b2NhdGlvbkNhY2hlLmRlbGV0ZShnZXRDbGlJbnZvY2F0aW9uQ2FjaGVLZXkoY3dkLCBwYXRoVmFsdWUsIGxvY2FsQmluKSk7XG59XG5cbi8qKlxuICogUmVzb2x2ZXMgdGhlIENMSSBpbnZvY2F0aW9uIGZyb20gbG9jYWwgYmlucyBmaXJzdCwgdGhlbiB0aGUgcHJvdmlkZWQgUEFUSC5cbiAqIFdpdGhvdXQgbG9jYWwgYmlucywgUEFUSCBlbnRyaWVzIHRoZSBjaGVja291dCBjb3VsZCBzdXBwbHkgYXJlIG5vdCBzZWFyY2hlZFxuICogZWl0aGVyLlxuICovXG5hc3luYyBmdW5jdGlvbiByZXNvbHZlQ2xpSW52b2NhdGlvbihcbiAgY3dkOiBzdHJpbmcsXG4gIHBhdGhWYWx1ZTogc3RyaW5nLFxuICBsb2NhbEJpbjogYm9vbGVhblxuKTogUHJvbWlzZTxWZXJjZWxDbGlSZXNvbHV0aW9uPiB7XG4gIGNvbnN0IGxvY2FsQmluU2VhcmNoID0gYXdhaXQgZ2V0TG9jYWxCaW5TZWFyY2goY3dkKTtcbiAgY29uc3QgdHJ1c3RlZExvY2FsQmluczogTG9jYWxCaW5TZWFyY2ggPSBsb2NhbEJpblxuICAgID8gbG9jYWxCaW5TZWFyY2hcbiAgICA6IHsgZGlyZWN0b3JpZXM6IFtdLCBkaWFnbm9zdGljczogbG9jYWxCaW5TZWFyY2guZGlhZ25vc3RpY3MgfTtcbiAgY29uc3QgZGlhZ25vc3RpY3M6IFJlc29sdXRpb25EaWFnbm9zdGljcyA9IHtcbiAgICBsb2NhbEJpblNlYXJjaDogbG9jYWxCaW5TZWFyY2guZGlhZ25vc3RpY3MsXG4gICAgc2tpcHBlZExvY2FsQmluczogW10sXG4gIH07XG4gIGxldCByZXNvbHZlZFBhdGggPSBwcmVwZW5kUGF0aEVudHJpZXMoXG4gICAgcGF0aFZhbHVlLFxuICAgIHRydXN0ZWRMb2NhbEJpbnMuZGlyZWN0b3JpZXNcbiAgKTtcblxuICBpZiAoIWxvY2FsQmluKSB7XG4gICAgY29uc3Qgc3RyaXBwZWQgPSBhd2FpdCBzdHJpcENoZWNrb3V0UGF0aEVudHJpZXMoXG4gICAgICBjd2QsXG4gICAgICBwYXRoVmFsdWUsXG4gICAgICBsb2NhbEJpblNlYXJjaC5kaWFnbm9zdGljc1xuICAgICk7XG5cbiAgICByZXNvbHZlZFBhdGggPSBzdHJpcHBlZC5wYXRoVmFsdWU7XG4gICAgZm9yIChjb25zdCBza2lwcGVkIG9mIHN0cmlwcGVkLnNraXBwZWRFbnRyaWVzKSB7XG4gICAgICByZWNvcmRTa2lwcGVkTG9jYWxCaW4oZGlhZ25vc3RpY3MsIHNraXBwZWQuZGlyZWN0b3J5LCBza2lwcGVkLnJlYXNvbik7XG4gICAgfVxuICB9XG5cbiAgZm9yIChjb25zdCBjb21tYW5kIG9mIGdldFZlcmNlbENvbW1hbmROYW1lcygpKSB7XG4gICAgY29uc3QgcmVzb2x2ZWRDb21tYW5kID0gYXdhaXQgZmluZENvbW1hbmRJblBhdGgoXG4gICAgICBjb21tYW5kLFxuICAgICAgcmVzb2x2ZWRQYXRoLFxuICAgICAgY3dkLFxuICAgICAgdHJ1c3RlZExvY2FsQmlucyxcbiAgICAgIGRpYWdub3N0aWNzXG4gICAgKTtcbiAgICBpZiAoIXJlc29sdmVkQ29tbWFuZCkge1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgaWYgKGlzTm9kZVNjcmlwdChyZXNvbHZlZENvbW1hbmQucmVhbFBhdGgpKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBmb3VuZDogdHJ1ZSxcbiAgICAgICAgY29tbWFuZDogcHJvY2Vzcy5leGVjUGF0aCxcbiAgICAgICAgY29tbWFuZEFyZ3M6IFtyZXNvbHZlZENvbW1hbmQucmVhbFBhdGhdLFxuICAgICAgICBzb3VyY2U6IHJlc29sdmVkQ29tbWFuZC5zb3VyY2UsXG4gICAgICAgIGRpYWdub3N0aWNzLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgZm91bmQ6IHRydWUsXG4gICAgICBjb21tYW5kOiByZXNvbHZlZENvbW1hbmQucmVhbFBhdGgsXG4gICAgICBjb21tYW5kQXJnczogW10sXG4gICAgICBzb3VyY2U6IHJlc29sdmVkQ29tbWFuZC5zb3VyY2UsXG4gICAgICBkaWFnbm9zdGljcyxcbiAgICB9O1xuICB9XG5cbiAgcmV0dXJuIHsgZm91bmQ6IGZhbHNlLCBkaWFnbm9zdGljcyB9O1xufVxuXG4vKipcbiAqIFJlc29sdmVzIHRoZSBmaXJzdCB1c2FibGUgY29tbWFuZCBmcm9tIFBBVEgsIHZhbGlkYXRpbmcgbG9jYWwgYmlucyBzcGVjaWFsbHkuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGZpbmRDb21tYW5kSW5QYXRoKFxuICBjb21tYW5kOiBzdHJpbmcsXG4gIHBhdGhWYWx1ZTogc3RyaW5nLFxuICBjd2Q6IHN0cmluZyxcbiAgbG9jYWxCaW5TZWFyY2g6IExvY2FsQmluU2VhcmNoLFxuICBkaWFnbm9zdGljczogUmVzb2x1dGlvbkRpYWdub3N0aWNzXG4pOiBQcm9taXNlPFJlc29sdmVkQ29tbWFuZCB8IG51bGw+IHtcbiAgZm9yIChjb25zdCBkaXJlY3Rvcnkgb2Ygc3BsaXRQYXRoKHBhdGhWYWx1ZSkpIHtcbiAgICBjb25zdCBjYW5kaWRhdGUgPSBnZXRQYXRoQ29tbWFuZENhbmRpZGF0ZShkaXJlY3RvcnksIGNvbW1hbmQsIGN3ZCk7XG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgY2FuQWNjZXNzID0gYXdhaXQgY2FuQWNjZXNzQ29tbWFuZENhbmRpZGF0ZShcbiAgICAgICAgY2FuZGlkYXRlLFxuICAgICAgICBsb2NhbEJpblNlYXJjaCxcbiAgICAgICAgZGlhZ25vc3RpY3NcbiAgICAgICk7XG5cbiAgICAgIGlmIChjYW5BY2Nlc3MpIHtcbiAgICAgICAgY29uc3QgcmVzb2x2ZWRDb21tYW5kID0gYXdhaXQgcmVzb2x2ZUNvbW1hbmRDYW5kaWRhdGUoXG4gICAgICAgICAgY29tbWFuZCxcbiAgICAgICAgICBjYW5kaWRhdGUsXG4gICAgICAgICAgbG9jYWxCaW5TZWFyY2gsXG4gICAgICAgICAgZGlhZ25vc3RpY3NcbiAgICAgICAgKTtcblxuICAgICAgICBpZiAocmVzb2x2ZWRDb21tYW5kKSB7XG4gICAgICAgICAgcmV0dXJuIHJlc29sdmVkQ29tbWFuZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gVGhlIGNhbmRpZGF0ZSBjYW4gY2hhbmdlIGJldHdlZW4gYWNjZXNzLCBzdGF0LCBhbmQgcmVhbHBhdGguIFRyZWF0IGl0XG4gICAgICAvLyBsaWtlIGFuIHVudXNhYmxlIFBBVEggZW50cnkgYW5kIGtlZXAgc2VhcmNoaW5nLlxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG4vKipcbiAqIEJ1aWxkcyBhbiBhYnNvbHV0ZSBjYW5kaWRhdGUgcGF0aCBmb3Igb25lIFBBVEggZW50cnkgYW5kIGNvbW1hbmQgbmFtZS5cbiAqL1xuZnVuY3Rpb24gZ2V0UGF0aENvbW1hbmRDYW5kaWRhdGUoXG4gIGRpcmVjdG9yeTogc3RyaW5nLFxuICBjb21tYW5kOiBzdHJpbmcsXG4gIGN3ZDogc3RyaW5nXG4pOiBzdHJpbmcge1xuICBjb25zdCBjYW5kaWRhdGVEaXJlY3RvcnkgPSBwYXRoLmlzQWJzb2x1dGUoZGlyZWN0b3J5KVxuICAgID8gZGlyZWN0b3J5XG4gICAgOiBwYXRoLnJlc29sdmUoY3dkLCBkaXJlY3RvcnkpO1xuXG4gIHJldHVybiBwYXRoLmpvaW4oY2FuZGlkYXRlRGlyZWN0b3J5LCBjb21tYW5kKTtcbn1cblxuLyoqXG4gKiBQQVRIIHByb2JpbmcgdHJlYXRzIGFic2VudCBjYW5kaWRhdGVzIGFzIG5vcm1hbC4gUGVybWlzc2lvbiBmYWlsdXJlcyBhcmUgb25seVxuICogdXNlZnVsIHdoZW4gdGhleSBleHBsYWluIHdoeSBhIGxvY2FsIHByb2plY3QgYmluIHdhcyByZWplY3RlZC5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gY2FuQWNjZXNzQ29tbWFuZENhbmRpZGF0ZShcbiAgY2FuZGlkYXRlOiBzdHJpbmcsXG4gIGxvY2FsQmluU2VhcmNoOiBMb2NhbEJpblNlYXJjaCxcbiAgZGlhZ25vc3RpY3M6IFJlc29sdXRpb25EaWFnbm9zdGljc1xuKTogUHJvbWlzZTxib29sZWFuPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgYWNjZXNzKFxuICAgICAgY2FuZGlkYXRlLFxuICAgICAgcHJvY2Vzcy5wbGF0Zm9ybSA9PT0gJ3dpbjMyJ1xuICAgICAgICA/IGNvbnN0YW50cy5GX09LXG4gICAgICAgIDogY29uc3RhbnRzLkZfT0sgfCBjb25zdGFudHMuWF9PS1xuICAgICk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgaWYgKCFpc01pc3NpbmdQYXRoRXJyb3IoZXJyb3IpKSB7XG4gICAgICBhd2FpdCByZWNvcmRJbmFjY2Vzc2libGVMb2NhbEJpbkNhbmRpZGF0ZShcbiAgICAgICAgY2FuZGlkYXRlLFxuICAgICAgICBlcnJvcixcbiAgICAgICAgbG9jYWxCaW5TZWFyY2gsXG4gICAgICAgIGRpYWdub3N0aWNzXG4gICAgICApO1xuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG4vKipcbiAqIFByZXNlcnZlIGxvY2FsLWJpbiBhY2Nlc3MgZmFpbHVyZXMgYXMgZGlhZ25vc3RpY3MuIEdsb2JhbCBQQVRIIGVudHJpZXMga2VlcFxuICogdGhlIHVzdWFsIHNoZWxsIGxvb2t1cCBiZWhhdmlvciBhbmQgYXJlIGlnbm9yZWQgd2hlbiB0aGV5IGNhbm5vdCBiZSB1c2VkLlxuICovXG5hc3luYyBmdW5jdGlvbiByZWNvcmRJbmFjY2Vzc2libGVMb2NhbEJpbkNhbmRpZGF0ZShcbiAgY2FuZGlkYXRlOiBzdHJpbmcsXG4gIGVycm9yOiB1bmtub3duLFxuICBsb2NhbEJpblNlYXJjaDogTG9jYWxCaW5TZWFyY2gsXG4gIGRpYWdub3N0aWNzOiBSZXNvbHV0aW9uRGlhZ25vc3RpY3Ncbikge1xuICBjb25zdCBsb2NhbEJpbkNhbmRpZGF0ZSA9IGF3YWl0IGNsYXNzaWZ5UGF0aExvY2FsQmluQ2FuZGlkYXRlKFxuICAgIGNhbmRpZGF0ZSxcbiAgICBsb2NhbEJpblNlYXJjaC5kaXJlY3Rvcmllc1xuICApO1xuXG4gIGlmICghbG9jYWxCaW5DYW5kaWRhdGUpIHtcbiAgICByZXR1cm47XG4gIH1cblxuICByZWNvcmRTa2lwcGVkTG9jYWxCaW4oXG4gICAgZGlhZ25vc3RpY3MsXG4gICAgY2FuZGlkYXRlLFxuICAgICdyZWFzb24nIGluIGxvY2FsQmluQ2FuZGlkYXRlXG4gICAgICA/IGxvY2FsQmluQ2FuZGlkYXRlLnJlYXNvblxuICAgICAgOiBgbG9jYWwgYmluIGlzIG5vdCBhY2Nlc3NpYmxlOiAke2dldEVycm9yTWVzc2FnZShlcnJvcil9YFxuICApO1xufVxuXG4vKipcbiAqIEdsb2JhbCBjYW5kaWRhdGVzIGNhbiBiZSByZXR1cm5lZCBkaXJlY3RseS4gTG9jYWwgYmlucyBtdXN0IHJlc29sdmUgdGhyb3VnaFxuICogdGhlIGluc3RhbGxlZCBgdmVyY2VsYCBwYWNrYWdlIHNvIGEgc3Bvb2ZlZCBzaGltIGNhbm5vdCBiZSBpbnZva2VkLlxuICovXG5hc3luYyBmdW5jdGlvbiByZXNvbHZlQ29tbWFuZENhbmRpZGF0ZShcbiAgY29tbWFuZDogc3RyaW5nLFxuICBjYW5kaWRhdGU6IHN0cmluZyxcbiAgbG9jYWxCaW5TZWFyY2g6IExvY2FsQmluU2VhcmNoLFxuICBkaWFnbm9zdGljczogUmVzb2x1dGlvbkRpYWdub3N0aWNzXG4pOiBQcm9taXNlPFJlc29sdmVkQ29tbWFuZCB8IG51bGw+IHtcbiAgaWYgKCEoYXdhaXQgc3RhdChjYW5kaWRhdGUpKS5pc0ZpbGUoKSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgY29uc3QgcmVhbFBhdGggPSBhd2FpdCByZWFscGF0aChjYW5kaWRhdGUpO1xuICBjb25zdCBsb2NhbEJpbkNhbmRpZGF0ZSA9IGF3YWl0IGNsYXNzaWZ5UGF0aExvY2FsQmluQ2FuZGlkYXRlKFxuICAgIGNhbmRpZGF0ZSxcbiAgICBsb2NhbEJpblNlYXJjaC5kaXJlY3Rvcmllc1xuICApO1xuXG4gIGlmICghbG9jYWxCaW5DYW5kaWRhdGUpIHtcbiAgICByZXR1cm4geyByZWFsUGF0aCwgc291cmNlOiAncGF0aCcgfTtcbiAgfVxuXG4gIGlmICgncmVhc29uJyBpbiBsb2NhbEJpbkNhbmRpZGF0ZSkge1xuICAgIHJlY29yZFNraXBwZWRMb2NhbEJpbihkaWFnbm9zdGljcywgY2FuZGlkYXRlLCBsb2NhbEJpbkNhbmRpZGF0ZS5yZWFzb24pO1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgY29uc3QgbG9jYWxQYWNrYWdlQmluUmVzdWx0ID0gYXdhaXQgZ2V0TG9jYWxWZXJjZWxQYWNrYWdlQmluKFxuICAgIGNvbW1hbmQsXG4gICAgbG9jYWxCaW5DYW5kaWRhdGUuZGlyZWN0b3J5XG4gICk7XG5cbiAgaWYgKCdyZWFzb24nIGluIGxvY2FsUGFja2FnZUJpblJlc3VsdCkge1xuICAgIHJlY29yZFNraXBwZWRMb2NhbEJpbihkaWFnbm9zdGljcywgY2FuZGlkYXRlLCBsb2NhbFBhY2thZ2VCaW5SZXN1bHQucmVhc29uKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHJldHVybiB7IHJlYWxQYXRoOiBsb2NhbFBhY2thZ2VCaW5SZXN1bHQuYmluUGF0aCwgc291cmNlOiAnbG9jYWwtYmluJyB9O1xufVxuXG4vKipcbiAqIEFkZHMgYSByZWplY3RlZCBsb2NhbCBiaW4gY2FuZGlkYXRlIHRvIGxvb2t1cCBkaWFnbm9zdGljcy5cbiAqL1xuZnVuY3Rpb24gcmVjb3JkU2tpcHBlZExvY2FsQmluKFxuICBkaWFnbm9zdGljczogUmVzb2x1dGlvbkRpYWdub3N0aWNzLFxuICBjYW5kaWRhdGU6IHN0cmluZyxcbiAgcmVhc29uOiBzdHJpbmdcbikge1xuICBkaWFnbm9zdGljcy5za2lwcGVkTG9jYWxCaW5zLnB1c2goeyBjYW5kaWRhdGUsIHJlYXNvbiB9KTtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHBsYXRmb3JtLXNwZWNpZmljIGV4ZWN1dGFibGUgbmFtZXMgZm9yIHRoZSBjYW5vbmljYWwgVmVyY2VsIGNvbW1hbmQuXG4gKi9cbmZ1bmN0aW9uIGdldFZlcmNlbENvbW1hbmROYW1lcygpOiBzdHJpbmdbXSB7XG4gIC8vIEludGVudGlvbmFsbHkgcmVzb2x2ZSBvbmx5IHRoZSBjYW5vbmljYWwgYHZlcmNlbGAgYmluYXJ5LiBgdmNgIGlzIGFcbiAgLy8gY29udmVuaWVuY2UgYWxpYXMgZm9yIGludGVyYWN0aXZlIHVzZSwgYnV0IGNhbGxlcnMgc2hvdWxkIG5vdCBkZXBlbmQgb24gaXRcbiAgLy8gYmVpbmcgcHJlc2VudCBpbiBldmVyeSBpbnN0YWxsYXRpb24gbGF5b3V0LlxuICBjb25zdCBjb21tYW5kQmFzZXMgPSBbJ3ZlcmNlbCddO1xuXG4gIGlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSAnd2luMzInKSB7XG4gICAgcmV0dXJuIGNvbW1hbmRCYXNlcztcbiAgfVxuXG4gIGNvbnN0IGV4dGVuc2lvbnMgPSBbJy5jbWQnLCAnLmV4ZScsICcnXTtcbiAgcmV0dXJuIGNvbW1hbmRCYXNlcy5mbGF0TWFwKGNvbW1hbmQgPT5cbiAgICBleHRlbnNpb25zLm1hcChleHRlbnNpb24gPT4gYCR7Y29tbWFuZH0ke2V4dGVuc2lvbn1gKVxuICApO1xufVxuXG4vKipcbiAqIEJ1aWxkcyB0aGUgdHJ1c3RlZCBsb2NhbCBgLmJpbmAgZGlyZWN0b3JpZXMgdG8gcHJlcGVuZCBiZWZvcmUgc2Nhbm5pbmcgUEFUSC5cbiAqIFVuc2FmZSBhbmNlc3RvciBgbm9kZV9tb2R1bGVzYCBkaXJlY3RvcmllcyBhcmUgcmVqZWN0ZWQgYXQgdGhpcyBkaXNjb3ZlcnlcbiAqIHBoYXNlIGFuZCBrZXB0IGFzIGRpYWdub3N0aWNzIGZvciBub3QtZm91bmQgZXJyb3JzLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0TG9jYWxCaW5TZWFyY2goY3dkOiBzdHJpbmcpOiBQcm9taXNlPExvY2FsQmluU2VhcmNoPiB7XG4gIGNvbnN0IHNlYXJjaFJvb3QgPSBhd2FpdCBnZXRDYW5vbmljYWxQYXRoKHBhdGgucmVzb2x2ZShjd2QpKTtcbiAgY29uc3QgYW5jZXN0b3JTZWFyY2ggPSBhd2FpdCBnZXRBbmNlc3RvckRpcmVjdG9yeVNlYXJjaChzZWFyY2hSb290KTtcbiAgY29uc3Qgc2tpcHBlZE5vZGVNb2R1bGVzOiBTa2lwcGVkTm9kZU1vZHVsZXNbXSA9IFtdO1xuICBjb25zdCBkaXJlY3Rvcmllczogc3RyaW5nW10gPSBbXTtcblxuICBmb3IgKGNvbnN0IGRpcmVjdG9yeSBvZiBhbmNlc3RvclNlYXJjaC5kaXJlY3Rvcmllcykge1xuICAgIGNvbnN0IG5vZGVNb2R1bGVzRGlyZWN0b3J5ID0gcGF0aC5qb2luKGRpcmVjdG9yeSwgJ25vZGVfbW9kdWxlcycpO1xuICAgIGNvbnN0IHBhcmVudERpcmVjdG9yaWVzID1cbiAgICAgIGFuY2VzdG9yU2VhcmNoLnN0b3BSZWFzb24gPT09ICdwcm9qZWN0LXJvb3QtbWFya2VyJ1xuICAgICAgICA/IGdldERpcmVjdG9yaWVzQmV0d2VlbihhbmNlc3RvclNlYXJjaC5zdG9wcGVkQXQsIGRpcmVjdG9yeSlcbiAgICAgICAgOiBnZXREaXJlY3Rvcmllc0JldHdlZW4oZGlyZWN0b3J5LCBzZWFyY2hSb290KTtcbiAgICBjb25zdCBza2lwcGVkUmVhc29uID0gYXdhaXQgZ2V0U2tpcHBlZE5vZGVNb2R1bGVzUmVhc29uKFxuICAgICAgbm9kZU1vZHVsZXNEaXJlY3RvcnksXG4gICAgICBwYXJlbnREaXJlY3Rvcmllc1xuICAgICk7XG5cbiAgICBpZiAoc2tpcHBlZFJlYXNvbikge1xuICAgICAgc2tpcHBlZE5vZGVNb2R1bGVzLnB1c2goe1xuICAgICAgICBkaXJlY3Rvcnk6IG5vZGVNb2R1bGVzRGlyZWN0b3J5LFxuICAgICAgICByZWFzb246IHNraXBwZWRSZWFzb24sXG4gICAgICB9KTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGRpcmVjdG9yaWVzLnB1c2gocGF0aC5qb2luKG5vZGVNb2R1bGVzRGlyZWN0b3J5LCAnLmJpbicpKTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZGlyZWN0b3JpZXMsXG4gICAgZGlhZ25vc3RpY3M6IHtcbiAgICAgIHNlYXJjaFJvb3QsXG4gICAgICBzdG9wcGVkQXQ6IGFuY2VzdG9yU2VhcmNoLnN0b3BwZWRBdCxcbiAgICAgIHN0b3BSZWFzb246IGFuY2VzdG9yU2VhcmNoLnN0b3BSZWFzb24sXG4gICAgICBtYXJrZXJQYXRoOiBhbmNlc3RvclNlYXJjaC5tYXJrZXJQYXRoLFxuICAgICAgc2tpcHBlZE5vZGVNb2R1bGVzLFxuICAgIH0sXG4gIH07XG59XG5cbi8qKlxuICogRHJvcHMgdGhlIFBBVEggZW50cmllcyBhIGNoZWNrb3V0IGNvdWxkIHN1cHBseSwgc28gaXQgY2Fubm90IHByb3ZpZGVcbiAqIGV4ZWN1dGFibGVzLCBuZWl0aGVyIGFzIHRoZSByZXNvbHZlZCBDTEkgbm9yIG9uIHRoZSBjaGlsZCBwcm9jZXNzIFBBVEg6XG4gKiBlbnRyaWVzIGluc2lkZSB0aGUgY2hlY2tvdXQsIGFueSBgbm9kZV9tb2R1bGVzLy5iaW5gIGRpcmVjdG9yeSwgYW5kIHJlbGF0aXZlXG4gKiBlbnRyaWVzLiBPbmx5IHRoZSBmaXJzdCBraW5kIGRlcGVuZHMgb24gd2hlcmUgdGhlIGNoZWNrb3V0IGVuZHMuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzdHJpcENoZWNrb3V0UGF0aEVudHJpZXMoXG4gIGN3ZDogc3RyaW5nLFxuICBwYXRoVmFsdWU6IHN0cmluZyxcbiAgZGlhZ25vc3RpY3M6IExvY2FsQmluU2VhcmNoRGlhZ25vc3RpY3Ncbik6IFByb21pc2U8eyBwYXRoVmFsdWU6IHN0cmluZzsgc2tpcHBlZEVudHJpZXM6IFNraXBwZWRQYXRoRW50cnlbXSB9PiB7XG4gIC8vIFRoZSB3aG9sZSBjaGVja291dCBzdGF5cyBleGNsdWRlZCwgZXZlbiB3aGVuIGl0IGNvbnRhaW5zIHRoZSBob21lXG4gIC8vIGRpcmVjdG9yeSBvciB0aGUgcnVubmluZyBOb2RlIGV4ZWN1dGFibGUuIE5laXRoZXIgbWFrZXMgYSBkaXJlY3RvcnkgaW5cbiAgLy8gaXQgdHJ1c3RlZDogYSBmaWxlIG5leHQgdG8gdGhlbSBjYW4gc3RpbGwgY29tZSBmcm9tIHRoZSBjaGVja291dC5cbiAgY29uc3QgY2hlY2tvdXRSb290ID1cbiAgICBkaWFnbm9zdGljcy5zdG9wUmVhc29uID09PSAncHJvamVjdC1yb290LW1hcmtlcidcbiAgICAgID8gZGlhZ25vc3RpY3Muc3RvcHBlZEF0XG4gICAgICA6IGRpYWdub3N0aWNzLnNlYXJjaFJvb3Q7XG4gIGNvbnN0IGVudHJpZXM6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IHNraXBwZWRFbnRyaWVzOiBTa2lwcGVkUGF0aEVudHJ5W10gPSBbXTtcblxuICBmb3IgKGNvbnN0IGVudHJ5IG9mIHNwbGl0UGF0aChwYXRoVmFsdWUpKSB7XG4gICAgY29uc3QgZGlyZWN0b3J5ID0gcGF0aC5yZXNvbHZlKGN3ZCwgZW50cnkpO1xuICAgIGNvbnN0IGNhbm9uaWNhbERpcmVjdG9yeSA9IGF3YWl0IGdldENhbm9uaWNhbFBhdGgoZGlyZWN0b3J5KTtcbiAgICBjb25zdCByZWFzb24gPSBnZXRTa2lwcGVkUGF0aEVudHJ5UmVhc29uKFxuICAgICAgZW50cnksXG4gICAgICBkaXJlY3RvcnksXG4gICAgICBjYW5vbmljYWxEaXJlY3RvcnksXG4gICAgICBjaGVja291dFJvb3RcbiAgICApO1xuXG4gICAgaWYgKHJlYXNvbikge1xuICAgICAgc2tpcHBlZEVudHJpZXMucHVzaCh7IGRpcmVjdG9yeSwgcmVhc29uIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBlbnRyaWVzLnB1c2goZW50cnkpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7IHBhdGhWYWx1ZTogZW50cmllcy5qb2luKHBhdGguZGVsaW1pdGVyKSwgc2tpcHBlZEVudHJpZXMgfTtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHdoeSBhIFBBVEggZW50cnkgaXMgbm90IHRydXN0ZWQgd2l0aG91dCBsb2NhbCBiaW5zLCBpZiBpdCBpcyBub3QuXG4gKi9cbmZ1bmN0aW9uIGdldFNraXBwZWRQYXRoRW50cnlSZWFzb24oXG4gIGVudHJ5OiBzdHJpbmcsXG4gIGRpcmVjdG9yeTogc3RyaW5nLFxuICBjYW5vbmljYWxEaXJlY3Rvcnk6IHN0cmluZyxcbiAgY2hlY2tvdXRSb290OiBzdHJpbmdcbik6IHN0cmluZyB8IG51bGwge1xuICBpZiAoaXNTdWJwYXRoKGNoZWNrb3V0Um9vdCwgY2Fub25pY2FsRGlyZWN0b3J5KSkge1xuICAgIHJldHVybiAnUEFUSCBlbnRyeSBpcyBpbnNpZGUgdGhlIHByb2plY3QnO1xuICB9XG5cbiAgaWYgKGlzTm9kZU1vZHVsZXNCaW4oZGlyZWN0b3J5KSB8fCBpc05vZGVNb2R1bGVzQmluKGNhbm9uaWNhbERpcmVjdG9yeSkpIHtcbiAgICByZXR1cm4gJ1BBVEggZW50cnkgaXMgYSBub2RlX21vZHVsZXMvLmJpbiBkaXJlY3RvcnknO1xuICB9XG5cbiAgaWYgKCFwYXRoLmlzQWJzb2x1dGUoZW50cnkpKSB7XG4gICAgcmV0dXJuICdQQVRIIGVudHJ5IGlzIHJlbGF0aXZlJztcbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG4vKipcbiAqIFJldHVybnMgd2hldGhlciBgZGlyZWN0b3J5YCBpcyBhIGBub2RlX21vZHVsZXMvLmJpbmAgZGlyZWN0b3J5LlxuICovXG5mdW5jdGlvbiBpc05vZGVNb2R1bGVzQmluKGRpcmVjdG9yeTogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiAoXG4gICAgcGF0aC5iYXNlbmFtZShkaXJlY3RvcnkpID09PSAnLmJpbicgJiZcbiAgICBwYXRoLmJhc2VuYW1lKHBhdGguZGlybmFtZShkaXJlY3RvcnkpKSA9PT0gJ25vZGVfbW9kdWxlcydcbiAgKTtcbn1cblxuLyoqXG4gKiBXYWxrcyBhbmNlc3RvciBkaXJlY3RvcmllcyB1bnRpbCBhIHByb2plY3QgbWFya2VyIG9yIGZpbGVzeXN0ZW0gcm9vdCBpcyBoaXQuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldEFuY2VzdG9yRGlyZWN0b3J5U2VhcmNoKFxuICBjd2Q6IHN0cmluZ1xuKTogUHJvbWlzZTxBbmNlc3RvckRpcmVjdG9yeVNlYXJjaD4ge1xuICBjb25zdCBkaXJlY3RvcmllcyA9IFtdO1xuICBsZXQgY3VycmVudCA9IHBhdGgucmVzb2x2ZShjd2QpO1xuXG4gIHdoaWxlICh0cnVlKSB7XG4gICAgZGlyZWN0b3JpZXMucHVzaChjdXJyZW50KTtcblxuICAgIGNvbnN0IG1hcmtlciA9IGF3YWl0IGdldFByb2plY3RSb290TWFya2VyKGN1cnJlbnQpO1xuXG4gICAgaWYgKG1hcmtlcikge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgZGlyZWN0b3JpZXMsXG4gICAgICAgIHN0b3BwZWRBdDogY3VycmVudCxcbiAgICAgICAgc3RvcFJlYXNvbjogJ3Byb2plY3Qtcm9vdC1tYXJrZXInLFxuICAgICAgICBtYXJrZXJQYXRoOiBtYXJrZXIucGF0aCxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgY29uc3QgcGFyZW50ID0gcGF0aC5kaXJuYW1lKGN1cnJlbnQpO1xuICAgIGlmIChwYXJlbnQgPT09IGN1cnJlbnQpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGRpcmVjdG9yaWVzLFxuICAgICAgICBzdG9wcGVkQXQ6IGN1cnJlbnQsXG4gICAgICAgIHN0b3BSZWFzb246ICdmaWxlc3lzdGVtLXJvb3QnLFxuICAgICAgfTtcbiAgICB9XG4gICAgY3VycmVudCA9IHBhcmVudDtcbiAgfVxufVxuXG4vKipcbiAqIFJldHVybnMgdGhlIHByb2plY3Qgcm9vdCBtYXJrZXIgdXNlZCB0byBzdG9wIGxvY2FsIGJpbiB0cmF2ZXJzYWwuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldFByb2plY3RSb290TWFya2VyKFxuICBkaXJlY3Rvcnk6IHN0cmluZ1xuKTogUHJvbWlzZTxQcm9qZWN0Um9vdE1hcmtlciB8IG51bGw+IHtcbiAgY29uc3QgZ2l0UGF0aCA9IHBhdGguam9pbihkaXJlY3RvcnksICcuZ2l0Jyk7XG5cbiAgdHJ5IHtcbiAgICBhd2FpdCBzdGF0KGdpdFBhdGgpO1xuICAgIHJldHVybiB7IHBhdGg6IGdpdFBhdGggfTtcbiAgfSBjYXRjaCB7fVxuXG4gIHJldHVybiBudWxsO1xufVxuXG4vKipcbiAqIFJldHVybnMgdGhlIHRydXN0ZWQgbG9jYWwgYmluIGRpcmVjdG9yeSB0aGF0IGNvbnRhaW5zIGBmaWxlUGF0aGAsIGlmIGFueS5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gZ2V0TG9jYWxCaW5EaXJlY3RvcnkoXG4gIGZpbGVQYXRoOiBzdHJpbmcsXG4gIGxvY2FsQmluRGlyZWN0b3JpZXM6IHN0cmluZ1tdXG4pOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgY29uc3QgcmVzb2x2ZWRGaWxlUGF0aCA9IHBhdGgucmVzb2x2ZShmaWxlUGF0aCk7XG4gIGxldCBjYW5vbmljYWxGaWxlUGF0aCA9IHJlc29sdmVkRmlsZVBhdGg7XG5cbiAgdHJ5IHtcbiAgICBjYW5vbmljYWxGaWxlUGF0aCA9IHBhdGguam9pbihcbiAgICAgIGF3YWl0IHJlYWxwYXRoKHBhdGguZGlybmFtZShyZXNvbHZlZEZpbGVQYXRoKSksXG4gICAgICBwYXRoLmJhc2VuYW1lKHJlc29sdmVkRmlsZVBhdGgpXG4gICAgKTtcbiAgfSBjYXRjaCB7fVxuXG4gIGZvciAobGV0IGxvY2FsQmluRGlyZWN0b3J5IG9mIGxvY2FsQmluRGlyZWN0b3JpZXMpIHtcbiAgICB0cnkge1xuICAgICAgbG9jYWxCaW5EaXJlY3RvcnkgPSBhd2FpdCByZWFscGF0aChsb2NhbEJpbkRpcmVjdG9yeSk7XG4gICAgfSBjYXRjaCB7fVxuXG4gICAgaWYgKGNhbm9uaWNhbEZpbGVQYXRoLnN0YXJ0c1dpdGgoYCR7bG9jYWxCaW5EaXJlY3Rvcnl9JHtwYXRoLnNlcH1gKSkge1xuICAgICAgcmV0dXJuIGxvY2FsQmluRGlyZWN0b3J5O1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG4vKipcbiAqIERldGVjdHMgd2hldGhlciBgZmlsZVBhdGhgIGlzIGxvY2F0ZWQgaW5zaWRlIGEgYG5vZGVfbW9kdWxlcy8uYmluYCBkaXJlY3RvcnkuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldE5vZGVNb2R1bGVzQmluRGlyZWN0b3J5KFxuICBmaWxlUGF0aDogc3RyaW5nXG4pOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgY29uc3QgY2FuZGlkYXRlRGlyZWN0b3J5ID0gcGF0aC5yZXNvbHZlKHBhdGguZGlybmFtZShmaWxlUGF0aCkpO1xuICBjb25zdCBkaXJlY3RvcmllcyA9IFtjYW5kaWRhdGVEaXJlY3RvcnldO1xuXG4gIHRyeSB7XG4gICAgY29uc3QgY2Fub25pY2FsRGlyZWN0b3J5ID0gYXdhaXQgcmVhbHBhdGgoY2FuZGlkYXRlRGlyZWN0b3J5KTtcblxuICAgIGlmICghZGlyZWN0b3JpZXMuaW5jbHVkZXMoY2Fub25pY2FsRGlyZWN0b3J5KSkge1xuICAgICAgZGlyZWN0b3JpZXMucHVzaChjYW5vbmljYWxEaXJlY3RvcnkpO1xuICAgIH1cbiAgfSBjYXRjaCB7fVxuXG4gIGZvciAoY29uc3QgZGlyZWN0b3J5IG9mIGRpcmVjdG9yaWVzKSB7XG4gICAgaWYgKFxuICAgICAgcGF0aC5iYXNlbmFtZShkaXJlY3RvcnkpID09PSAnLmJpbicgJiZcbiAgICAgIHBhdGguYmFzZW5hbWUocGF0aC5kaXJuYW1lKGRpcmVjdG9yeSkpID09PSAnbm9kZV9tb2R1bGVzJ1xuICAgICkge1xuICAgICAgcmV0dXJuIGRpcmVjdG9yeTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuLyoqXG4gKiBDbGFzc2lmaWVzIGEgY29uY3JldGUgUEFUSCBoaXQgYWZ0ZXIgY29tbWFuZCBsb29rdXAuIFRoaXMgY2F0Y2hlcyBsb2NhbFxuICogYG5vZGVfbW9kdWxlcy8uYmluYCBlbnRyaWVzIHRoYXQgYXJyaXZlZCBmcm9tIHRoZSB1c2VyJ3MgUEFUSCBpbnN0ZWFkIG9mIHRoZVxuICogdHJ1c3RlZCBsb2NhbC1iaW4gZGlzY292ZXJ5IHBoYXNlIGFib3ZlLlxuICovXG5hc3luYyBmdW5jdGlvbiBjbGFzc2lmeVBhdGhMb2NhbEJpbkNhbmRpZGF0ZShcbiAgZmlsZVBhdGg6IHN0cmluZyxcbiAgbG9jYWxCaW5EaXJlY3Rvcmllczogc3RyaW5nW11cbik6IFByb21pc2U8UGF0aExvY2FsQmluQ2FuZGlkYXRlPiB7XG4gIGNvbnN0IGxvY2FsQmluRGlyZWN0b3J5ID0gYXdhaXQgZ2V0TG9jYWxCaW5EaXJlY3RvcnkoXG4gICAgZmlsZVBhdGgsXG4gICAgbG9jYWxCaW5EaXJlY3Rvcmllc1xuICApO1xuXG4gIGlmIChsb2NhbEJpbkRpcmVjdG9yeSkge1xuICAgIHJldHVybiB7IGRpcmVjdG9yeTogbG9jYWxCaW5EaXJlY3RvcnkgfTtcbiAgfVxuXG4gIGNvbnN0IG5vZGVNb2R1bGVzQmluRGlyZWN0b3J5ID0gYXdhaXQgZ2V0Tm9kZU1vZHVsZXNCaW5EaXJlY3RvcnkoZmlsZVBhdGgpO1xuXG4gIGlmICghbm9kZU1vZHVsZXNCaW5EaXJlY3RvcnkpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGNvbnN0IG5vZGVNb2R1bGVzRGlyZWN0b3J5ID0gcGF0aC5kaXJuYW1lKG5vZGVNb2R1bGVzQmluRGlyZWN0b3J5KTtcbiAgY29uc3Qgc2tpcHBlZFJlYXNvbiA9IGF3YWl0IGdldFNraXBwZWROb2RlTW9kdWxlc1JlYXNvbihub2RlTW9kdWxlc0RpcmVjdG9yeSk7XG5cbiAgaWYgKHNraXBwZWRSZWFzb24pIHtcbiAgICByZXR1cm4geyByZWFzb246IGBsb2NhbCBub2RlX21vZHVsZXMgaXMgJHtza2lwcGVkUmVhc29ufWAgfTtcbiAgfVxuXG4gIHJldHVybiB7IHJlYXNvbjogJ2xvY2FsIGJpbiBpcyBvdXRzaWRlIHByb2plY3QgbG9va3VwIGJvdW5kYXJ5JyB9O1xufVxuXG4vKipcbiAqIFZhbGlkYXRlcyB0aGF0IGEgbG9jYWwgYmluIHJlc29sdmVzIHRvIHRoZSBpbnN0YWxsZWQgYHZlcmNlbGAgcGFja2FnZSBiaW4uXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldExvY2FsVmVyY2VsUGFja2FnZUJpbihcbiAgY29tbWFuZDogc3RyaW5nLFxuICBsb2NhbEJpbkRpcmVjdG9yeTogc3RyaW5nXG4pOiBQcm9taXNlPExvY2FsVmVyY2VsUGFja2FnZUJpblJlc3VsdD4ge1xuICBjb25zdCBjb21tYW5kQmFzZSA9IGdldENvbW1hbmRCYXNlKGNvbW1hbmQpO1xuICBjb25zdCBub2RlTW9kdWxlc0RpcmVjdG9yeSA9IHBhdGguZGlybmFtZShsb2NhbEJpbkRpcmVjdG9yeSk7XG5cbiAgaWYgKFxuICAgIGNvbW1hbmRCYXNlICE9PSAndmVyY2VsJyB8fFxuICAgIHBhdGguYmFzZW5hbWUobm9kZU1vZHVsZXNEaXJlY3RvcnkpICE9PSAnbm9kZV9tb2R1bGVzJ1xuICApIHtcbiAgICByZXR1cm4geyByZWFzb246ICdub3QgYSBsb2NhbCB2ZXJjZWwgYmluJyB9O1xuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBsb2NhbFBhY2thZ2UgPSBhd2FpdCBnZXRMb2NhbFZlcmNlbFBhY2thZ2Uobm9kZU1vZHVsZXNEaXJlY3RvcnkpO1xuXG4gICAgaWYgKCdyZWFzb24nIGluIGxvY2FsUGFja2FnZSkge1xuICAgICAgcmV0dXJuIGxvY2FsUGFja2FnZTtcbiAgICB9XG5cbiAgICBjb25zdCBwYWNrYWdlSnNvblJlc3VsdCA9IGF3YWl0IHJlYWRMb2NhbFZlcmNlbFBhY2thZ2VKc29uKFxuICAgICAgbG9jYWxQYWNrYWdlLnJlYWxQYWNrYWdlRGlyZWN0b3J5XG4gICAgKTtcblxuICAgIGlmICgncmVhc29uJyBpbiBwYWNrYWdlSnNvblJlc3VsdCkge1xuICAgICAgcmV0dXJuIHBhY2thZ2VKc29uUmVzdWx0O1xuICAgIH1cblxuICAgIGxvY2FsUGFja2FnZS5wYWNrYWdlSnNvbiA9IHBhY2thZ2VKc29uUmVzdWx0LnBhY2thZ2VKc29uO1xuXG4gICAgcmV0dXJuIGF3YWl0IGdldERlY2xhcmVkTG9jYWxWZXJjZWxQYWNrYWdlQmluKGxvY2FsUGFja2FnZSwgY29tbWFuZEJhc2UpO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7XG4gICAgICByZWFzb246IGBjb3VsZCBub3QgdmFsaWRhdGUgbG9jYWwgdmVyY2VsIHBhY2thZ2U6ICR7Z2V0RXJyb3JNZXNzYWdlKGVycm9yKX1gLFxuICAgIH07XG4gIH1cbn1cblxuLyoqXG4gKiBSZXNvbHZlcyBhbmQgdmFsaWRhdGVzIHRoZSBsb2NhbCBgdmVyY2VsYCBwYWNrYWdlIGRpcmVjdG9yeS5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gZ2V0TG9jYWxWZXJjZWxQYWNrYWdlKFxuICBub2RlTW9kdWxlc0RpcmVjdG9yeTogc3RyaW5nXG4pOiBQcm9taXNlPExvY2FsVmVyY2VsUGFja2FnZSB8IHsgcmVhc29uOiBzdHJpbmcgfT4ge1xuICBjb25zdCBwYWNrYWdlRGlyZWN0b3J5ID0gcGF0aC5qb2luKG5vZGVNb2R1bGVzRGlyZWN0b3J5LCAndmVyY2VsJyk7XG4gIGNvbnN0IHJlYWxOb2RlTW9kdWxlc0RpcmVjdG9yeSA9IGF3YWl0IHJlYWxwYXRoKG5vZGVNb2R1bGVzRGlyZWN0b3J5KTtcbiAgY29uc3QgcmVhbFBhY2thZ2VEaXJlY3RvcnkgPSBhd2FpdCByZWFscGF0aChwYWNrYWdlRGlyZWN0b3J5KTtcblxuICBpZiAoIWlzU3VicGF0aChyZWFsTm9kZU1vZHVsZXNEaXJlY3RvcnksIHJlYWxQYWNrYWdlRGlyZWN0b3J5KSkge1xuICAgIHJldHVybiB7XG4gICAgICByZWFzb246ICdsb2NhbCB2ZXJjZWwgcGFja2FnZSByZXNvbHZlcyBvdXRzaWRlIGxvY2FsIG5vZGVfbW9kdWxlcycsXG4gICAgfTtcbiAgfVxuXG4gIGNvbnN0IHVuc2FmZVBhY2thZ2VEaXJlY3RvcnlSZWFzb24gPSBhd2FpdCBnZXRVbnNhZmVQYWNrYWdlRGlyZWN0b3J5UmVhc29uKFxuICAgIHJlYWxOb2RlTW9kdWxlc0RpcmVjdG9yeSxcbiAgICByZWFsUGFja2FnZURpcmVjdG9yeVxuICApO1xuXG4gIGlmICh1bnNhZmVQYWNrYWdlRGlyZWN0b3J5UmVhc29uKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHJlYXNvbjogYGxvY2FsIHZlcmNlbCBwYWNrYWdlIGlzIHVuc2FmZTogJHt1bnNhZmVQYWNrYWdlRGlyZWN0b3J5UmVhc29ufWAsXG4gICAgfTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcmVhbE5vZGVNb2R1bGVzRGlyZWN0b3J5LFxuICAgIHJlYWxQYWNrYWdlRGlyZWN0b3J5LFxuICAgIHBhY2thZ2VKc29uOiB7fSxcbiAgfTtcbn1cblxuLyoqXG4gKiBSZWFkcyBhbmQgdmFsaWRhdGVzIHRoZSBsb2NhbCBgdmVyY2VsYCBwYWNrYWdlIG1ldGFkYXRhIGZpbGUuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIHJlYWRMb2NhbFZlcmNlbFBhY2thZ2VKc29uKFxuICByZWFsUGFja2FnZURpcmVjdG9yeTogc3RyaW5nXG4pOiBQcm9taXNlPFxuICB7IHBhY2thZ2VKc29uOiB7IG5hbWU/OiB1bmtub3duOyBiaW4/OiB1bmtub3duIH0gfSB8IHsgcmVhc29uOiBzdHJpbmcgfVxuPiB7XG4gIGNvbnN0IHBhY2thZ2VKc29uUGF0aCA9IHBhdGguam9pbihyZWFsUGFja2FnZURpcmVjdG9yeSwgJ3BhY2thZ2UuanNvbicpO1xuICBjb25zdCByZWFsUGFja2FnZUpzb25QYXRoID0gYXdhaXQgcmVhbHBhdGgocGFja2FnZUpzb25QYXRoKTtcblxuICBpZiAoIWlzU3VicGF0aChyZWFsUGFja2FnZURpcmVjdG9yeSwgcmVhbFBhY2thZ2VKc29uUGF0aCkpIHtcbiAgICByZXR1cm4geyByZWFzb246ICdsb2NhbCB2ZXJjZWwgcGFja2FnZS5qc29uIHJlc29sdmVzIG91dHNpZGUgcGFja2FnZScgfTtcbiAgfVxuXG4gIGNvbnN0IHVuc2FmZVBhY2thZ2VKc29uUmVhc29uID0gYXdhaXQgZ2V0VW5zYWZlUGFja2FnZUZpbGVSZWFzb24oXG4gICAgcmVhbFBhY2thZ2VEaXJlY3RvcnksXG4gICAgcmVhbFBhY2thZ2VKc29uUGF0aFxuICApO1xuXG4gIGlmICh1bnNhZmVQYWNrYWdlSnNvblJlYXNvbikge1xuICAgIHJldHVybiB7XG4gICAgICByZWFzb246IGBsb2NhbCB2ZXJjZWwgcGFja2FnZS5qc29uIGlzIHVuc2FmZTogJHt1bnNhZmVQYWNrYWdlSnNvblJlYXNvbn1gLFxuICAgIH07XG4gIH1cblxuICBjb25zdCBwYWNrYWdlSnNvbiA9IEpTT04ucGFyc2UoXG4gICAgYXdhaXQgcmVhZEZpbGUocmVhbFBhY2thZ2VKc29uUGF0aCwgJ3V0ZjgnKVxuICApIGFzIHtcbiAgICBuYW1lPzogdW5rbm93bjtcbiAgICBiaW4/OiB1bmtub3duO1xuICB9O1xuXG4gIGlmIChwYWNrYWdlSnNvbi5uYW1lICE9PSAndmVyY2VsJykge1xuICAgIHJldHVybiB7XG4gICAgICByZWFzb246ICdsb2NhbCB2ZXJjZWwgcGFja2FnZS5qc29uIGRvZXMgbm90IGhhdmUgbmFtZSBcInZlcmNlbFwiJyxcbiAgICB9O1xuICB9XG5cbiAgcmV0dXJuIHsgcGFja2FnZUpzb24gfTtcbn1cblxuLyoqXG4gKiBSZXNvbHZlcyBhbmQgdmFsaWRhdGVzIHRoZSBiaW4gZGVjbGFyZWQgYnkgdGhlIGxvY2FsIGB2ZXJjZWxgIHBhY2thZ2UuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldERlY2xhcmVkTG9jYWxWZXJjZWxQYWNrYWdlQmluKFxuICBsb2NhbFBhY2thZ2U6IExvY2FsVmVyY2VsUGFja2FnZSxcbiAgY29tbWFuZEJhc2U6IHN0cmluZ1xuKTogUHJvbWlzZTxMb2NhbFZlcmNlbFBhY2thZ2VCaW5SZXN1bHQ+IHtcbiAgY29uc3QgeyBwYWNrYWdlSnNvbiwgcmVhbE5vZGVNb2R1bGVzRGlyZWN0b3J5LCByZWFsUGFja2FnZURpcmVjdG9yeSB9ID1cbiAgICBsb2NhbFBhY2thZ2U7XG5cbiAgY29uc3QgYmluVGFyZ2V0ID0gZ2V0UGFja2FnZUJpblRhcmdldChwYWNrYWdlSnNvbiwgY29tbWFuZEJhc2UpO1xuXG4gIGlmICghYmluVGFyZ2V0KSB7XG4gICAgcmV0dXJuIHsgcmVhc29uOiAnbG9jYWwgdmVyY2VsIHBhY2thZ2UgZG9lcyBub3QgZGVjbGFyZSBiaW4udmVyY2VsJyB9O1xuICB9XG5cbiAgY29uc3QgZGVjbGFyZWRCaW5QYXRoID0gcGF0aC5yZXNvbHZlKHJlYWxQYWNrYWdlRGlyZWN0b3J5LCBiaW5UYXJnZXQpO1xuICBjb25zdCByZWFsRGVjbGFyZWRCaW5QYXRoID0gYXdhaXQgcmVhbHBhdGgoZGVjbGFyZWRCaW5QYXRoKTtcblxuICBpZiAoIWlzU3VicGF0aChyZWFsUGFja2FnZURpcmVjdG9yeSwgcmVhbERlY2xhcmVkQmluUGF0aCkpIHtcbiAgICByZXR1cm4geyByZWFzb246ICdsb2NhbCB2ZXJjZWwgcGFja2FnZSBiaW4gcmVzb2x2ZXMgb3V0c2lkZSBwYWNrYWdlJyB9O1xuICB9XG5cbiAgY29uc3QgdW5zYWZlUGFja2FnZUJpblJlYXNvbiA9IGF3YWl0IGdldFVuc2FmZVBhY2thZ2VCaW5SZWFzb24oXG4gICAgcmVhbE5vZGVNb2R1bGVzRGlyZWN0b3J5LFxuICAgIHJlYWxQYWNrYWdlRGlyZWN0b3J5LFxuICAgIHJlYWxEZWNsYXJlZEJpblBhdGhcbiAgKTtcblxuICBpZiAodW5zYWZlUGFja2FnZUJpblJlYXNvbikge1xuICAgIHJldHVybiB7XG4gICAgICByZWFzb246IGBsb2NhbCB2ZXJjZWwgcGFja2FnZSBiaW4gaXMgdW5zYWZlOiAke3Vuc2FmZVBhY2thZ2VCaW5SZWFzb259YCxcbiAgICB9O1xuICB9XG5cbiAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09ICd3aW4zMicgJiYgIWlzTm9kZVNjcmlwdChyZWFsRGVjbGFyZWRCaW5QYXRoKSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBhY2Nlc3MocmVhbERlY2xhcmVkQmluUGF0aCwgY29uc3RhbnRzLkZfT0sgfCBjb25zdGFudHMuWF9PSyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJlYXNvbjogYGxvY2FsIHZlcmNlbCBwYWNrYWdlIGJpbiBpcyBub3QgZXhlY3V0YWJsZTogJHtnZXRFcnJvck1lc3NhZ2UoZXJyb3IpfWAsXG4gICAgICB9O1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7IGJpblBhdGg6IHJlYWxEZWNsYXJlZEJpblBhdGggfTtcbn1cblxuLyoqXG4gKiBSZWFkcyB0aGUgZGVjbGFyZWQgYmluIHRhcmdldCBmb3IgdGhlIHJlcXVlc3RlZCBjb21tYW5kIGZyb20gcGFja2FnZSBkYXRhLlxuICovXG5mdW5jdGlvbiBnZXRQYWNrYWdlQmluVGFyZ2V0KFxuICBwYWNrYWdlSnNvbjogeyBiaW4/OiB1bmtub3duIH0sXG4gIGNvbW1hbmQ6IHN0cmluZ1xuKTogc3RyaW5nIHwgbnVsbCB7XG4gIGNvbnN0IGJpbiA9IHBhY2thZ2VKc29uLmJpbjtcblxuICBpZiAodHlwZW9mIGJpbiA9PT0gJ3N0cmluZycpIHtcbiAgICByZXR1cm4gY29tbWFuZCA9PT0gJ3ZlcmNlbCcgPyBiaW4gOiBudWxsO1xuICB9XG5cbiAgaWYgKGJpbiAmJiB0eXBlb2YgYmluID09PSAnb2JqZWN0Jykge1xuICAgIGNvbnN0IHRhcmdldCA9IChiaW4gYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pW2NvbW1hbmRdO1xuXG4gICAgaWYgKHR5cGVvZiB0YXJnZXQgPT09ICdzdHJpbmcnKSB7XG4gICAgICByZXR1cm4gdGFyZ2V0O1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG4vKipcbiAqIEJ1aWxkcyB0aGUgY2FjaGUga2V5IGZvciBhIGxvb2t1cCByb290ZWQgYXQgYGN3ZGAgYW5kIGEgUEFUSCB2YWx1ZS5cbiAqL1xuZnVuY3Rpb24gZ2V0Q2xpSW52b2NhdGlvbkNhY2hlS2V5KFxuICBjd2Q6IHN0cmluZyxcbiAgcGF0aFZhbHVlOiBzdHJpbmcsXG4gIGxvY2FsQmluOiBib29sZWFuXG4pOiBzdHJpbmcge1xuICByZXR1cm4gYCR7Y3dkfVxcMCR7cGF0aFZhbHVlfVxcMCR7bG9jYWxCaW4gPyAnbG9jYWwtYmluJyA6ICdwYXRoLW9ubHknfWA7XG59XG4iLCAiaW1wb3J0IHBhdGggZnJvbSAnbm9kZTpwYXRoJztcbmltcG9ydCBleGVjYSBmcm9tICdleGVjYSc7XG5pbXBvcnQgeyBnZXRFbnZQYXRoLCBwcmVwZW5kUGF0aEVudHJpZXMsIHNldEVudlBhdGggfSBmcm9tICcuL2VudnBhdGgnO1xuaW1wb3J0IHtcbiAgYXNzZXJ0VmFsaWRDd2QsXG4gIGdldENsaU5vdEZvdW5kTWVzc2FnZSxcbiAgdG9WZXJjZWxDbGlFcnJvcixcbiAgVmVyY2VsQ2xpRXJyb3IsXG59IGZyb20gJy4vZXJyb3JzJztcbmltcG9ydCB7XG4gIGNsZWFyQ2FjaGVkQ2xpSW52b2NhdGlvbixcbiAgZ2V0TG9jYWxCaW5TZWFyY2gsXG4gIHJlc29sdmVDYWNoZWRDbGlJbnZvY2F0aW9uLFxuICBzdHJpcENoZWNrb3V0UGF0aEVudHJpZXMsXG4gIHRvVmVyY2VsQ2xpSW52b2NhdGlvbixcbn0gZnJvbSAnLi9sb29rdXAnO1xuaW1wb3J0IHR5cGUge1xuICBFeGVjVmVyY2VsQ2xpT3B0aW9ucyxcbiAgRXhlY1ZlcmNlbENsaVJlc3VsdCxcbiAgVmVyY2VsQ2xpSW52b2NhdGlvbixcbn0gZnJvbSAnLi90eXBlcyc7XG5cbi8qKlxuICogRXhlY2Egb3B0aW9uIHN1YnNldCBleHRlbmRlZCBmb3IgcnVudGltZSBvcHRpb25zIG1pc3NpbmcgZnJvbSBpdHMgdjUgdHlwZXMuXG4gKi9cbnR5cGUgRXhlY2FPcHRpb25zID0gZXhlY2EuT3B0aW9ucyAmIHtcbiAgc2lnbmFsPzogQWJvcnRTaWduYWw7XG4gIHdpbmRvd3NIaWRlPzogYm9vbGVhbjtcbn07XG5cbi8qKlxuICogUmVzb2x2ZXMgYW5kIGV4ZWN1dGVzIHRoZSBWZXJjZWwgQ0xJIHdpdGggdGhlIHByb3ZpZGVkIGFyZ3VtZW50cy5cbiAqXG4gKiBUaGUgZXhlY3V0aW9uIGVudmlyb25tZW50IGlzIGFkanVzdGVkIHNvIGxvY2FsIGBub2RlX21vZHVsZXMvLmJpbmBcbiAqIGRpcmVjdG9yaWVzIGFuZCB0aGUgY3VycmVudCBOb2RlIGV4ZWN1dGFibGUgcmVtYWluIGF2YWlsYWJsZSBldmVuIHdoZW4gYVxuICogY2FsbGVyIHBhc3NlcyBhIHNhbml0aXplZCBgUEFUSGAuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBleGVjVmVyY2VsQ2xpKFxuICBhcmdzOiBzdHJpbmdbXSxcbiAgb3B0aW9uczogRXhlY1ZlcmNlbENsaU9wdGlvbnMgPSB7fVxuKTogUHJvbWlzZTxFeGVjVmVyY2VsQ2xpUmVzdWx0PiB7XG4gIGNvbnN0IGN3ZCA9IHBhdGgucmVzb2x2ZShvcHRpb25zLmN3ZCA/PyBwcm9jZXNzLmN3ZCgpKTtcbiAgYXdhaXQgYXNzZXJ0VmFsaWRDd2QoY3dkKTtcbiAgY29uc3QgZW52ID0gbWVyZ2VFeGVjRW52KG9wdGlvbnMuZW52KTtcbiAgY29uc3QgcGF0aFZhbHVlID0gZ2V0RW52UGF0aChlbnYpO1xuICBjb25zdCBsb2NhbEJpbiA9IG9wdGlvbnMubG9jYWxCaW4gIT09IGZhbHNlO1xuXG4gIHRyeSB7XG4gICAgcmV0dXJuIGF3YWl0IGV4ZWNSZXNvbHZlZFZlcmNlbENsaShcbiAgICAgIGFyZ3MsXG4gICAgICBvcHRpb25zLFxuICAgICAgY3dkLFxuICAgICAgZW52LFxuICAgICAgcGF0aFZhbHVlLFxuICAgICAgbG9jYWxCaW5cbiAgICApO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGlmIChcbiAgICAgIGVycm9yIGluc3RhbmNlb2YgVmVyY2VsQ2xpRXJyb3IgJiZcbiAgICAgIGVycm9yLmNvZGUgPT09ICdWRVJDRUxfQ0xJX05PVF9GT1VORCdcbiAgICApIHtcbiAgICAgIGNsZWFyQ2FjaGVkQ2xpSW52b2NhdGlvbihjd2QsIHBhdGhWYWx1ZSwgbG9jYWxCaW4pO1xuICAgICAgcmV0dXJuIGF3YWl0IGV4ZWNSZXNvbHZlZFZlcmNlbENsaShcbiAgICAgICAgYXJncyxcbiAgICAgICAgb3B0aW9ucyxcbiAgICAgICAgY3dkLFxuICAgICAgICBlbnYsXG4gICAgICAgIHBhdGhWYWx1ZSxcbiAgICAgICAgbG9jYWxCaW5cbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhyb3cgZXJyb3I7XG4gIH1cbn1cblxuLyoqXG4gKiBSZXNvbHZlcyBvbmUgQ0xJIGludm9jYXRpb24gYW5kIGV4ZWN1dGVzIGl0IG9uY2UuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGV4ZWNSZXNvbHZlZFZlcmNlbENsaShcbiAgYXJnczogc3RyaW5nW10sXG4gIG9wdGlvbnM6IEV4ZWNWZXJjZWxDbGlPcHRpb25zLFxuICBjd2Q6IHN0cmluZyxcbiAgZW52OiBOb2RlSlMuUHJvY2Vzc0VudixcbiAgcGF0aFZhbHVlOiBzdHJpbmcsXG4gIGxvY2FsQmluOiBib29sZWFuXG4pOiBQcm9taXNlPEV4ZWNWZXJjZWxDbGlSZXN1bHQ+IHtcbiAgY29uc3QgaW52b2NhdGlvbiA9IGF3YWl0IHJlc29sdmVJbnZvY2F0aW9uT3JUaHJvdyhjd2QsIHBhdGhWYWx1ZSwgbG9jYWxCaW4pO1xuXG4gIHRyeSB7XG4gICAgY29uc3QgZXhlY2FPcHRpb25zOiBFeGVjYU9wdGlvbnMgPSB7XG4gICAgICBpbnB1dDogb3B0aW9ucy5pbnB1dCxcbiAgICAgIHN0ZGlvOiBvcHRpb25zLnN0ZGlvLFxuICAgICAgc3RkaW46IG9wdGlvbnMuc3RkaW4sXG4gICAgICBzdGRvdXQ6IG9wdGlvbnMuc3Rkb3V0LFxuICAgICAgc3RkZXJyOiBvcHRpb25zLnN0ZGVycixcbiAgICAgIHRpbWVvdXQ6IG9wdGlvbnMudGltZW91dCxcbiAgICAgIGN3ZCxcbiAgICAgIGVudjogYXdhaXQgYnVpbGRDaGlsZEVudlBhdGgoY3dkLCBlbnYsIGxvY2FsQmluKSxcbiAgICAgIHdpbmRvd3NIaWRlOiB0cnVlLFxuICAgIH07XG5cbiAgICBpZiAob3B0aW9ucy5zaWduYWwpIHtcbiAgICAgIGV4ZWNhT3B0aW9ucy5zaWduYWwgPSBvcHRpb25zLnNpZ25hbDtcbiAgICB9XG5cbiAgICBjb25zdCB7IHN0ZG91dCwgc3RkZXJyIH0gPSBhd2FpdCBleGVjYShcbiAgICAgIGludm9jYXRpb24uY29tbWFuZCxcbiAgICAgIFsuLi5pbnZvY2F0aW9uLmNvbW1hbmRBcmdzLCAuLi5hcmdzXSxcbiAgICAgIGV4ZWNhT3B0aW9uc1xuICAgICk7XG5cbiAgICByZXR1cm4geyBzdGRvdXQsIHN0ZGVyciwgaW52b2NhdGlvbiB9O1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHRocm93IHRvVmVyY2VsQ2xpRXJyb3IoaW52b2NhdGlvbiwgZXJyb3IpO1xuICB9XG59XG5cbi8qKlxuICogUmVzb2x2ZXMgdGhlIGNhY2hlZCBDTEkgaW52b2NhdGlvbiBvciB0aHJvd3Mgd2l0aCByZXNvbHV0aW9uIGRpYWdub3N0aWNzLlxuICovXG5hc3luYyBmdW5jdGlvbiByZXNvbHZlSW52b2NhdGlvbk9yVGhyb3coXG4gIGN3ZDogc3RyaW5nLFxuICBwYXRoVmFsdWU6IHN0cmluZyxcbiAgbG9jYWxCaW46IGJvb2xlYW5cbik6IFByb21pc2U8VmVyY2VsQ2xpSW52b2NhdGlvbj4ge1xuICBjb25zdCByZXNvbHV0aW9uID0gYXdhaXQgcmVzb2x2ZUNhY2hlZENsaUludm9jYXRpb24oY3dkLCBwYXRoVmFsdWUsIGxvY2FsQmluKTtcblxuICBpZiAoIXJlc29sdXRpb24uZm91bmQpIHtcbiAgICB0aHJvdyBuZXcgVmVyY2VsQ2xpRXJyb3Ioe1xuICAgICAgY29kZTogJ1ZFUkNFTF9DTElfTk9UX0ZPVU5EJyxcbiAgICAgIG1lc3NhZ2U6IGdldENsaU5vdEZvdW5kTWVzc2FnZShyZXNvbHV0aW9uLmRpYWdub3N0aWNzKSxcbiAgICB9KTtcbiAgfVxuXG4gIHJldHVybiB0b1ZlcmNlbENsaUludm9jYXRpb24ocmVzb2x1dGlvbik7XG59XG5cbi8qKlxuICogTWVyZ2VzIGEgY2FsbGVyLXByb3ZpZGVkIGVudmlyb25tZW50IG92ZXIgdGhlIGN1cnJlbnQgcHJvY2VzcyBlbnZpcm9ubWVudC5cbiAqL1xuZnVuY3Rpb24gbWVyZ2VFeGVjRW52KGVudj86IE5vZGVKUy5Qcm9jZXNzRW52KTogTm9kZUpTLlByb2Nlc3NFbnYge1xuICBpZiAoIWVudikge1xuICAgIHJldHVybiBwcm9jZXNzLmVudjtcbiAgfVxuXG4gIHJldHVybiB7IC4uLnByb2Nlc3MuZW52LCAuLi5lbnYgfTtcbn1cblxuLyoqXG4gKiBCdWlsZHMgdGhlIGNoaWxkIGVudmlyb25tZW50IHdpdGggdGhlIE5vZGUgZXhlY3V0YWJsZSBkaXJlY3Rvcnkgb24gUEFUSC5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gYnVpbGRDaGlsZEVudlBhdGgoXG4gIGN3ZDogc3RyaW5nLFxuICBlbnY6IE5vZGVKUy5Qcm9jZXNzRW52ID0gcHJvY2Vzcy5lbnYsXG4gIGxvY2FsQmluID0gdHJ1ZVxuKTogUHJvbWlzZTxOb2RlSlMuUHJvY2Vzc0Vudj4ge1xuICBjb25zdCBsb2NhbFBhdGggPSBhd2FpdCBidWlsZENoaWxkUGF0aFZhbHVlKGN3ZCwgZ2V0RW52UGF0aChlbnYpLCBsb2NhbEJpbik7XG5cbiAgcmV0dXJuIHNldEVudlBhdGgoXG4gICAgZW52LFxuICAgIHByZXBlbmRQYXRoRW50cmllcyhsb2NhbFBhdGgsIFtwYXRoLmRpcm5hbWUocHJvY2Vzcy5leGVjUGF0aCldKVxuICApO1xufVxuXG4vKipcbiAqIFByZXBlbmRzIHRydXN0ZWQgbG9jYWwgYmlucyBvciByZW1vdmVzIGNoZWNrb3V0IGVudHJpZXMgZnJvbSBhIFBBVEggdmFsdWUuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGJ1aWxkQ2hpbGRQYXRoVmFsdWUoXG4gIGN3ZDogc3RyaW5nLFxuICBwYXRoVmFsdWUgPSAnJyxcbiAgbG9jYWxCaW4gPSB0cnVlXG4pOiBQcm9taXNlPHN0cmluZz4ge1xuICBjb25zdCBsb2NhbEJpblNlYXJjaCA9IGF3YWl0IGdldExvY2FsQmluU2VhcmNoKGN3ZCk7XG5cbiAgaWYgKGxvY2FsQmluKSB7XG4gICAgcmV0dXJuIHByZXBlbmRQYXRoRW50cmllcyhwYXRoVmFsdWUsIGxvY2FsQmluU2VhcmNoLmRpcmVjdG9yaWVzKTtcbiAgfVxuXG4gIGNvbnN0IHN0cmlwcGVkID0gYXdhaXQgc3RyaXBDaGVja291dFBhdGhFbnRyaWVzKFxuICAgIGN3ZCxcbiAgICBwYXRoVmFsdWUsXG4gICAgbG9jYWxCaW5TZWFyY2guZGlhZ25vc3RpY3NcbiAgKTtcblxuICByZXR1cm4gc3RyaXBwZWQucGF0aFZhbHVlO1xufVxuIiwgImV4cG9ydCB7IFZlcmNlbENsaUVycm9yIH0gZnJvbSAnLi9lcnJvcnMnO1xuZXhwb3J0IHsgZXhlY1ZlcmNlbENsaSB9IGZyb20gJy4vZXhlYyc7XG5leHBvcnQgeyBjbGVhclZlcmNlbENsaUxvb2t1cENhY2hlLCBmaW5kVmVyY2VsQ2xpIH0gZnJvbSAnLi9sb29rdXAnO1xuZXhwb3J0IHR5cGUge1xuICBFeGVjVmVyY2VsQ2xpT3B0aW9ucyxcbiAgRXhlY1ZlcmNlbENsaVJlc3VsdCxcbiAgRmluZFZlcmNlbENsaU9wdGlvbnMsXG4gIFZlcmNlbENsaUVycm9yQ29kZSxcbiAgVmVyY2VsQ2xpSW52b2NhdGlvbixcbn0gZnJvbSAnLi90eXBlcyc7XG4iLCAiLyogZXNsaW50LWVudiBlczYsIG5vZGUgKi9cbi8vICMgc3BlbGwtY2hlY2tlcjppZ25vcmUgSG9tZURyaXZlIEhvbWVQYXRoIExvY2FsQXBwRGF0YSBVc2VyUHJvZmlsZSBXaW5EaXJcbid1c2Ugc3RyaWN0JztcblxuY29uc3Qgb3MgPSByZXF1aXJlKCdvcycpO1xuY29uc3QgcGF0aHMgPSByZXF1aXJlKCdwYXRoJyk7XG5cbmNvbnN0IGlzV2luT1MgPSAvXndpbi9pLnRlc3QocHJvY2Vzcy5wbGF0Zm9ybSk7XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZV9wYXRoKHBhdGgpIHtcblx0cmV0dXJuIHBhdGhzLm5vcm1hbGl6ZShwYXRocy5qb2luKHBhdGgsICcuJykpO1xufVxuXG5jb25zdCBiYXNlID0gKCkgPT4ge1xuXHRjb25zdCB7IGVudiB9ID0gcHJvY2VzcztcblxuXHRjb25zdCBvYmplY3QgPSB7fTtcblxuXHRvYmplY3QuaG9tZSA9ICgpID0+IG5vcm1hbGl6ZV9wYXRoKG9zLmhvbWVkaXIgPyBvcy5ob21lZGlyKCkgOiBlbnYuSE9NRSk7XG5cblx0b2JqZWN0LnRlbXAgPSAoKSA9PiBub3JtYWxpemVfcGF0aChvcy50bXBkaXIgPyBvcy50bXBkaXIoKSA6IGVudi5UTVBESVIgfHwgZW52LlRFTVAgfHwgZW52LlRNUCk7XG5cblx0cmV0dXJuIG9iamVjdDtcbn07XG5cbmNvbnN0IHdpbmRvd3MgPSAoKSA9PiB7XG5cdGNvbnN0IHsgZW52IH0gPSBwcm9jZXNzO1xuXG5cdGNvbnN0IG9iamVjdCA9IHt9O1xuXG5cdG9iamVjdC5ob21lID0gKCkgPT5cblx0XHRub3JtYWxpemVfcGF0aChcblx0XHRcdG9zLmhvbWVkaXJcblx0XHRcdFx0PyBvcy5ob21lZGlyKClcblx0XHRcdFx0OiBlbnYuVVNFUlBST0ZJTEUgfHwgcGF0aHMuam9pbihlbnYuSE9NRURSSVZFLCBlbnYuSE9NRVBBVEgpIHx8IGVudi5IT01FXG5cdFx0KTtcblxuXHRvYmplY3QudGVtcCA9ICgpID0+XG5cdFx0bm9ybWFsaXplX3BhdGgoXG5cdFx0XHRvcy50bXBkaXJcblx0XHRcdFx0PyBvcy50bXBkaXIoKVxuXHRcdFx0XHQ6IGVudi5URU1QIHx8XG5cdFx0XHRcdFx0XHRlbnYuVE1QIHx8XG5cdFx0XHRcdFx0XHRwYXRocy5qb2luKGVudi5MT0NBTEFQUERBVEEgfHwgZW52LlN5c3RlbVJvb3QgfHwgZW52LndpbmRpciwgJ1RlbXAnKVxuXHRcdCk7XG5cblx0cmV0dXJuIG9iamVjdDtcbn07XG5cbmNsYXNzIF9PU1BhdGhzIHtcblx0Y29uc3RydWN0b3IoKSB7XG5cdFx0Y29uc3QgT1NQYXRocyA9IGZ1bmN0aW9uICgpIHtcblx0XHRcdHJldHVybiBuZXcgX09TUGF0aHMoKTtcblx0XHR9O1xuXG5cdFx0dGhpcy5fZm4gPSBPU1BhdGhzO1xuXG5cdFx0Ly8gQ29ubmVjdCB0byBwbGF0Zm9ybS1zcGVjaWZpYyBBUEkgZnVuY3Rpb25zIGJ5IGV4dGVuc2lvblxuXHRcdGNvbnN0IGV4dGVuc2lvbiA9IGlzV2luT1MgPyB3aW5kb3dzKCkgOiBiYXNlKCk7XG5cdFx0T2JqZWN0LmtleXMoZXh0ZW5zaW9uKS5mb3JFYWNoKChrZXkpID0+IHtcblx0XHRcdHRoaXMuX2ZuW2tleV0gPSBleHRlbnNpb25ba2V5XTtcblx0XHR9KTtcblxuXHRcdHJldHVybiB0aGlzLl9mbjtcblx0fVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9IG5ldyBfT1NQYXRocygpO1xuIiwgIi8vICMgc3BlbGwtY2hlY2tlcjppZ25vcmUgbWFjb3MgQVBQREFUQSBMT0NBTEFQUERBVEFcbi8qIGVzbGludC1lbnYgZXM2LCBub2RlICovXG4ndXNlIHN0cmljdCc7XG5cbmNvbnN0IHBhdGggPSByZXF1aXJlKCdwYXRoJyk7XG5cbmNvbnN0IG9zUGF0aHMgPSByZXF1aXJlKCdvcy1wYXRocycpO1xuXG4vLyBYREcgcmVmZXJlbmNlc1xuLy8gIyByZWY6IDxodHRwczovL3NwZWNpZmljYXRpb25zLmZyZWVkZXNrdG9wLm9yZy9iYXNlZGlyLXNwZWMvYmFzZWRpci1zcGVjLWxhdGVzdC5odG1sPiBAQCA8aHR0cHM6Ly9hcmNoaXZlLmlzL2FBaHR3PlxuLy8gIyByZWY6IDxodHRwczovL3NwZWNpZmljYXRpb25zLmZyZWVkZXNrdG9wLm9yZy9iYXNlZGlyLXNwZWMvbGF0ZXN0L2FyMDFzMDMuaHRtbD4gQEAgPGh0dHBzOi8vYXJjaGl2ZS5pcy83TjBUTj5cbi8vICMgcmVmOiA8aHR0cHM6Ly93aWtpLmFyY2hsaW51eC5vcmcvaW5kZXgucGhwL1hER19CYXNlX0RpcmVjdG9yeT4gQEAgPGh0dHBzOi8vYXJjaGl2ZS5pcy9WZE85bj5cbi8vICMgcmVmOiA8aHR0cHM6Ly93aWtpLmRlYmlhbi5vcmcvWERHQmFzZURpcmVjdG9yeVNwZWNpZmljYXRpb24jc3RhdGU+IEBAIDxodHRwOi8vYXJjaGl2ZS5pcy9wYWhJZD5cbi8vICMgcmVmOiA8aHR0cHM6Ly9wbG91bS5uZXQvMjA3LW1vZGlmeS15b3VyLWFwcGxpY2F0aW9uLXRvLXVzZS14ZGctZm9sZGVycz4gQEAgPGh0dHBzOi8vYXJjaGl2ZS5pcy9mNDNHaz5cblxuY29uc3QgbGludXggPSAoKSA9PiB7XG5cdGNvbnN0IG9iamVjdCA9IHt9O1xuXG5cdG9iamVjdC5jYWNoZSA9ICgpID0+XG5cdFx0cHJvY2Vzcy5lbnYuWERHX0NBQ0hFX0hPTUUgfHwgcGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnLmNhY2hlJyk7XG5cdG9iamVjdC5jb25maWcgPSAoKSA9PlxuXHRcdHByb2Nlc3MuZW52LlhER19DT05GSUdfSE9NRSB8fCBwYXRoLmpvaW4ob3NQYXRocy5ob21lKCkgfHwgb3NQYXRocy50ZW1wKCksICcuY29uZmlnJyk7XG5cdG9iamVjdC5kYXRhID0gKCkgPT5cblx0XHRwcm9jZXNzLmVudi5YREdfREFUQV9IT01FIHx8IHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJy5sb2NhbCcsICdzaGFyZScpO1xuXHRvYmplY3QucnVudGltZSA9ICgpID0+IHByb2Nlc3MuZW52LlhER19SVU5USU1FX0RJUiB8fCB1bmRlZmluZWQ7XG5cdG9iamVjdC5zdGF0ZSA9ICgpID0+XG5cdFx0cHJvY2Vzcy5lbnYuWERHX1NUQVRFX0hPTUUgfHwgcGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnLmxvY2FsJywgJ3N0YXRlJyk7XG5cblx0cmV0dXJuIG9iamVjdDtcbn07XG5cbmNvbnN0IG1hY29zID0gKCkgPT4ge1xuXHRjb25zdCBvYmplY3QgPSB7fTtcblxuXHRvYmplY3QuY2FjaGUgPSAoKSA9PlxuXHRcdHByb2Nlc3MuZW52LlhER19DQUNIRV9IT01FIHx8XG5cdFx0cGF0aC5qb2luKHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJ0xpYnJhcnknKSwgJ0NhY2hlcycpO1xuXHRvYmplY3QuY29uZmlnID0gKCkgPT5cblx0XHRwcm9jZXNzLmVudi5YREdfQ09ORklHX0hPTUUgfHxcblx0XHRwYXRoLmpvaW4ocGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnTGlicmFyeScpLCAnUHJlZmVyZW5jZXMnKTtcblx0b2JqZWN0LmRhdGEgPSAoKSA9PlxuXHRcdHByb2Nlc3MuZW52LlhER19EQVRBX0hPTUUgfHxcblx0XHRwYXRoLmpvaW4ocGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnTGlicmFyeScpLCAnQXBwbGljYXRpb24gU3VwcG9ydCcpO1xuXHRvYmplY3QucnVudGltZSA9ICgpID0+IHByb2Nlc3MuZW52LlhER19SVU5USU1FX0RJUiB8fCB1bmRlZmluZWQ7XG5cdG9iamVjdC5zdGF0ZSA9ICgpID0+XG5cdFx0cHJvY2Vzcy5lbnYuWERHX1NUQVRFX0hPTUUgfHxcblx0XHRwYXRoLmpvaW4ocGF0aC5qb2luKG9zUGF0aHMuaG9tZSgpIHx8IG9zUGF0aHMudGVtcCgpLCAnTGlicmFyeScpLCAnU3RhdGUnKTtcblxuXHRyZXR1cm4gb2JqZWN0O1xufTtcblxuY29uc3Qgd2luZG93cyA9ICgpID0+IHtcblx0Y29uc3Qgb2JqZWN0ID0ge307XG5cdC8vICMgcmVmOiA8aHR0cHM6Ly93d3cudGhld2luZG93c2NsdWIuY29tL2xvY2FsLWxvY2Fsbm93LXJvYW1pbmctZm9sZGVycy13aW5kb3dzLTEwPiBAQCA8aHR0cDovL2FyY2hpdmUuaXMvdERFUGw+XG5cdC8vIExvY2F0aW9ucyBmb3IgY2FjaGUvY29uZmlnL2RhdGEvc3RhdGUgYXJlIGludmVudGVkIChXaW5kb3dzIGRvZXNuJ3QgaGF2ZSBhIHBvcHVsYXIgY29udmVudGlvbilcblxuXHRvYmplY3QuY2FjaGUgPSAoKSA9PiB7XG5cdFx0Y29uc3QgbG9jYWxBcHBEYXRhID1cblx0XHRcdHByb2Nlc3MuZW52LkxPQ0FMQVBQREFUQSB8fCBwYXRoLmpvaW4ob3NQYXRocy5ob21lKCkgfHwgb3NQYXRocy50ZW1wKCksICdBcHBEYXRhJywgJ0xvY2FsJyk7IC8vIFwiQXBwRGF0YS9Mb2NhbFwiIGNvbnRhaW5zIGxvY2FsLW1hY2hpbmUtb25seSB1c2VyIGRhdGFcblx0XHRyZXR1cm4gcHJvY2Vzcy5lbnYuWERHX0NBQ0hFX0hPTUUgfHwgcGF0aC5qb2luKGxvY2FsQXBwRGF0YSwgJ3hkZy5jYWNoZScpO1xuXHR9O1xuXG5cdG9iamVjdC5jb25maWcgPSAoKSA9PiB7XG5cdFx0Y29uc3QgYXBwRGF0YSA9XG5cdFx0XHRwcm9jZXNzLmVudi5BUFBEQVRBIHx8IHBhdGguam9pbihvc1BhdGhzLmhvbWUoKSB8fCBvc1BhdGhzLnRlbXAoKSwgJ0FwcERhdGEnLCAnUm9hbWluZycpOyAvLyBcIkFwcERhdGEvUm9hbWluZ1wiIGNvbnRhaW5zIGRhdGEgd2hpY2ggbWF5IGZvbGxvdyB1c2VyIGJldHdlZW4gbWFjaGluZXNcblx0XHRyZXR1cm4gcHJvY2Vzcy5lbnYuWERHX0NPTkZJR19IT01FIHx8IHBhdGguam9pbihhcHBEYXRhLCAneGRnLmNvbmZpZycpO1xuXHR9O1xuXG5cdG9iamVjdC5kYXRhID0gKCkgPT4ge1xuXHRcdGNvbnN0IGFwcERhdGEgPVxuXHRcdFx0cHJvY2Vzcy5lbnYuQVBQREFUQSB8fCBwYXRoLmpvaW4ob3NQYXRocy5ob21lKCkgfHwgb3NQYXRocy50ZW1wKCksICdBcHBEYXRhJywgJ1JvYW1pbmcnKTsgLy8gXCJBcHBEYXRhL1JvYW1pbmdcIiBjb250YWlucyBkYXRhIHdoaWNoIG1heSBmb2xsb3cgdXNlciBiZXR3ZWVuIG1hY2hpbmVzXG5cdFx0cmV0dXJuIHByb2Nlc3MuZW52LlhER19EQVRBX0hPTUUgfHwgcGF0aC5qb2luKGFwcERhdGEsICd4ZGcuZGF0YScpO1xuXHR9O1xuXG5cdG9iamVjdC5ydW50aW1lID0gKCkgPT4gcHJvY2Vzcy5lbnYuWERHX1JVTlRJTUVfRElSIHx8IHVuZGVmaW5lZDtcblxuXHRvYmplY3Quc3RhdGUgPSAoKSA9PiB7XG5cdFx0Y29uc3QgbG9jYWxBcHBEYXRhID1cblx0XHRcdHByb2Nlc3MuZW52LkxPQ0FMQVBQREFUQSB8fCBwYXRoLmpvaW4ob3NQYXRocy5ob21lKCkgfHwgb3NQYXRocy50ZW1wKCksICdBcHBEYXRhJywgJ0xvY2FsJyk7IC8vIFwiQXBwRGF0YS9Mb2NhbFwiIGNvbnRhaW5zIGxvY2FsLW1hY2hpbmUtb25seSB1c2VyIGRhdGFcblx0XHRyZXR1cm4gcHJvY2Vzcy5lbnYuWERHX1NUQVRFX0hPTUUgfHwgcGF0aC5qb2luKGxvY2FsQXBwRGF0YSwgJ3hkZy5zdGF0ZScpO1xuXHR9O1xuXG5cdHJldHVybiBvYmplY3Q7XG59O1xuXG5jb25zdCBfWERHUG9ydGFibGUgPSAoKSA9PiB7XG5cdGNvbnN0IFhER1BvcnRhYmxlID0gZnVuY3Rpb24gKCkge1xuXHRcdHJldHVybiBfWERHUG9ydGFibGUoKTtcblx0fTtcblxuXHRsZXQgZXh0ZW5zaW9uID0ge307XG5cdGlmICgvXmRhcndpbiQvaS50ZXN0KHByb2Nlc3MucGxhdGZvcm0pKSB7XG5cdFx0ZXh0ZW5zaW9uID0gbWFjb3MoKTtcblx0fSBlbHNlIGlmICgvXndpbi9pLnRlc3QocHJvY2Vzcy5wbGF0Zm9ybSkpIHtcblx0XHRleHRlbnNpb24gPSB3aW5kb3dzKCk7XG5cdH0gZWxzZSB7XG5cdFx0ZXh0ZW5zaW9uID0gbGludXgoKTtcblx0fVxuXG5cdGV4dGVuc2lvbi5jb25maWdEaXJzID0gKCkgPT4ge1xuXHRcdGNvbnN0IGRpcnMgPSBbXTtcblx0XHRkaXJzLnB1c2goZXh0ZW5zaW9uLmNvbmZpZygpKTtcblx0XHRpZiAocHJvY2Vzcy5lbnYuWERHX0NPTkZJR19ESVJTKSB7XG5cdFx0XHRkaXJzLnB1c2goLi4ucHJvY2Vzcy5lbnYuWERHX0NPTkZJR19ESVJTLnNwbGl0KHBhdGguZGVsaW1pdGVyKSk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGRpcnM7XG5cdH07XG5cblx0ZXh0ZW5zaW9uLmRhdGFEaXJzID0gKCkgPT4ge1xuXHRcdGNvbnN0IGRpcnMgPSBbXTtcblx0XHRkaXJzLnB1c2goZXh0ZW5zaW9uLmRhdGEoKSk7XG5cdFx0aWYgKHByb2Nlc3MuZW52LlhER19EQVRBX0RJUlMpIHtcblx0XHRcdGRpcnMucHVzaCguLi5wcm9jZXNzLmVudi5YREdfREFUQV9ESVJTLnNwbGl0KHBhdGguZGVsaW1pdGVyKSk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGRpcnM7XG5cdH07XG5cblx0T2JqZWN0LmtleXMoZXh0ZW5zaW9uKS5mb3JFYWNoKChrZXkpID0+IHtcblx0XHRYREdQb3J0YWJsZVtrZXldID0gZXh0ZW5zaW9uW2tleV07XG5cdH0pO1xuXG5cdHJldHVybiBYREdQb3J0YWJsZTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gX1hER1BvcnRhYmxlKCk7XG4iLCAiLy8gIyBzcGVsbC1jaGVja2VyOmlnbm9yZSBtYWNvcyBBUFBEQVRBIExPQ0FMQVBQREFUQVxuLyogZXNsaW50LWVudiBlczYsIG5vZGUgKi9cbid1c2Ugc3RyaWN0JztcblxuY29uc3QgcGF0aCA9IHJlcXVpcmUoJ3BhdGgnKTtcbmNvbnN0IG9zID0gcmVxdWlyZSgnb3MnKTtcbmNvbnN0IHhkZyA9IHJlcXVpcmUoJ3hkZy1wb3J0YWJsZScpO1xuXG5jb25zdCBpc1dpbk9TID0gL153aW4vaS50ZXN0KHByb2Nlc3MucGxhdGZvcm0pO1xuXG5mdW5jdGlvbiBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCkge1xuXHRvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcblx0aWYgKHR5cGVvZiBvcHRpb25zICE9PSAnb2JqZWN0Jykge1xuXHRcdG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG9wdGlvbnN9O1xuXHR9XG5cblx0b3B0aW9ucy5pc29sYXRlZCA9ICgob3B0aW9ucy5pc29sYXRlZCA9PT0gdW5kZWZpbmVkKSB8fCAob3B0aW9ucy5pc29sYXRlZCA9PT0gbnVsbCkpID8gaXNvbGF0ZWQgOiBvcHRpb25zLmlzb2xhdGVkO1xuXHRpZiAodHlwZW9mIG9wdGlvbnMuaXNvbGF0ZWQgIT09ICdib29sZWFuJykge1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGVkIGJvb2xlYW4gZm9yIFwiaXNvbGF0ZWRcIiBhcmd1bWVudCwgZ290ICR7dHlwZW9mIG9wdGlvbnMuaXNvbGF0ZWR9YCk7XG5cdH1cblxuXHRyZXR1cm4gb3B0aW9ucztcbn1cblxuY29uc3QgYmFzZSA9IChuYW1lLCBpc29sYXRlZCkgPT4ge1xuXHRjb25zdCBvYmplY3QgPSB7fTtcblxuXHRvYmplY3QuY2FjaGUgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiBwYXRoLmpvaW4oeGRnLmNhY2hlKCksIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpO1xuXHR9O1xuXG5cdG9iamVjdC5jb25maWcgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiBwYXRoLmpvaW4oeGRnLmNvbmZpZygpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKTtcblx0fTtcblxuXHRvYmplY3QuZGF0YSA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0cmV0dXJuIHBhdGguam9pbih4ZGcuZGF0YSgpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKTtcblx0fTtcblxuXHRvYmplY3QucnVudGltZSA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0cmV0dXJuIHhkZy5ydW50aW1lKCkgPyBwYXRoLmpvaW4oeGRnLnJ1bnRpbWUoKSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJykgOiB1bmRlZmluZWQ7XG5cdH07XG5cblx0b2JqZWN0LnN0YXRlID0gKG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG51bGx9KSA9PiB7XG5cdFx0b3B0aW9ucyA9IF9ub3JtYWxpemVPcHRpb25zKG9wdGlvbnMsIGlzb2xhdGVkKTtcblx0XHRyZXR1cm4gcGF0aC5qb2luKHhkZy5zdGF0ZSgpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKTtcblx0fTtcblxuXHRvYmplY3QuY29uZmlnRGlycyA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0cmV0dXJuICh4ZGcuY29uZmlnRGlycygpKS5tYXAocyA9PiBwYXRoLmpvaW4ocywgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJykpO1xuXHR9O1xuXG5cdG9iamVjdC5kYXRhRGlycyA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0cmV0dXJuICh4ZGcuZGF0YURpcnMoKSkubWFwKHMgPT4gcGF0aC5qb2luKHMsIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpKTtcblx0fTtcblxuXHRyZXR1cm4gb2JqZWN0O1xufTtcblxuY29uc3Qgd2luZG93cyA9IChuYW1lLCBpc29sYXRlZCkgPT4ge1xuXHRjb25zdCB7ZW52fSA9IHByb2Nlc3M7XG5cdGNvbnN0IGhvbWVkaXIgPSBvcy5ob21lZGlyKCk7XG5cdGNvbnN0IHRtcGRpciA9IG9zLnRtcGRpcigpO1xuXG5cdC8vICMgcmVmOiA8aHR0cHM6Ly93d3cudGhld2luZG93c2NsdWIuY29tL2xvY2FsLWxvY2Fsbm93LXJvYW1pbmctZm9sZGVycy13aW5kb3dzLTEwPiBAQCA8aHR0cDovL2FyY2hpdmUuaXMvdERFUGw+XG5cdGNvbnN0IGFwcERhdGEgPSBlbnYuQVBQREFUQSB8fCBwYXRoLmpvaW4oaG9tZWRpciB8fCB0bXBkaXIsICdBcHBEYXRhJywgJ1JvYW1pbmcnKTsgLy8gQVBQREFUQSA9PSBcIkFwcERhdGEvUm9hbWluZ1wiIGNvbnRhaW5zIGRhdGEgd2hpY2ggbWF5IGZvbGxvdyB1c2VyIGJldHdlZW4gbWFjaGluZXNcblx0Y29uc3QgbG9jYWxBcHBEYXRhID0gZW52LkxPQ0FMQVBQREFUQSB8fCBwYXRoLmpvaW4oaG9tZWRpciB8fCB0bXBkaXIsICdBcHBEYXRhJywgJ0xvY2FsJyk7IC8vIExPQ0FMQVBQREFUQSA9PSBcIkFwcERhdGEvTG9jYWxcIiBjb250YWlucyBsb2NhbC1tYWNoaW5lLW9ubHkgdXNlciBkYXRhXG5cblx0Y29uc3Qgb2JqZWN0ID0ge307XG5cblx0Ly8gTG9jYXRpb25zIGZvciBkYXRhL2NvbmZpZy9jYWNoZS9zdGF0ZSBhcmUgaW52ZW50ZWQgKFdpbmRvd3MgZG9lc24ndCBoYXZlIGEgcG9wdWxhciBjb252ZW50aW9uKVxuXG5cdG9iamVjdC5jYWNoZSA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0cmV0dXJuICghb3B0aW9ucy5pc29sYXRlZCB8fCBlbnYuWERHX0NBQ0hFX0hPTUUpID9cblx0XHRcdHBhdGguam9pbih4ZGcuY2FjaGUoKSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJykgOlxuXHRcdFx0cGF0aC5qb2luKGxvY2FsQXBwRGF0YSwgb3B0aW9ucy5pc29sYXRlZCA/IG5hbWUgOiAnJywgJ0NhY2hlJyk7XG5cdH07XG5cblx0b2JqZWN0LmNvbmZpZyA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0Y29uc3QgY29uZmlnID0gKCFvcHRpb25zLmlzb2xhdGVkIHx8IGVudi5YREdfQ09ORklHX0hPTUUpID9cblx0XHRcdHBhdGguam9pbih4ZGcuY29uZmlnKCksIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpIDpcblx0XHRcdHBhdGguam9pbihhcHBEYXRhLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnLCAnQ29uZmlnJyk7XG5cdFx0cmV0dXJuIGNvbmZpZztcblx0fTtcblxuXHRvYmplY3QuZGF0YSA9IChvcHRpb25zID0ge2lzb2xhdGVkOiBudWxsfSkgPT4ge1xuXHRcdG9wdGlvbnMgPSBfbm9ybWFsaXplT3B0aW9ucyhvcHRpb25zLCBpc29sYXRlZCk7XG5cdFx0Y29uc3QgZGF0YSA9ICghb3B0aW9ucy5pc29sYXRlZCB8fCBlbnYuWERHX0RBVEFfSE9NRSkgP1xuXHRcdFx0cGF0aC5qb2luKHhkZy5kYXRhKCksIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpIDpcblx0XHRcdHBhdGguam9pbihhcHBEYXRhLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnLCAnRGF0YScpO1xuXHRcdHJldHVybiBkYXRhO1xuXHR9O1xuXG5cdG9iamVjdC5ydW50aW1lID0gKG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG51bGx9KSA9PiB7XG5cdFx0b3B0aW9ucyA9IF9ub3JtYWxpemVPcHRpb25zKG9wdGlvbnMsIGlzb2xhdGVkKTtcblx0XHRyZXR1cm4geGRnLnJ1bnRpbWUoKSA/IHBhdGguam9pbih4ZGcucnVudGltZSgpLCBvcHRpb25zLmlzb2xhdGVkID8gbmFtZSA6ICcnKSA6IHVuZGVmaW5lZDtcblx0fTtcblxuXHRvYmplY3Quc3RhdGUgPSAob3B0aW9ucyA9IHtpc29sYXRlZDogbnVsbH0pID0+IHtcblx0XHRvcHRpb25zID0gX25vcm1hbGl6ZU9wdGlvbnMob3B0aW9ucywgaXNvbGF0ZWQpO1xuXHRcdHJldHVybiAoIW9wdGlvbnMuaXNvbGF0ZWQgfHwgZW52LlhER19TVEFURV9IT01FKSA/XG5cdFx0XHRwYXRoLmpvaW4oeGRnLnN0YXRlKCksIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpIDpcblx0XHRcdHBhdGguam9pbihsb2NhbEFwcERhdGEsIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycsICdTdGF0ZScpO1xuXHR9O1xuXG5cdG9iamVjdC5jb25maWdEaXJzID0gKG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG51bGx9KSA9PiB7XG5cdFx0b3B0aW9ucyA9IF9ub3JtYWxpemVPcHRpb25zKG9wdGlvbnMsIGlzb2xhdGVkKTtcblx0XHRjb25zdCBkaXJzID0gW29iamVjdC5jb25maWcob3B0aW9ucyldO1xuXHRcdGlmIChlbnYuWERHX0NPTkZJR19ESVJTKSB7XG5cdFx0XHRkaXJzLnB1c2goLi4uZW52LlhER19DT05GSUdfRElSUy5zcGxpdChwYXRoLmRlbGltaXRlcikubWFwKHMgPT4gcGF0aC5qb2luKHMsIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpKSk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGRpcnM7XG5cdH07XG5cblx0b2JqZWN0LmRhdGFEaXJzID0gKG9wdGlvbnMgPSB7aXNvbGF0ZWQ6IG51bGx9KSA9PiB7XG5cdFx0b3B0aW9ucyA9IF9ub3JtYWxpemVPcHRpb25zKG9wdGlvbnMsIGlzb2xhdGVkKTtcblx0XHRjb25zdCBkaXJzID0gW29iamVjdC5kYXRhKG9wdGlvbnMpXTtcblx0XHRpZiAoZW52LlhER19EQVRBX0RJUlMpIHtcblx0XHRcdGRpcnMucHVzaCguLi5lbnYuWERHX0RBVEFfRElSUy5zcGxpdChwYXRoLmRlbGltaXRlcikubWFwKHMgPT4gcGF0aC5qb2luKHMsIG9wdGlvbnMuaXNvbGF0ZWQgPyBuYW1lIDogJycpKSk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGRpcnM7XG5cdH07XG5cblx0cmV0dXJuIG9iamVjdDtcbn07XG5cbmNsYXNzIF9YREdBcHBQYXRocyB7XG5cdGNvbnN0cnVjdG9yKG9wdGlvbnMgPSB7bmFtZTogbnVsbCwgc3VmZml4OiBudWxsLCBpc29sYXRlZDogdHJ1ZX0pIHtcblx0XHRjb25zdCBYREdBcHBQYXRocyA9IGZ1bmN0aW9uIChvcHRpb25zID0ge25hbWU6IG51bGwsIHN1ZmZpeDogbnVsbCwgaXNvbGF0ZWQ6IHRydWV9KSB7XG5cdFx0XHRyZXR1cm4gbmV3IF9YREdBcHBQYXRocyhvcHRpb25zKTtcblx0XHR9O1xuXG5cdFx0dGhpcy5fZm4gPSBYREdBcHBQYXRocztcblxuXHRcdG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuXHRcdGlmICh0eXBlb2Ygb3B0aW9ucyAhPT0gJ29iamVjdCcpIHtcblx0XHRcdG9wdGlvbnMgPSB7bmFtZTogb3B0aW9uc307XG5cdFx0fVxuXG5cdFx0bGV0IG5hbWUgPSBvcHRpb25zLm5hbWUgfHwgJyc7XG5cdFx0aWYgKHR5cGVvZiBuYW1lICE9PSAnc3RyaW5nJykge1xuXHRcdFx0dGhyb3cgbmV3IFR5cGVFcnJvcihgRXhwZWN0ZWQgc3RyaW5nIGZvciBcIm5hbWVcIiBhcmd1bWVudCwgZ290ICR7dHlwZW9mIG5hbWV9YCk7XG5cdFx0fVxuXG5cdFx0Y29uc3Qgc3VmZml4ID0gb3B0aW9ucy5zdWZmaXggfHwgJyc7XG5cdFx0aWYgKHR5cGVvZiBzdWZmaXggIT09ICdzdHJpbmcnKSB7XG5cdFx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKGBFeHBlY3RlZCBzdHJpbmcgZm9yIFwic3VmZml4XCIgYXJndW1lbnQsIGdvdCAke3R5cGVvZiBzdWZmaXh9YCk7XG5cdFx0fVxuXG5cdFx0Y29uc3QgaXNvbGF0ZWQgPSAoKG9wdGlvbnMuaXNvbGF0ZWQgPT09IHVuZGVmaW5lZCkgfHwgKG9wdGlvbnMuaXNvbGF0ZWQgPT09IG51bGwpKSA/IHRydWUgOiBvcHRpb25zLmlzb2xhdGVkO1xuXHRcdGlmICh0eXBlb2YgaXNvbGF0ZWQgIT09ICdib29sZWFuJykge1xuXHRcdFx0dGhyb3cgbmV3IFR5cGVFcnJvcihgRXhwZWN0ZWQgYm9vbGVhbiBmb3IgXCJpc29sYXRlZFwiIGFyZ3VtZW50LCBnb3QgJHt0eXBlb2YgaXNvbGF0ZWR9YCk7XG5cdFx0fVxuXG5cdFx0aWYgKCFuYW1lKSB7XG5cdFx0XHQvLyBGaW5kIGEgc3VpdGFibGUgYXBwbGljYXRpb24gbmFtZSAocmVmOiA8aHR0cHM6Ly9zdGFja292ZXJmbG93LmNvbS9hLzQ2MTEwOTYxLzQzNzc0Pilcblx0XHRcdG5hbWUgPSBwYXRoLnBhcnNlKHByb2Nlc3MucGtnID8gcHJvY2Vzcy5leGVjUGF0aCA6IChyZXF1aXJlLm1haW4gPyByZXF1aXJlLm1haW4uZmlsZW5hbWUgOiBwcm9jZXNzLmFyZ3ZbMF0pKS5uYW1lO1xuXHRcdH1cblxuXHRcdGlmIChzdWZmaXgpIHtcblx0XHRcdG5hbWUgKz0gc3VmZml4O1xuXHRcdH1cblxuXHRcdHRoaXMuX2ZuLiRuYW1lID0gKCkgPT4gbmFtZTtcblx0XHR0aGlzLl9mbi4kaXNvbGF0ZWQgPSAoKSA9PiBpc29sYXRlZDtcblxuXHRcdC8vIENvbm5lY3QgdG8gcGxhdGZvcm0tc3BlY2lmaWMgQVBJIGZ1bmN0aW9ucyBieSBleHRlbnNpb25cblx0XHRjb25zdCBleHRlbnNpb24gPSBpc1dpbk9TID8gd2luZG93cyhuYW1lLCBpc29sYXRlZCkgOiBiYXNlKG5hbWUsIGlzb2xhdGVkKTtcblx0XHRPYmplY3Qua2V5cyhleHRlbnNpb24pLmZvckVhY2goa2V5ID0+IHtcblx0XHRcdHRoaXMuX2ZuW2tleV0gPSBleHRlbnNpb25ba2V5XTtcblx0XHR9KTtcblxuXHRcdHJldHVybiB0aGlzLl9mbjtcblx0fVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9IG5ldyBfWERHQXBwUGF0aHMoKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuZ2V0RGF0YVBhdGggPSBnZXREYXRhUGF0aDtcbmV4cG9ydHMuZ2V0Q2FjaGVQYXRoID0gZ2V0Q2FjaGVQYXRoO1xuZXhwb3J0cy5nZXRHbG9iYWxQYXRoQ29uZmlnID0gZ2V0R2xvYmFsUGF0aENvbmZpZztcbmV4cG9ydHMuZ2V0Q29uZmlnRmlsZVBhdGggPSBnZXRDb25maWdGaWxlUGF0aDtcbmV4cG9ydHMuZ2V0QXV0aENvbmZpZ0ZpbGVQYXRoID0gZ2V0QXV0aENvbmZpZ0ZpbGVQYXRoO1xuZXhwb3J0cy5nZXREcG9wQXV0aENvbmZpZ0ZpbGVQYXRoID0gZ2V0RHBvcEF1dGhDb25maWdGaWxlUGF0aDtcbmV4cG9ydHMucmVhZEdsb2JhbENvbmZpZ0ZsYWcgPSByZWFkR2xvYmFsQ29uZmlnRmxhZztcbi8vIFpvZC1mcmVlIHBhdGggaGVscGVycyBzbyBob3QgcGF0aHMgKGUuZy4gdGhlIGB2Yy5qc2Agc2hpbSkgY2FuIGxvY2F0ZSBhbmRcbi8vIHJlYWQgdGhlIGdsb2JhbCBjb25maWcgd2l0aG91dCBsb2FkaW5nIHpvZCBhbmQgdGhlIGNvbmZpZyBzY2hlbWFzLlxuY29uc3Qgbm9kZV9mc18xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCJub2RlOmZzXCIpKTtcbmNvbnN0IG5vZGVfcGF0aF8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCJub2RlOnBhdGhcIikpO1xuY29uc3Qgbm9kZV9vc18xID0gcmVxdWlyZShcIm5vZGU6b3NcIik7XG5mdW5jdGlvbiBpc1JlYWRhYmxlRGlyZWN0b3J5KHRhcmdldFBhdGgpIHtcbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gbm9kZV9mc18xLmRlZmF1bHQubHN0YXRTeW5jKHRhcmdldFBhdGgpLmlzRGlyZWN0b3J5KCk7XG4gICAgfVxuICAgIGNhdGNoIChfKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG59XG5mdW5jdGlvbiBnZXRBcHBQYXRocyhhcHBOYW1lKSB7XG4gICAgLy8geGRnLWFwcC1wYXRocyBpbmZlcnMgYSBkZWZhdWx0IGFwcCBuYW1lIHdoZW4gbG9hZGVkLCB3aGljaCByZXF1aXJlcyBhXG4gICAgLy8gcHJvY2VzcyBlbnRyeXBvaW50IHRoYXQgaXMgbm90IHByZXNlbnQgaW4gZXZlcnkgc2VydmVyIHJ1bnRpbWUuXG4gICAgY29uc3QgWERHQXBwUGF0aHMgPSByZXF1aXJlKCd4ZGctYXBwLXBhdGhzJyk7XG4gICAgcmV0dXJuIFhER0FwcFBhdGhzKGFwcE5hbWUpO1xufVxuZnVuY3Rpb24gZ2V0RGF0YURpcmVjdG9yaWVzKGFwcE5hbWUpIHtcbiAgICByZXR1cm4gZ2V0QXBwUGF0aHMoYXBwTmFtZSkuZGF0YURpcnMoKTtcbn1cbi8qKiBDYW5vbmljYWwgcGxhdGZvcm0gYXBwbGljYXRpb24tZGF0YSBkaXJlY3RvcnkgZm9yIHRoZSBWZXJjZWwgQ0xJLiAqL1xuZnVuY3Rpb24gZ2V0RGF0YVBhdGgoKSB7XG4gICAgcmV0dXJuIGdldERhdGFEaXJlY3RvcmllcygnY29tLnZlcmNlbC5jbGknKVswXTtcbn1cbi8qKiBDYW5vbmljYWwgcGxhdGZvcm0gY2FjaGUgZGlyZWN0b3J5IGZvciB0aGUgVmVyY2VsIENMSS4gKi9cbmZ1bmN0aW9uIGdldENhY2hlUGF0aCgpIHtcbiAgICAvLyBUaGUgc2FtZSBwYXRoIHhkZy1hcHAtcGF0aHMgcmV0dXJucyB3aGVuIFhER19DQUNIRV9IT01FIGlzIHNldC4gT25cbiAgICAvLyBXaW5kb3dzIGl0IHJlc29sdmVzIExPQ0FMQVBQREFUQSwgZWxzZSB0aGUgaG9tZSBkaXJlY3RvcnksIGJlZm9yZSBjaGVja2luZ1xuICAgIC8vIFhER19DQUNIRV9IT01FLCBzbyB3aXRob3V0IHRoaXMgYSBzZXQgWERHX0NBQ0hFX0hPTUUgc3RpbGwgdGhyb3dzIHdoZXJlXG4gICAgLy8gb3MuaG9tZWRpcigpIGRvZXMgKGEgc2FuZGJveCB1c2VyIHdpdGhvdXQgYSBwcm9maWxlKS5cbiAgICBjb25zdCB4ZGdDYWNoZUhvbWUgPSBwcm9jZXNzLmVudi5YREdfQ0FDSEVfSE9NRTtcbiAgICBpZiAoeGRnQ2FjaGVIb21lKVxuICAgICAgICByZXR1cm4gbm9kZV9wYXRoXzEuZGVmYXVsdC5qb2luKHhkZ0NhY2hlSG9tZSwgJ2NvbS52ZXJjZWwuY2xpJyk7XG4gICAgcmV0dXJuIGdldEFwcFBhdGhzKCdjb20udmVyY2VsLmNsaScpLmNhY2hlKCk7XG59XG4vKipcbiAqIFRoZSBXaW5kb3dzIGRhdGEgZGlyZWN0b3J5IG9mIHhkZy1hcHAtcGF0aHMgNS41LCB3aGljaCBpbnN0YWxscyByZXNvbHZlZFxuICogZnJvbSB0aGlzIHBhY2thZ2UncyBlYXJsaWVyIGA1YCByYW5nZTogYCVBUFBEQVRBJVxceGRnLmRhdGFcXGNvbS52ZXJjZWwuY2xpYFxuICogaW5zdGVhZCBvZiA1LjEuMCdzIGAlQVBQREFUQSVcXGNvbS52ZXJjZWwuY2xpXFxEYXRhYC4gV2l0aCBYREdfREFUQV9IT01FIHNldCxcbiAqIGJvdGggdmVyc2lvbnMgdXNlIGl0LCBzbyB0aGVyZSBpcyBub3RoaW5nIHRvIGZhbGwgYmFjayB0by5cbiAqL1xuZnVuY3Rpb24gZ2V0TGVnYWN5V2luZG93c0RhdGFEaXJlY3RvcnkoKSB7XG4gICAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09ICd3aW4zMicgfHwgcHJvY2Vzcy5lbnYuWERHX0RBVEFfSE9NRSkge1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBhcHBEYXRhID0gcHJvY2Vzcy5lbnYuQVBQREFUQSB8fCBub2RlX3BhdGhfMS5kZWZhdWx0LmpvaW4oKDAsIG5vZGVfb3NfMS5ob21lZGlyKSgpLCAnQXBwRGF0YScsICdSb2FtaW5nJyk7XG4gICAgcmV0dXJuIG5vZGVfcGF0aF8xLmRlZmF1bHQuam9pbihhcHBEYXRhLCAneGRnLmRhdGEnLCAnY29tLnZlcmNlbC5jbGknKTtcbn1cbmZ1bmN0aW9uIGdldEdsb2JhbFBhdGhDb25maWcoKSB7XG4gICAgY29uc3QgdmVyY2VsRGlyZWN0b3JpZXMgPSBnZXREYXRhRGlyZWN0b3JpZXMoJ2NvbS52ZXJjZWwuY2xpJyk7XG4gICAgY29uc3QgbGVnYWN5V2luZG93c0RpcmVjdG9yeSA9IGdldExlZ2FjeVdpbmRvd3NEYXRhRGlyZWN0b3J5KCk7XG4gICAgY29uc3QgcG9zc2libGVDb25maWdQYXRocyA9IFtcbiAgICAgICAgLi4udmVyY2VsRGlyZWN0b3JpZXMsIC8vIGxhdGVzdCB2ZXJjZWwgZGlyZWN0b3J5XG4gICAgICAgIC8vIGNvbmZpZyBhbmQgYXV0aCB3cml0dGVuIHRocm91Z2ggeGRnLWFwcC1wYXRocyA1LjUgb24gV2luZG93c1xuICAgICAgICAuLi4obGVnYWN5V2luZG93c0RpcmVjdG9yeSA/IFtsZWdhY3lXaW5kb3dzRGlyZWN0b3J5XSA6IFtdKSxcbiAgICAgICAgbm9kZV9wYXRoXzEuZGVmYXVsdC5qb2luKCgwLCBub2RlX29zXzEuaG9tZWRpcikoKSwgJy5ub3cnKSwgLy8gbGVnYWN5IGNvbmZpZyBpbiB1c2VyJ3MgaG9tZSBkaXJlY3RvcnlcbiAgICAgICAgLi4uZ2V0RGF0YURpcmVjdG9yaWVzKCdub3cnKSwgLy8gbGVnYWN5IFhERyBkaXJlY3RvcnlcbiAgICBdO1xuICAgIHJldHVybiAocG9zc2libGVDb25maWdQYXRocy5maW5kKGNvbmZpZ1BhdGggPT4gaXNSZWFkYWJsZURpcmVjdG9yeShjb25maWdQYXRoKSkgfHxcbiAgICAgICAgdmVyY2VsRGlyZWN0b3JpZXNbMF0pO1xufVxuZnVuY3Rpb24gZ2V0Q29uZmlnRmlsZVBhdGgoY29uZmlnRGlyKSB7XG4gICAgcmV0dXJuIG5vZGVfcGF0aF8xLmRlZmF1bHQuam9pbihjb25maWdEaXIsICdjb25maWcuanNvbicpO1xufVxuZnVuY3Rpb24gZ2V0QXV0aENvbmZpZ0ZpbGVQYXRoKGNvbmZpZ0Rpcikge1xuICAgIHJldHVybiBub2RlX3BhdGhfMS5kZWZhdWx0LmpvaW4oY29uZmlnRGlyLCAnYXV0aC5qc29uJyk7XG59XG4vKiogV2hlcmUgYSBEUG9QIGxvZ2luIGlzIHNhdmVkLCBhcGFydCBmcm9tIGBhdXRoLmpzb25gIHNvIG9sZGVyIENMSXMgbmV2ZXIgcmVhZCBpdC4gKi9cbmZ1bmN0aW9uIGdldERwb3BBdXRoQ29uZmlnRmlsZVBhdGgoY29uZmlnRGlyKSB7XG4gICAgcmV0dXJuIG5vZGVfcGF0aF8xLmRlZmF1bHQuam9pbihjb25maWdEaXIsICdjcmVkZW50aWFscy5qc29uJyk7XG59XG4vLyBSZWFkcyBhIHNpbmdsZSBrZXkgZnJvbSB0aGUgZ2xvYmFsIGNvbmZpZyBmaWxlIHdpdGhvdXQgc2NoZW1hIHZhbGlkYXRpb24sXG4vLyBmb3IgY2hlYXAgZmVhdHVyZS1nYXRlIHJlYWRzIG9uIGhvdCBwYXRocy5cbmZ1bmN0aW9uIHJlYWRHbG9iYWxDb25maWdGbGFnKGNvbmZpZ1BhdGgsIGtleSkge1xuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGNvbnRlbnQgPSBub2RlX2ZzXzEuZGVmYXVsdC5yZWFkRmlsZVN5bmMoY29uZmlnUGF0aCwgJ3V0ZjgnKS5yZXBsYWNlKC9eXFx1RkVGRi8sICcnKTtcbiAgICAgICAgY29uc3QgcGFyc2VkID0gSlNPTi5wYXJzZShjb250ZW50KTtcbiAgICAgICAgaWYgKHBhcnNlZCAmJiB0eXBlb2YgcGFyc2VkID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgcmV0dXJuIHBhcnNlZFtrZXldO1xuICAgICAgICB9XG4gICAgfVxuICAgIGNhdGNoIHtcbiAgICAgICAgLy8gTWlzc2luZy91bnJlYWRhYmxlL2ludmFsaWQgY29uZmlnIGlzIHRyZWF0ZWQgYXMgXCJubyB2YWx1ZVwiLlxuICAgIH1cbiAgICByZXR1cm4gdW5kZWZpbmVkO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9fY3JlYXRlID0gT2JqZWN0LmNyZWF0ZTtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2dldFByb3RvT2YgPSBPYmplY3QuZ2V0UHJvdG90eXBlT2Y7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvRVNNID0gKG1vZCwgaXNOb2RlTW9kZSwgdGFyZ2V0KSA9PiAodGFyZ2V0ID0gbW9kICE9IG51bGwgPyBfX2NyZWF0ZShfX2dldFByb3RvT2YobW9kKSkgOiB7fSwgX19jb3B5UHJvcHMoXG4gIC8vIElmIHRoZSBpbXBvcnRlciBpcyBpbiBub2RlIGNvbXBhdGliaWxpdHkgbW9kZSBvciB0aGlzIGlzIG5vdCBhbiBFU01cbiAgLy8gZmlsZSB0aGF0IGhhcyBiZWVuIGNvbnZlcnRlZCB0byBhIENvbW1vbkpTIGZpbGUgdXNpbmcgYSBCYWJlbC1cbiAgLy8gY29tcGF0aWJsZSB0cmFuc2Zvcm0gKGkuZS4gXCJfX2VzTW9kdWxlXCIgaGFzIG5vdCBiZWVuIHNldCksIHRoZW4gc2V0XG4gIC8vIFwiZGVmYXVsdFwiIHRvIHRoZSBDb21tb25KUyBcIm1vZHVsZS5leHBvcnRzXCIgZm9yIG5vZGUgY29tcGF0aWJpbGl0eS5cbiAgaXNOb2RlTW9kZSB8fCAhbW9kIHx8ICFtb2QuX19lc01vZHVsZSA/IF9fZGVmUHJvcCh0YXJnZXQsIFwiZGVmYXVsdFwiLCB7IHZhbHVlOiBtb2QsIGVudW1lcmFibGU6IHRydWUgfSkgOiB0YXJnZXQsXG4gIG1vZFxuKSk7XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciBjbGlfZmlsZXNfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoY2xpX2ZpbGVzX2V4cG9ydHMsIHtcbiAgQ1JFRF9TVE9SQUdFX1ZBTFVFUzogKCkgPT4gQ1JFRF9TVE9SQUdFX1ZBTFVFUyxcbiAgZ2V0Q29uZmlnRmlsZVBhdGg6ICgpID0+IGdldENvbmZpZ0ZpbGVQYXRoLFxuICBnZXRHbG9iYWxQYXRoQ29uZmlnOiAoKSA9PiBnZXRHbG9iYWxQYXRoQ29uZmlnLFxuICBnZXRMaWtlbHlFZmZlY3RpdmVDcmVkU3RvcmFnZTogKCkgPT4gZ2V0TGlrZWx5RWZmZWN0aXZlQ3JlZFN0b3JhZ2UsXG4gIHJlYWRHbG9iYWxDb25maWdGaWxlOiAoKSA9PiByZWFkR2xvYmFsQ29uZmlnRmlsZSxcbiAgdHJ5UmVhZEF1dGhDb25maWc6ICgpID0+IHRyeVJlYWRBdXRoQ29uZmlnLFxuICB3cml0ZUF1dGhDb25maWc6ICgpID0+IHdyaXRlQXV0aENvbmZpZ1xufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhjbGlfZmlsZXNfZXhwb3J0cyk7XG52YXIgaW1wb3J0X25vZGVfZnMgPSBfX3RvRVNNKHJlcXVpcmUoXCJub2RlOmZzXCIpKTtcbnZhciBpbXBvcnRfbm9kZV9wYXRoID0gX190b0VTTShyZXF1aXJlKFwibm9kZTpwYXRoXCIpKTtcbmNvbnN0IGNsaUNvbmZpZ1BhdGhzID0gcmVxdWlyZShcIkB2ZXJjZWwvY2xpLWNvbmZpZy9wYXRoc1wiKTtcbmNvbnN0IENSRURfU1RPUkFHRV9WQUxVRVMgPSBbXG4gIFwiYXV0b1wiLFxuICBcImZpbGVcIixcbiAgXCJrZXlyaW5nXCJcbl07XG5jb25zdCBERUZBVUxUX0NSRURfU1RPUkFHRSA9IFwiZmlsZVwiO1xuY29uc3QgVE9LRU5fU1RPUkFHRV9FTlYgPSBcIlZFUkNFTF9UT0tFTl9TVE9SQUdFXCI7XG5mdW5jdGlvbiBnZXRHbG9iYWxQYXRoQ29uZmlnKCkge1xuICByZXR1cm4gY2xpQ29uZmlnUGF0aHMuZ2V0R2xvYmFsUGF0aENvbmZpZygpO1xufVxuZnVuY3Rpb24gZ2V0Q29uZmlnRmlsZVBhdGgoY29uZmlnRGlyKSB7XG4gIHJldHVybiBjbGlDb25maWdQYXRocy5nZXRDb25maWdGaWxlUGF0aChjb25maWdEaXIpO1xufVxuY29uc3QgQllURV9PUkRFUl9NQVJLID0gU3RyaW5nLmZyb21DaGFyQ29kZSg2NTI3OSk7XG5mdW5jdGlvbiByZWFkSnNvbkZpbGUoZmlsZVBhdGgpIHtcbiAgY29uc3QgY29udGVudCA9IGltcG9ydF9ub2RlX2ZzLmRlZmF1bHQucmVhZEZpbGVTeW5jKGZpbGVQYXRoLCBcInV0ZjhcIik7XG4gIHJldHVybiBKU09OLnBhcnNlKFxuICAgIGNvbnRlbnQuc3RhcnRzV2l0aChCWVRFX09SREVSX01BUkspID8gY29udGVudC5zbGljZSgxKSA6IGNvbnRlbnRcbiAgKTtcbn1cbmZ1bmN0aW9uIGlzUmVjb3JkKHZhbHVlKSB7XG4gIHJldHVybiB0eXBlb2YgdmFsdWUgPT09IFwib2JqZWN0XCIgJiYgdmFsdWUgIT09IG51bGwgJiYgIUFycmF5LmlzQXJyYXkodmFsdWUpO1xufVxuZnVuY3Rpb24gaXNPcHRpb25hbFN0cmluZyh2YWx1ZSkge1xuICByZXR1cm4gdHlwZW9mIHZhbHVlID09PSBcInVuZGVmaW5lZFwiIHx8IHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIjtcbn1cbmZ1bmN0aW9uIGhhc1ZhbGlkVG9rZW5GaWVsZHModmFsdWUpIHtcbiAgcmV0dXJuIGlzT3B0aW9uYWxTdHJpbmcodmFsdWUudG9rZW4pICYmIGlzT3B0aW9uYWxTdHJpbmcodmFsdWUucmVmcmVzaFRva2VuKSAmJiAodHlwZW9mIHZhbHVlLmV4cGlyZXNBdCA9PT0gXCJ1bmRlZmluZWRcIiB8fCAvLyBKU09OIGNhbiBob2xkIGEgbnVtYmVyIHRvbyBsYXJnZSBmb3IgYSBkb3VibGUsIHdoaWNoIHJlYWRzIGFzIEluZmluaXR5LlxuICB0eXBlb2YgdmFsdWUuZXhwaXJlc0F0ID09PSBcIm51bWJlclwiICYmIE51bWJlci5pc0Zpbml0ZSh2YWx1ZS5leHBpcmVzQXQpKTtcbn1cbmZ1bmN0aW9uIGlzRXJybm9FeGNlcHRpb24oZXJyb3IpIHtcbiAgcmV0dXJuIHR5cGVvZiBlcnJvciA9PT0gXCJvYmplY3RcIiAmJiBlcnJvciAhPT0gbnVsbCAmJiBcImNvZGVcIiBpbiBlcnJvcjtcbn1cbmZ1bmN0aW9uIHRyeVJlYWRBdXRoQ29uZmlnKGNvbmZpZ0Rpcikge1xuICB0cnkge1xuICAgIGNvbnN0IHZhbHVlID0gcmVhZEpzb25GaWxlKGNsaUNvbmZpZ1BhdGhzLmdldEF1dGhDb25maWdGaWxlUGF0aChjb25maWdEaXIpKTtcbiAgICByZXR1cm4gaXNSZWNvcmQodmFsdWUpICYmIGhhc1ZhbGlkVG9rZW5GaWVsZHModmFsdWUpID8gdmFsdWUgOiBudWxsO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuZnVuY3Rpb24gd3JpdGVBdXRoQ29uZmlnKGNvbmZpZ0RpciwgYXV0aENvbmZpZykge1xuICBpZiAoIWhhc1ZhbGlkVG9rZW5GaWVsZHMoeyAuLi5hdXRoQ29uZmlnIH0pKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlRoZSBsb2dpbiB0byBzYXZlIGhhcyBhIGZpZWxkIG9mIHRoZSB3cm9uZyB0eXBlLlwiKTtcbiAgfVxuICBjb25zdCBjb250ZW50ID0ge1xuICAgIHRva2VuOiBhdXRoQ29uZmlnLnRva2VuLFxuICAgIHJlZnJlc2hUb2tlbjogYXV0aENvbmZpZy5yZWZyZXNoVG9rZW4sXG4gICAgZXhwaXJlc0F0OiBhdXRoQ29uZmlnLmV4cGlyZXNBdFxuICB9O1xuICBjb25zdCBmaWxlUGF0aCA9IGNsaUNvbmZpZ1BhdGhzLmdldEF1dGhDb25maWdGaWxlUGF0aChjb25maWdEaXIpO1xuICBjb25zdCB0ZW1wRmlsZVBhdGggPSBpbXBvcnRfbm9kZV9wYXRoLmRlZmF1bHQuam9pbihcbiAgICBjb25maWdEaXIsXG4gICAgYC4ke2ltcG9ydF9ub2RlX3BhdGguZGVmYXVsdC5iYXNlbmFtZShmaWxlUGF0aCl9LiR7cHJvY2Vzcy5waWR9LiR7RGF0ZS5ub3coKX0udG1wYFxuICApO1xuICBpbXBvcnRfbm9kZV9mcy5kZWZhdWx0Lm1rZGlyU3luYyhjb25maWdEaXIsIHsgcmVjdXJzaXZlOiB0cnVlIH0pO1xuICB0cnkge1xuICAgIGltcG9ydF9ub2RlX2ZzLmRlZmF1bHQud3JpdGVGaWxlU3luYyh0ZW1wRmlsZVBhdGgsIGAke0pTT04uc3RyaW5naWZ5KGNvbnRlbnQsIG51bGwsIDIpfVxuYCwge1xuICAgICAgZW5jb2Rpbmc6IFwidXRmOFwiLFxuICAgICAgbW9kZTogMzg0XG4gICAgfSk7XG4gICAgaW1wb3J0X25vZGVfZnMuZGVmYXVsdC5yZW5hbWVTeW5jKHRlbXBGaWxlUGF0aCwgZmlsZVBhdGgpO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHRyeSB7XG4gICAgICBpbXBvcnRfbm9kZV9mcy5kZWZhdWx0LnJtU3luYyh0ZW1wRmlsZVBhdGgsIHsgZm9yY2U6IHRydWUgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgfVxuICAgIHRocm93IGVycm9yO1xuICB9XG59XG5mdW5jdGlvbiByZWFkR2xvYmFsQ29uZmlnRmlsZShjb25maWdQYXRoKSB7XG4gIGNvbnN0IHZhbHVlID0gcmVhZEpzb25GaWxlKGNvbmZpZ1BhdGgpO1xuICBpZiAoIWlzUmVjb3JkKHZhbHVlKSkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJFeHBlY3RlZCB0aGUgQ0xJIGNvbmZpZyBmaWxlIHRvIGhvbGQgYSBKU09OIG9iamVjdC5cIik7XG4gIH1cbiAgaWYgKHR5cGVvZiB2YWx1ZS5kcG9wTG9naW4gIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIHZhbHVlLmRwb3BMb2dpbiAhPT0gXCJib29sZWFuXCIpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFxuICAgICAgYEludmFsaWQgdmFsdWUgZm9yIFxcYGRwb3BMb2dpblxcYDogJHtKU09OLnN0cmluZ2lmeSh2YWx1ZS5kcG9wTG9naW4pfS4gRXhwZWN0ZWQgYSBib29sZWFuLmBcbiAgICApO1xuICB9XG4gIHJldHVybiB2YWx1ZTtcbn1cbmZ1bmN0aW9uIHBhcnNlQ3JlZFN0b3JhZ2UodmFsdWUsIHNvdXJjZSkge1xuICBpZiAodHlwZW9mIHZhbHVlID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgcmV0dXJuIHZvaWQgMDtcbiAgfVxuICBpZiAoQ1JFRF9TVE9SQUdFX1ZBTFVFUy5pbmNsdWRlcyh2YWx1ZSkpIHtcbiAgICByZXR1cm4gdmFsdWU7XG4gIH1cbiAgdGhyb3cgbmV3IEVycm9yKFxuICAgIGBJbnZhbGlkIHZhbHVlIGZvciBcXGAke3NvdXJjZX1cXGA6ICR7SlNPTi5zdHJpbmdpZnkodmFsdWUpfS4gRXhwZWN0ZWQgb25lIG9mOiAke0NSRURfU1RPUkFHRV9WQUxVRVMubWFwKChzdG9yYWdlKSA9PiBKU09OLnN0cmluZ2lmeShzdG9yYWdlKSkuam9pbihcIiwgXCIpfS5gXG4gICk7XG59XG5mdW5jdGlvbiBoYXNVc2FibGVUb2tlbkRhdGEoYXV0aENvbmZpZykge1xuICByZXR1cm4gQm9vbGVhbihhdXRoQ29uZmlnPy50b2tlbiB8fCBhdXRoQ29uZmlnPy5yZWZyZXNoVG9rZW4pO1xufVxuZnVuY3Rpb24gZ2V0TGlrZWx5RWZmZWN0aXZlQ3JlZFN0b3JhZ2UoY29uZmlnRGlyKSB7XG4gIGxldCBjcmVkU3RvcmFnZSA9IHBhcnNlQ3JlZFN0b3JhZ2UoXG4gICAgcHJvY2Vzcy5lbnZbVE9LRU5fU1RPUkFHRV9FTlZdLFxuICAgIFRPS0VOX1NUT1JBR0VfRU5WXG4gICk7XG4gIGlmICh0eXBlb2YgcHJvY2Vzcy5lbnZbVE9LRU5fU1RPUkFHRV9FTlZdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNyZWRTdG9yYWdlID0gcGFyc2VDcmVkU3RvcmFnZShcbiAgICAgICAgcmVhZEdsb2JhbENvbmZpZ0ZpbGUoZ2V0Q29uZmlnRmlsZVBhdGgoY29uZmlnRGlyKSkuY3JlZFN0b3JhZ2UsXG4gICAgICAgIFwiY3JlZFN0b3JhZ2VcIlxuICAgICAgKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgaWYgKCEoaXNFcnJub0V4Y2VwdGlvbihlcnJvcikgJiYgZXJyb3IuY29kZSA9PT0gXCJFTk9FTlRcIikpIHtcbiAgICAgICAgdGhyb3cgZXJyb3I7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIGlmIChjcmVkU3RvcmFnZSA9PT0gXCJrZXlyaW5nXCIpIHtcbiAgICByZXR1cm4gXCJrZXlyaW5nXCI7XG4gIH1cbiAgaWYgKGNyZWRTdG9yYWdlICE9PSBcImF1dG9cIikge1xuICAgIHJldHVybiBERUZBVUxUX0NSRURfU1RPUkFHRTtcbiAgfVxuICByZXR1cm4gaGFzVXNhYmxlVG9rZW5EYXRhKHRyeVJlYWRBdXRoQ29uZmlnKGNvbmZpZ0RpcikpID8gXCJmaWxlXCIgOiBcImtleXJpbmdcIjtcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBDUkVEX1NUT1JBR0VfVkFMVUVTLFxuICBnZXRDb25maWdGaWxlUGF0aCxcbiAgZ2V0R2xvYmFsUGF0aENvbmZpZyxcbiAgZ2V0TGlrZWx5RWZmZWN0aXZlQ3JlZFN0b3JhZ2UsXG4gIHJlYWRHbG9iYWxDb25maWdGaWxlLFxuICB0cnlSZWFkQXV0aENvbmZpZyxcbiAgd3JpdGVBdXRoQ29uZmlnXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZSA9IE9iamVjdC5jcmVhdGU7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19nZXRQcm90b09mID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0VTTSA9IChtb2QsIGlzTm9kZU1vZGUsIHRhcmdldCkgPT4gKHRhcmdldCA9IG1vZCAhPSBudWxsID8gX19jcmVhdGUoX19nZXRQcm90b09mKG1vZCkpIDoge30sIF9fY29weVByb3BzKFxuICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNXG4gIC8vIGZpbGUgdGhhdCBoYXMgYmVlbiBjb252ZXJ0ZWQgdG8gYSBDb21tb25KUyBmaWxlIHVzaW5nIGEgQmFiZWwtXG4gIC8vIGNvbXBhdGlibGUgdHJhbnNmb3JtIChpLmUuIFwiX19lc01vZHVsZVwiIGhhcyBub3QgYmVlbiBzZXQpLCB0aGVuIHNldFxuICAvLyBcImRlZmF1bHRcIiB0byB0aGUgQ29tbW9uSlMgXCJtb2R1bGUuZXhwb3J0c1wiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuXG4gIGlzTm9kZU1vZGUgfHwgIW1vZCB8fCAhbW9kLl9fZXNNb2R1bGUgPyBfX2RlZlByb3AodGFyZ2V0LCBcImRlZmF1bHRcIiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LFxuICBtb2RcbikpO1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgdG9rZW5faW9fZXhwb3J0cyA9IHt9O1xuX19leHBvcnQodG9rZW5faW9fZXhwb3J0cywge1xuICBmaW5kUm9vdERpcjogKCkgPT4gZmluZFJvb3REaXIsXG4gIGdldFVzZXJEYXRhRGlyOiAoKSA9PiBnZXRVc2VyRGF0YURpclxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyh0b2tlbl9pb19leHBvcnRzKTtcbnZhciBpbXBvcnRfcGF0aCA9IF9fdG9FU00ocmVxdWlyZShcInBhdGhcIikpO1xudmFyIGltcG9ydF9mcyA9IF9fdG9FU00ocmVxdWlyZShcImZzXCIpKTtcbnZhciBpbXBvcnRfb3MgPSBfX3RvRVNNKHJlcXVpcmUoXCJvc1wiKSk7XG52YXIgaW1wb3J0X3Rva2VuX2Vycm9yID0gcmVxdWlyZShcIi4vdG9rZW4tZXJyb3JcIik7XG5mdW5jdGlvbiBmaW5kUm9vdERpcigpIHtcbiAgdHJ5IHtcbiAgICBsZXQgZGlyID0gcHJvY2Vzcy5jd2QoKTtcbiAgICB3aGlsZSAoZGlyICE9PSBpbXBvcnRfcGF0aC5kZWZhdWx0LmRpcm5hbWUoZGlyKSkge1xuICAgICAgY29uc3QgcGtnUGF0aCA9IGltcG9ydF9wYXRoLmRlZmF1bHQuam9pbihkaXIsIFwiLnZlcmNlbFwiKTtcbiAgICAgIGlmIChpbXBvcnRfZnMuZGVmYXVsdC5leGlzdHNTeW5jKHBrZ1BhdGgpKSB7XG4gICAgICAgIHJldHVybiBkaXI7XG4gICAgICB9XG4gICAgICBkaXIgPSBpbXBvcnRfcGF0aC5kZWZhdWx0LmRpcm5hbWUoZGlyKTtcbiAgICB9XG4gIH0gY2F0Y2ggKF9lKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgIFwiVG9rZW4gcmVmcmVzaCBvbmx5IHN1cHBvcnRlZCBpbiBub2RlIHNlcnZlciBlbnZpcm9ubWVudHNcIlxuICAgICk7XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5mdW5jdGlvbiBnZXRVc2VyRGF0YURpcigpIHtcbiAgaWYgKHByb2Nlc3MuZW52LlhER19EQVRBX0hPTUUpIHtcbiAgICByZXR1cm4gcHJvY2Vzcy5lbnYuWERHX0RBVEFfSE9NRTtcbiAgfVxuICBzd2l0Y2ggKGltcG9ydF9vcy5kZWZhdWx0LnBsYXRmb3JtKCkpIHtcbiAgICBjYXNlIFwiZGFyd2luXCI6XG4gICAgICByZXR1cm4gaW1wb3J0X3BhdGguZGVmYXVsdC5qb2luKGltcG9ydF9vcy5kZWZhdWx0LmhvbWVkaXIoKSwgXCJMaWJyYXJ5L0FwcGxpY2F0aW9uIFN1cHBvcnRcIik7XG4gICAgY2FzZSBcImxpbnV4XCI6XG4gICAgICByZXR1cm4gaW1wb3J0X3BhdGguZGVmYXVsdC5qb2luKGltcG9ydF9vcy5kZWZhdWx0LmhvbWVkaXIoKSwgXCIubG9jYWwvc2hhcmVcIik7XG4gICAgY2FzZSBcIndpbjMyXCI6XG4gICAgICBpZiAocHJvY2Vzcy5lbnYuTE9DQUxBUFBEQVRBKSB7XG4gICAgICAgIHJldHVybiBwcm9jZXNzLmVudi5MT0NBTEFQUERBVEE7XG4gICAgICB9XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBmaW5kUm9vdERpcixcbiAgZ2V0VXNlckRhdGFEaXJcbn0pO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciBvYXV0aF9leHBvcnRzID0ge307XG5fX2V4cG9ydChvYXV0aF9leHBvcnRzLCB7XG4gIHByb2Nlc3NUb2tlblJlc3BvbnNlOiAoKSA9PiBwcm9jZXNzVG9rZW5SZXNwb25zZSxcbiAgcmVmcmVzaFRva2VuUmVxdWVzdDogKCkgPT4gcmVmcmVzaFRva2VuUmVxdWVzdFxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhvYXV0aF9leHBvcnRzKTtcbnZhciBpbXBvcnRfb3MgPSByZXF1aXJlKFwib3NcIik7XG5jb25zdCBWRVJDRUxfSVNTVUVSID0gXCJodHRwczovL3ZlcmNlbC5jb21cIjtcbmNvbnN0IFZFUkNFTF9DTElfQ0xJRU5UX0lEID0gXCJjbF9IWXlPUEJOdEZNZkhoYVVuOUw0UVBmVFp6NlRQNDdicFwiO1xuY29uc3QgdXNlckFnZW50ID0gYEB2ZXJjZWwvb2lkYyBub2RlLSR7cHJvY2Vzcy52ZXJzaW9ufSAkeygwLCBpbXBvcnRfb3MucGxhdGZvcm0pKCl9ICgkeygwLCBpbXBvcnRfb3MuYXJjaCkoKX0pICR7KDAsIGltcG9ydF9vcy5ob3N0bmFtZSkoKX1gO1xubGV0IF90b2tlbkVuZHBvaW50ID0gbnVsbDtcbmFzeW5jIGZ1bmN0aW9uIGdldFRva2VuRW5kcG9pbnQoKSB7XG4gIGlmIChfdG9rZW5FbmRwb2ludCkge1xuICAgIHJldHVybiBfdG9rZW5FbmRwb2ludDtcbiAgfVxuICBjb25zdCBkaXNjb3ZlcnlVcmwgPSBgJHtWRVJDRUxfSVNTVUVSfS8ud2VsbC1rbm93bi9vcGVuaWQtY29uZmlndXJhdGlvbmA7XG4gIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goZGlzY292ZXJ5VXJsLCB7XG4gICAgaGVhZGVyczogeyBcInVzZXItYWdlbnRcIjogdXNlckFnZW50IH1cbiAgfSk7XG4gIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gZGlzY292ZXIgT0F1dGggZW5kcG9pbnRzXCIpO1xuICB9XG4gIGNvbnN0IG1ldGFkYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICBpZiAoIW1ldGFkYXRhIHx8IHR5cGVvZiBtZXRhZGF0YS50b2tlbl9lbmRwb2ludCAhPT0gXCJzdHJpbmdcIikge1xuICAgIHRocm93IG5ldyBFcnJvcihcIkludmFsaWQgT0F1dGggZGlzY292ZXJ5IHJlc3BvbnNlXCIpO1xuICB9XG4gIGNvbnN0IGVuZHBvaW50ID0gbWV0YWRhdGEudG9rZW5fZW5kcG9pbnQ7XG4gIF90b2tlbkVuZHBvaW50ID0gZW5kcG9pbnQ7XG4gIHJldHVybiBlbmRwb2ludDtcbn1cbmFzeW5jIGZ1bmN0aW9uIHJlZnJlc2hUb2tlblJlcXVlc3Qob3B0aW9ucykge1xuICBjb25zdCB0b2tlbkVuZHBvaW50ID0gYXdhaXQgZ2V0VG9rZW5FbmRwb2ludCgpO1xuICByZXR1cm4gYXdhaXQgZmV0Y2godG9rZW5FbmRwb2ludCwge1xuICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgaGVhZGVyczoge1xuICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWRcIixcbiAgICAgIFwidXNlci1hZ2VudFwiOiB1c2VyQWdlbnRcbiAgICB9LFxuICAgIGJvZHk6IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgY2xpZW50X2lkOiBWRVJDRUxfQ0xJX0NMSUVOVF9JRCxcbiAgICAgIGdyYW50X3R5cGU6IFwicmVmcmVzaF90b2tlblwiLFxuICAgICAgLi4ub3B0aW9uc1xuICAgIH0pXG4gIH0pO1xufVxuYXN5bmMgZnVuY3Rpb24gcHJvY2Vzc1Rva2VuUmVzcG9uc2UocmVzcG9uc2UpIHtcbiAgY29uc3QganNvbiA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgIGNvbnN0IGVycm9yTXNnID0gdHlwZW9mIGpzb24gPT09IFwib2JqZWN0XCIgJiYganNvbiAmJiBcImVycm9yXCIgaW4ganNvbiA/IFN0cmluZyhqc29uLmVycm9yKSA6IFwiVG9rZW4gcmVmcmVzaCBmYWlsZWRcIjtcbiAgICByZXR1cm4gW25ldyBFcnJvcihlcnJvck1zZyldO1xuICB9XG4gIGlmICh0eXBlb2YganNvbiAhPT0gXCJvYmplY3RcIiB8fCBqc29uID09PSBudWxsKSB7XG4gICAgcmV0dXJuIFtuZXcgRXJyb3IoXCJJbnZhbGlkIHRva2VuIHJlc3BvbnNlXCIpXTtcbiAgfVxuICBpZiAodHlwZW9mIGpzb24uYWNjZXNzX3Rva2VuICE9PSBcInN0cmluZ1wiKSB7XG4gICAgcmV0dXJuIFtuZXcgRXJyb3IoXCJNaXNzaW5nIGFjY2Vzc190b2tlbiBpbiByZXNwb25zZVwiKV07XG4gIH1cbiAgaWYgKGpzb24udG9rZW5fdHlwZSAhPT0gXCJCZWFyZXJcIikge1xuICAgIHJldHVybiBbbmV3IEVycm9yKFwiSW52YWxpZCB0b2tlbl90eXBlIGluIHJlc3BvbnNlXCIpXTtcbiAgfVxuICBpZiAodHlwZW9mIGpzb24uZXhwaXJlc19pbiAhPT0gXCJudW1iZXJcIikge1xuICAgIHJldHVybiBbbmV3IEVycm9yKFwiTWlzc2luZyBleHBpcmVzX2luIGluIHJlc3BvbnNlXCIpXTtcbiAgfVxuICByZXR1cm4gW251bGwsIGpzb25dO1xufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIHByb2Nlc3NUb2tlblJlc3BvbnNlLFxuICByZWZyZXNoVG9rZW5SZXF1ZXN0XG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgYXV0aF9lcnJvcnNfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoYXV0aF9lcnJvcnNfZXhwb3J0cywge1xuICBBY2Nlc3NUb2tlbk1pc3NpbmdFcnJvcjogKCkgPT4gQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3IsXG4gIFJlZnJlc2hBY2Nlc3NUb2tlbkZhaWxlZEVycm9yOiAoKSA9PiBSZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvcixcbiAgVmVyY2VsQXBwVG9rZW5FcnJvcjogKCkgPT4gVmVyY2VsQXBwVG9rZW5FcnJvclxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhhdXRoX2Vycm9yc19leHBvcnRzKTtcbmNsYXNzIEFjY2Vzc1Rva2VuTWlzc2luZ0Vycm9yIGV4dGVuZHMgRXJyb3Ige1xuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcihcbiAgICAgIFwiTm8gYXV0aGVudGljYXRpb24gZm91bmQuIFBsZWFzZSBsb2cgaW4gd2l0aCB0aGUgVmVyY2VsIENMSSAodmVyY2VsIGxvZ2luKS5cIlxuICAgICk7XG4gICAgdGhpcy5uYW1lID0gXCJBY2Nlc3NUb2tlbk1pc3NpbmdFcnJvclwiO1xuICB9XG59XG5jbGFzcyBSZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgY29uc3RydWN0b3IoY2F1c2UpIHtcbiAgICBzdXBlcihcIkZhaWxlZCB0byByZWZyZXNoIGF1dGhlbnRpY2F0aW9uIHRva2VuLlwiKTtcbiAgICB0aGlzLm5hbWUgPSBcIlJlZnJlc2hBY2Nlc3NUb2tlbkZhaWxlZEVycm9yXCI7XG4gICAgaWYgKGNhdXNlICE9PSB2b2lkIDApIHtcbiAgICAgIHRoaXMuY2F1c2UgPSBjYXVzZTtcbiAgICB9XG4gIH1cbn1cbmNsYXNzIFZlcmNlbEFwcFRva2VuRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gIGNvbnN0cnVjdG9yKG1lc3NhZ2UsIG9wdGlvbnMgPSB7fSkge1xuICAgIHN1cGVyKG1lc3NhZ2UpO1xuICAgIHRoaXMubmFtZSA9IFwiVmVyY2VsQXBwVG9rZW5FcnJvclwiO1xuICAgIHRoaXMuY29kZSA9IG9wdGlvbnMuY29kZTtcbiAgICB0aGlzLnN0YXR1cyA9IG9wdGlvbnMuc3RhdHVzO1xuICAgIHRoaXMucmV0cnlBZnRlck1zID0gb3B0aW9ucy5yZXRyeUFmdGVyTXM7XG4gIH1cbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBBY2Nlc3NUb2tlbk1pc3NpbmdFcnJvcixcbiAgUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IsXG4gIFZlcmNlbEFwcFRva2VuRXJyb3Jcbn0pO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9fY3JlYXRlID0gT2JqZWN0LmNyZWF0ZTtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2dldFByb3RvT2YgPSBPYmplY3QuZ2V0UHJvdG90eXBlT2Y7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvRVNNID0gKG1vZCwgaXNOb2RlTW9kZSwgdGFyZ2V0KSA9PiAodGFyZ2V0ID0gbW9kICE9IG51bGwgPyBfX2NyZWF0ZShfX2dldFByb3RvT2YobW9kKSkgOiB7fSwgX19jb3B5UHJvcHMoXG4gIC8vIElmIHRoZSBpbXBvcnRlciBpcyBpbiBub2RlIGNvbXBhdGliaWxpdHkgbW9kZSBvciB0aGlzIGlzIG5vdCBhbiBFU01cbiAgLy8gZmlsZSB0aGF0IGhhcyBiZWVuIGNvbnZlcnRlZCB0byBhIENvbW1vbkpTIGZpbGUgdXNpbmcgYSBCYWJlbC1cbiAgLy8gY29tcGF0aWJsZSB0cmFuc2Zvcm0gKGkuZS4gXCJfX2VzTW9kdWxlXCIgaGFzIG5vdCBiZWVuIHNldCksIHRoZW4gc2V0XG4gIC8vIFwiZGVmYXVsdFwiIHRvIHRoZSBDb21tb25KUyBcIm1vZHVsZS5leHBvcnRzXCIgZm9yIG5vZGUgY29tcGF0aWJpbGl0eS5cbiAgaXNOb2RlTW9kZSB8fCAhbW9kIHx8ICFtb2QuX19lc01vZHVsZSA/IF9fZGVmUHJvcCh0YXJnZXQsIFwiZGVmYXVsdFwiLCB7IHZhbHVlOiBtb2QsIGVudW1lcmFibGU6IHRydWUgfSkgOiB0YXJnZXQsXG4gIG1vZFxuKSk7XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciB0b2tlbl91dGlsX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KHRva2VuX3V0aWxfZXhwb3J0cywge1xuICBhc3NlcnRWZXJjZWxPaWRjVG9rZW5SZXNwb25zZTogKCkgPT4gYXNzZXJ0VmVyY2VsT2lkY1Rva2VuUmVzcG9uc2UsXG4gIGZpbmRQcm9qZWN0SW5mbzogKCkgPT4gZmluZFByb2plY3RJbmZvLFxuICBnZXRUb2tlblBheWxvYWQ6ICgpID0+IGdldFRva2VuUGF5bG9hZCxcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuOiAoKSA9PiBnZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlbkZyb21DbGk6ICgpID0+IGdldFZlcmNlbE9pZGNUb2tlbkZyb21DbGksXG4gIGdldFZlcmNlbFRva2VuOiAoKSA9PiBnZXRWZXJjZWxUb2tlbixcbiAgaXNFeHBpcmVkOiAoKSA9PiBpc0V4cGlyZWQsXG4gIGxvYWRUb2tlbjogKCkgPT4gbG9hZFRva2VuLFxuICBzYXZlVG9rZW46ICgpID0+IHNhdmVUb2tlblxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyh0b2tlbl91dGlsX2V4cG9ydHMpO1xudmFyIHBhdGggPSBfX3RvRVNNKHJlcXVpcmUoXCJwYXRoXCIpKTtcbnZhciBmcyA9IF9fdG9FU00ocmVxdWlyZShcImZzXCIpKTtcbnZhciBpbXBvcnRfY2xpX2V4ZWMgPSByZXF1aXJlKFwiQHZlcmNlbC9jbGktZXhlY1wiKTtcbnZhciBpbXBvcnRfY2xpX2ZpbGVzID0gcmVxdWlyZShcIi4vY2xpLWZpbGVzXCIpO1xudmFyIGltcG9ydF90b2tlbl9lcnJvciA9IHJlcXVpcmUoXCIuL3Rva2VuLWVycm9yXCIpO1xudmFyIGltcG9ydF90b2tlbl9pbyA9IHJlcXVpcmUoXCIuL3Rva2VuLWlvXCIpO1xudmFyIGltcG9ydF9vYXV0aCA9IHJlcXVpcmUoXCIuL29hdXRoXCIpO1xudmFyIGltcG9ydF9hdXRoX2Vycm9ycyA9IHJlcXVpcmUoXCIuL2F1dGgtZXJyb3JzXCIpO1xuYXN5bmMgZnVuY3Rpb24gZ2V0VmVyY2VsVG9rZW4ob3B0aW9ucykge1xuICBjb25zdCBjb25maWdEaXIgPSAoMCwgaW1wb3J0X2NsaV9maWxlcy5nZXRHbG9iYWxQYXRoQ29uZmlnKSgpO1xuICBjb25zdCBhdXRoQ29uZmlnID0gKDAsIGltcG9ydF9jbGlfZmlsZXMudHJ5UmVhZEF1dGhDb25maWcpKGNvbmZpZ0Rpcik7XG4gIGlmICghYXV0aENvbmZpZyB8fCAhYXV0aENvbmZpZy50b2tlbiAmJiAhYXV0aENvbmZpZy5yZWZyZXNoVG9rZW4pIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X2F1dGhfZXJyb3JzLkFjY2Vzc1Rva2VuTWlzc2luZ0Vycm9yKCk7XG4gIH1cbiAgaWYgKGlzVmFsaWRBY2Nlc3NUb2tlbihhdXRoQ29uZmlnLCBvcHRpb25zPy5leHBpcmF0aW9uQnVmZmVyTXMpKSB7XG4gICAgcmV0dXJuIGF1dGhDb25maWcudG9rZW47XG4gIH1cbiAgaWYgKCFhdXRoQ29uZmlnLnJlZnJlc2hUb2tlbikge1xuICAgICgwLCBpbXBvcnRfY2xpX2ZpbGVzLndyaXRlQXV0aENvbmZpZykoY29uZmlnRGlyLCB7fSk7XG4gICAgdGhyb3cgbmV3IGltcG9ydF9hdXRoX2Vycm9ycy5SZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvcihcIk5vIHJlZnJlc2ggdG9rZW4gYXZhaWxhYmxlXCIpO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgdG9rZW5SZXNwb25zZSA9IGF3YWl0ICgwLCBpbXBvcnRfb2F1dGgucmVmcmVzaFRva2VuUmVxdWVzdCkoe1xuICAgICAgcmVmcmVzaF90b2tlbjogYXV0aENvbmZpZy5yZWZyZXNoVG9rZW5cbiAgICB9KTtcbiAgICBjb25zdCBbdG9rZW5zRXJyb3IsIHRva2Vuc10gPSBhd2FpdCAoMCwgaW1wb3J0X29hdXRoLnByb2Nlc3NUb2tlblJlc3BvbnNlKSh0b2tlblJlc3BvbnNlKTtcbiAgICBpZiAodG9rZW5zRXJyb3IgfHwgIXRva2Vucykge1xuICAgICAgKDAsIGltcG9ydF9jbGlfZmlsZXMud3JpdGVBdXRoQ29uZmlnKShjb25maWdEaXIsIHt9KTtcbiAgICAgIHRocm93IG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IodG9rZW5zRXJyb3IpO1xuICAgIH1cbiAgICBjb25zdCB1cGRhdGVkQ29uZmlnID0ge1xuICAgICAgdG9rZW46IHRva2Vucy5hY2Nlc3NfdG9rZW4sXG4gICAgICBleHBpcmVzQXQ6IE1hdGguZmxvb3IoRGF0ZS5ub3coKSAvIDFlMykgKyB0b2tlbnMuZXhwaXJlc19pbixcbiAgICAgIHJlZnJlc2hUb2tlbjogdG9rZW5zLnJlZnJlc2hfdG9rZW4gfHwgYXV0aENvbmZpZy5yZWZyZXNoVG9rZW5cbiAgICB9O1xuICAgICgwLCBpbXBvcnRfY2xpX2ZpbGVzLndyaXRlQXV0aENvbmZpZykoY29uZmlnRGlyLCB1cGRhdGVkQ29uZmlnKTtcbiAgICByZXR1cm4gdXBkYXRlZENvbmZpZy50b2tlbjtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAoMCwgaW1wb3J0X2NsaV9maWxlcy53cml0ZUF1dGhDb25maWcpKGNvbmZpZ0Rpciwge30pO1xuICAgIGlmIChlcnJvciBpbnN0YW5jZW9mIGltcG9ydF9hdXRoX2Vycm9ycy5BY2Nlc3NUb2tlbk1pc3NpbmdFcnJvciB8fCBlcnJvciBpbnN0YW5jZW9mIGltcG9ydF9hdXRoX2Vycm9ycy5SZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvcikge1xuICAgICAgdGhyb3cgZXJyb3I7XG4gICAgfVxuICAgIHRocm93IG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3IoZXJyb3IpO1xuICB9XG59XG5mdW5jdGlvbiBpc1ZhbGlkQWNjZXNzVG9rZW4oYXV0aENvbmZpZywgZXhwaXJhdGlvbkJ1ZmZlck1zID0gMCkge1xuICBpZiAoIWF1dGhDb25maWcudG9rZW4pXG4gICAgcmV0dXJuIGZhbHNlO1xuICBpZiAodHlwZW9mIGF1dGhDb25maWcuZXhwaXJlc0F0ICE9PSBcIm51bWJlclwiKVxuICAgIHJldHVybiB0cnVlO1xuICBjb25zdCBub3dJblNlY29uZHMgPSBNYXRoLmZsb29yKERhdGUubm93KCkgLyAxZTMpO1xuICBjb25zdCBidWZmZXJJblNlY29uZHMgPSBleHBpcmF0aW9uQnVmZmVyTXMgLyAxZTM7XG4gIHJldHVybiBhdXRoQ29uZmlnLmV4cGlyZXNBdCA+PSBub3dJblNlY29uZHMgKyBidWZmZXJJblNlY29uZHM7XG59XG5jb25zdCBDTElfSURfUEFUVEVSTiA9IC9eW0EtWmEtejAtOV1bQS1aYS16MC05Ll8tXSokLztcbmZ1bmN0aW9uIGFzc2VydENsaUlkKHZhbHVlLCBraW5kKSB7XG4gIGlmICghQ0xJX0lEX1BBVFRFUk4udGVzdCh2YWx1ZSkpIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgYEZhaWxlZCB0byByZWZyZXNoIE9JREMgdG9rZW46ICR7SlNPTi5zdHJpbmdpZnkodmFsdWUpfSBpcyBub3QgYSB2YWxpZCAke2tpbmR9IElEIG9yIG5hbWUuIFRyeSByZS1saW5raW5nIHlvdXIgcHJvamVjdCB3aXRoIFxcYHZjIGxpbmtcXGBgXG4gICAgKTtcbiAgfVxufVxuYXN5bmMgZnVuY3Rpb24gZ2V0VmVyY2VsT2lkY1Rva2VuRnJvbUNsaShwcm9qZWN0SWQsIHRlYW1JZCkge1xuICBhc3NlcnRDbGlJZChwcm9qZWN0SWQsIFwicHJvamVjdFwiKTtcbiAgaWYgKHRlYW1JZCkge1xuICAgIGFzc2VydENsaUlkKHRlYW1JZCwgXCJ0ZWFtXCIpO1xuICB9XG4gIGNvbnN0IGFyZ3MgPSBbXCJwcm9qZWN0XCIsIFwidG9rZW5cIiwgcHJvamVjdElkLCBcIi0tZm9ybWF0PWpzb25cIl07XG4gIGlmICh0ZWFtSWQpIHtcbiAgICBhcmdzLnB1c2goXCItLXNjb3BlXCIsIHRlYW1JZCk7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCB7IHN0ZG91dCB9ID0gYXdhaXQgKDAsIGltcG9ydF9jbGlfZXhlYy5leGVjVmVyY2VsQ2xpKShhcmdzLCB7IGxvY2FsQmluOiBmYWxzZSB9KTtcbiAgICBsZXQgcGFyc2VkT3V0cHV0O1xuICAgIGlmICh0eXBlb2Ygc3Rkb3V0ICE9PSBcInN0cmluZ1wiKSB7XG4gICAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgICBcIkZhaWxlZCB0byByZWZyZXNoIE9JREMgdG9rZW46IGB2ZXJjZWwgcHJvamVjdCB0b2tlbmAgZGlkIG5vdCByZXR1cm4gc3Rkb3V0XCJcbiAgICAgICk7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBwYXJzZWRPdXRwdXQgPSBKU09OLnBhcnNlKHN0ZG91dCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgICBcIkZhaWxlZCB0byByZWZyZXNoIE9JREMgdG9rZW46IGB2ZXJjZWwgcHJvamVjdCB0b2tlbmAgcmV0dXJuZWQgaW52YWxpZCBKU09OOiBcIiArIHN0ZG91dFxuICAgICAgKTtcbiAgICB9XG4gICAgYXNzZXJ0VmVyY2VsT2lkY1Rva2VuUmVzcG9uc2UocGFyc2VkT3V0cHV0KTtcbiAgICByZXR1cm4gcGFyc2VkT3V0cHV0O1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGlmIChlcnJvciBpbnN0YW5jZW9mIGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcikge1xuICAgICAgdGhyb3cgZXJyb3I7XG4gICAgfVxuICAgIGxldCBtZXNzYWdlID0gZXJyb3IgaW5zdGFuY2VvZiBFcnJvciA/IGVycm9yLm1lc3NhZ2UgOiBcIlwiO1xuICAgIGNvbnN0IHN0ZGVyciA9IGVycm9yIGluc3RhbmNlb2YgaW1wb3J0X2NsaV9leGVjLlZlcmNlbENsaUVycm9yID8gZXJyb3Iuc3RkZXJyPy50cmltKCkgOiB2b2lkIDA7XG4gICAgaWYgKHN0ZGVyciAmJiAhbWVzc2FnZS5pbmNsdWRlcyhzdGRlcnIpKSB7XG4gICAgICBtZXNzYWdlID0gYCR7bWVzc2FnZX1cbiR7c3RkZXJyfWAudHJpbSgpO1xuICAgIH1cbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgbWVzc2FnZSA/IGBGYWlsZWQgdG8gcmVmcmVzaCBPSURDIHRva2VuIHdpdGggdGhlIFZlcmNlbCBDTEk6ICR7bWVzc2FnZX1gIDogXCJGYWlsZWQgdG8gcmVmcmVzaCBPSURDIHRva2VuIHdpdGggdGhlIFZlcmNlbCBDTElcIixcbiAgICAgIGVycm9yXG4gICAgKTtcbiAgfVxufVxuYXN5bmMgZnVuY3Rpb24gZ2V0VmVyY2VsT2lkY1Rva2VuKGF1dGhUb2tlbiwgcHJvamVjdElkLCB0ZWFtSWQpIHtcbiAgY29uc3QgdXJsID0gYGh0dHBzOi8vYXBpLnZlcmNlbC5jb20vdjEvcHJvamVjdHMvJHtwcm9qZWN0SWR9L3Rva2VuP3NvdXJjZT12ZXJjZWwtb2lkYy1yZWZyZXNoJHt0ZWFtSWQgPyBgJnRlYW1JZD0ke3RlYW1JZH1gIDogXCJcIn1gO1xuICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCh1cmwsIHtcbiAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgIGhlYWRlcnM6IHtcbiAgICAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHthdXRoVG9rZW59YFxuICAgIH1cbiAgfSk7XG4gIGlmICghcmVzLm9rKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgIGBGYWlsZWQgdG8gcmVmcmVzaCBPSURDIHRva2VuOiAke3Jlcy5zdGF0dXNUZXh0fWBcbiAgICApO1xuICB9XG4gIGNvbnN0IHRva2VuUmVzID0gYXdhaXQgcmVzLmpzb24oKTtcbiAgYXNzZXJ0VmVyY2VsT2lkY1Rva2VuUmVzcG9uc2UodG9rZW5SZXMpO1xuICByZXR1cm4gdG9rZW5SZXM7XG59XG5mdW5jdGlvbiBhc3NlcnRWZXJjZWxPaWRjVG9rZW5SZXNwb25zZShyZXMpIHtcbiAgaWYgKCFyZXMgfHwgdHlwZW9mIHJlcyAhPT0gXCJvYmplY3RcIikge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWZXJjZWwgT0lEQyB0b2tlbiBpcyBtYWxmb3JtZWQuIEV4cGVjdGVkIGFuIG9iamVjdC5cIik7XG4gIH1cbiAgaWYgKCEoXCJ0b2tlblwiIGluIHJlcykgfHwgdHlwZW9mIHJlcy50b2tlbiAhPT0gXCJzdHJpbmdcIikge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXG4gICAgICBcIlZlcmNlbCBPSURDIHRva2VuIGlzIG1hbGZvcm1lZC4gRXhwZWN0ZWQgYSBzdHJpbmctdmFsdWVkIHRva2VuIHByb3BlcnR5LlwiXG4gICAgKTtcbiAgfVxufVxuZnVuY3Rpb24gZmluZFByb2plY3RJbmZvKCkge1xuICBjb25zdCBkaXIgPSAoMCwgaW1wb3J0X3Rva2VuX2lvLmZpbmRSb290RGlyKSgpO1xuICBpZiAoIWRpcikge1xuICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IoXG4gICAgICBcIlVuYWJsZSB0byBmaW5kIHByb2plY3Qgcm9vdCBkaXJlY3RvcnkuIEhhdmUgeW91IGxpbmtlZCB5b3VyIHByb2plY3Qgd2l0aCBgdmMgbGluaz9gXCJcbiAgICApO1xuICB9XG4gIGNvbnN0IHByalBhdGggPSBwYXRoLmpvaW4oZGlyLCBcIi52ZXJjZWxcIiwgXCJwcm9qZWN0Lmpzb25cIik7XG4gIGlmICghZnMuZXhpc3RzU3luYyhwcmpQYXRoKSkge1xuICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IoXG4gICAgICBcInByb2plY3QuanNvbiBub3QgZm91bmQsIGhhdmUgeW91IGxpbmtlZCB5b3VyIHByb2plY3Qgd2l0aCBgdmMgbGluaz9gXCJcbiAgICApO1xuICB9XG4gIGNvbnN0IHByaiA9IEpTT04ucGFyc2UoZnMucmVhZEZpbGVTeW5jKHByalBhdGgsIFwidXRmOFwiKSk7XG4gIGlmICh0eXBlb2YgcHJqLnByb2plY3RJZCAhPT0gXCJzdHJpbmdcIiAmJiB0eXBlb2YgcHJqLm9yZ0lkICE9PSBcInN0cmluZ1wiKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcbiAgICAgIFwiRXhwZWN0ZWQgYSBzdHJpbmctdmFsdWVkIHByb2plY3RJZCBwcm9wZXJ0eS4gVHJ5IHJ1bm5pbmcgYHZjIGxpbmtgIHRvIHJlLWxpbmsgeW91ciBwcm9qZWN0LlwiXG4gICAgKTtcbiAgfVxuICByZXR1cm4geyBwcm9qZWN0SWQ6IHByai5wcm9qZWN0SWQsIHRlYW1JZDogcHJqLm9yZ0lkIH07XG59XG5mdW5jdGlvbiBnZXRUb2tlbkNhY2hlUGF0aChkaXIsIHByb2plY3RJZCkge1xuICBhc3NlcnRDbGlJZChwcm9qZWN0SWQsIFwicHJvamVjdFwiKTtcbiAgcmV0dXJuIHBhdGguam9pbihkaXIsIFwiY29tLnZlcmNlbC50b2tlblwiLCBgJHtwcm9qZWN0SWR9Lmpzb25gKTtcbn1cbmZ1bmN0aW9uIHNhdmVUb2tlbih0b2tlbiwgcHJvamVjdElkKSB7XG4gIGNvbnN0IGRpciA9ICgwLCBpbXBvcnRfdG9rZW5faW8uZ2V0VXNlckRhdGFEaXIpKCk7XG4gIGlmICghZGlyKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF90b2tlbl9lcnJvci5WZXJjZWxPaWRjVG9rZW5FcnJvcihcbiAgICAgIFwiVW5hYmxlIHRvIGZpbmQgdXNlciBkYXRhIGRpcmVjdG9yeS4gUGxlYXNlIHJlYWNoIG91dCB0byBWZXJjZWwgc3VwcG9ydC5cIlxuICAgICk7XG4gIH1cbiAgY29uc3QgdG9rZW5QYXRoID0gZ2V0VG9rZW5DYWNoZVBhdGgoZGlyLCBwcm9qZWN0SWQpO1xuICBjb25zdCB0b2tlbkpzb24gPSBKU09OLnN0cmluZ2lmeSh0b2tlbik7XG4gIGZzLm1rZGlyU3luYyhwYXRoLmRpcm5hbWUodG9rZW5QYXRoKSwgeyBtb2RlOiA1MDQsIHJlY3Vyc2l2ZTogdHJ1ZSB9KTtcbiAgZnMud3JpdGVGaWxlU3luYyh0b2tlblBhdGgsIHRva2VuSnNvbik7XG4gIGZzLmNobW9kU3luYyh0b2tlblBhdGgsIDQzMik7XG4gIHJldHVybjtcbn1cbmZ1bmN0aW9uIGxvYWRUb2tlbihwcm9qZWN0SWQpIHtcbiAgY29uc3QgZGlyID0gKDAsIGltcG9ydF90b2tlbl9pby5nZXRVc2VyRGF0YURpcikoKTtcbiAgaWYgKCFkaXIpIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgXCJVbmFibGUgdG8gZmluZCB1c2VyIGRhdGEgZGlyZWN0b3J5LiBQbGVhc2UgcmVhY2ggb3V0IHRvIFZlcmNlbCBzdXBwb3J0LlwiXG4gICAgKTtcbiAgfVxuICBjb25zdCB0b2tlblBhdGggPSBnZXRUb2tlbkNhY2hlUGF0aChkaXIsIHByb2plY3RJZCk7XG4gIGlmICghZnMuZXhpc3RzU3luYyh0b2tlblBhdGgpKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgY29uc3QgdG9rZW4gPSBKU09OLnBhcnNlKGZzLnJlYWRGaWxlU3luYyh0b2tlblBhdGgsIFwidXRmOFwiKSk7XG4gIGFzc2VydFZlcmNlbE9pZGNUb2tlblJlc3BvbnNlKHRva2VuKTtcbiAgcmV0dXJuIHRva2VuO1xufVxuZnVuY3Rpb24gZ2V0VG9rZW5QYXlsb2FkKHRva2VuKSB7XG4gIGNvbnN0IHRva2VuUGFydHMgPSB0b2tlbi5zcGxpdChcIi5cIik7XG4gIGlmICh0b2tlblBhcnRzLmxlbmd0aCAhPT0gMykge1xuICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IoXCJJbnZhbGlkIHRva2VuLlwiKTtcbiAgfVxuICBjb25zdCBiYXNlNjQgPSB0b2tlblBhcnRzWzFdLnJlcGxhY2UoLy0vZywgXCIrXCIpLnJlcGxhY2UoL18vZywgXCIvXCIpO1xuICBjb25zdCBwYWRkZWQgPSBiYXNlNjQucGFkRW5kKFxuICAgIGJhc2U2NC5sZW5ndGggKyAoNCAtIGJhc2U2NC5sZW5ndGggJSA0KSAlIDQsXG4gICAgXCI9XCJcbiAgKTtcbiAgcmV0dXJuIEpTT04ucGFyc2UoQnVmZmVyLmZyb20ocGFkZGVkLCBcImJhc2U2NFwiKS50b1N0cmluZyhcInV0ZjhcIikpO1xufVxuZnVuY3Rpb24gaXNFeHBpcmVkKHRva2VuLCBidWZmZXJNcyA9IDApIHtcbiAgcmV0dXJuIHRva2VuLmV4cCAqIDFlMyA8IERhdGUubm93KCkgKyBidWZmZXJNcztcbn1cbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBhc3NlcnRWZXJjZWxPaWRjVG9rZW5SZXNwb25zZSxcbiAgZmluZFByb2plY3RJbmZvLFxuICBnZXRUb2tlblBheWxvYWQsXG4gIGdldFZlcmNlbE9pZGNUb2tlbixcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuRnJvbUNsaSxcbiAgZ2V0VmVyY2VsVG9rZW4sXG4gIGlzRXhwaXJlZCxcbiAgbG9hZFRva2VuLFxuICBzYXZlVG9rZW5cbn0pO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciB0b2tlbl9leHBvcnRzID0ge307XG5fX2V4cG9ydCh0b2tlbl9leHBvcnRzLCB7XG4gIHJlZnJlc2hUb2tlbjogKCkgPT4gcmVmcmVzaFRva2VuXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKHRva2VuX2V4cG9ydHMpO1xudmFyIGltcG9ydF9jbGlfZmlsZXMgPSByZXF1aXJlKFwiLi9jbGktZmlsZXNcIik7XG52YXIgaW1wb3J0X2NsaV9leGVjID0gcmVxdWlyZShcIkB2ZXJjZWwvY2xpLWV4ZWNcIik7XG52YXIgaW1wb3J0X3Rva2VuX2Vycm9yID0gcmVxdWlyZShcIi4vdG9rZW4tZXJyb3JcIik7XG52YXIgaW1wb3J0X3Rva2VuX3V0aWwgPSByZXF1aXJlKFwiLi90b2tlbi11dGlsXCIpO1xuYXN5bmMgZnVuY3Rpb24gcmVmcmVzaFRva2VuKG9wdGlvbnMpIHtcbiAgbGV0IHByb2plY3RJZCA9IG9wdGlvbnM/LnByb2plY3Q7XG4gIGxldCB0ZWFtSWQgPSBvcHRpb25zPy50ZWFtO1xuICBpZiAoIXByb2plY3RJZCAmJiAhdGVhbUlkKSB7XG4gICAgY29uc3QgcHJvamVjdEluZm8gPSAoMCwgaW1wb3J0X3Rva2VuX3V0aWwuZmluZFByb2plY3RJbmZvKSgpO1xuICAgIHByb2plY3RJZCA9IHByb2plY3RJbmZvLnByb2plY3RJZDtcbiAgICB0ZWFtSWQgPSBwcm9qZWN0SW5mby50ZWFtSWQ7XG4gIH0gZWxzZSBpZiAoIXByb2plY3RJZCB8fCAhdGVhbUlkKSB7XG4gICAgY29uc3QgcHJvamVjdEluZm8gPSAoMCwgaW1wb3J0X3Rva2VuX3V0aWwuZmluZFByb2plY3RJbmZvKSgpO1xuICAgIHByb2plY3RJZCA9IHByb2plY3RJZCA/PyBwcm9qZWN0SW5mby5wcm9qZWN0SWQ7XG4gICAgdGVhbUlkID0gdGVhbUlkID8/IHByb2plY3RJbmZvLnRlYW1JZDtcbiAgfVxuICBpZiAoIXByb2plY3RJZCkge1xuICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IoXG4gICAgICBcIkZhaWxlZCB0byByZWZyZXNoIE9JREMgdG9rZW46IE5vIHByb2plY3Qgc3BlY2lmaWVkLiBUcnkgcmUtbGlua2luZyB5b3VyIHByb2plY3Qgd2l0aCBgdmMgbGlua2BcIlxuICAgICk7XG4gIH1cbiAgbGV0IG1heWJlVG9rZW4gPSAoMCwgaW1wb3J0X3Rva2VuX3V0aWwubG9hZFRva2VuKShwcm9qZWN0SWQpO1xuICBpZiAoIW1heWJlVG9rZW4gfHwgKDAsIGltcG9ydF90b2tlbl91dGlsLmlzRXhwaXJlZCkoKDAsIGltcG9ydF90b2tlbl91dGlsLmdldFRva2VuUGF5bG9hZCkobWF5YmVUb2tlbi50b2tlbiksIG9wdGlvbnM/LmV4cGlyYXRpb25CdWZmZXJNcykpIHtcbiAgICB0cnkge1xuICAgICAgbWF5YmVUb2tlbiA9IGF3YWl0ICgwLCBpbXBvcnRfdG9rZW5fdXRpbC5nZXRWZXJjZWxPaWRjVG9rZW5Gcm9tQ2xpKShwcm9qZWN0SWQsIHRlYW1JZCk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGlmICghaXNDbGlDb21wYXRpYmlsaXR5RmFpbHVyZShlcnJvcikgfHwgcmVxdWlyZXNDbGlMb2dpbigpKSB7XG4gICAgICAgIHRocm93IGVycm9yO1xuICAgICAgfVxuICAgICAgY29uc3QgYXV0aFRva2VuID0gYXdhaXQgKDAsIGltcG9ydF90b2tlbl91dGlsLmdldFZlcmNlbFRva2VuKSh7XG4gICAgICAgIGV4cGlyYXRpb25CdWZmZXJNczogb3B0aW9ucz8uZXhwaXJhdGlvbkJ1ZmZlck1zXG4gICAgICB9KTtcbiAgICAgIG1heWJlVG9rZW4gPSBhd2FpdCAoMCwgaW1wb3J0X3Rva2VuX3V0aWwuZ2V0VmVyY2VsT2lkY1Rva2VuKShhdXRoVG9rZW4sIHByb2plY3RJZCwgdGVhbUlkKTtcbiAgICB9XG4gICAgaWYgKCFtYXliZVRva2VuKSB7XG4gICAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFwiRmFpbGVkIHRvIHJlZnJlc2ggT0lEQyB0b2tlblwiKTtcbiAgICB9XG4gICAgKDAsIGltcG9ydF90b2tlbl91dGlsLnNhdmVUb2tlbikobWF5YmVUb2tlbiwgcHJvamVjdElkKTtcbiAgfVxuICBwcm9jZXNzLmVudi5WRVJDRUxfT0lEQ19UT0tFTiA9IG1heWJlVG9rZW4udG9rZW47XG4gIHJldHVybjtcbn1cbmZ1bmN0aW9uIGlzQ2xpQ29tcGF0aWJpbGl0eUZhaWx1cmUoZXJyb3IpIHtcbiAgcmV0dXJuIGVycm9yIGluc3RhbmNlb2YgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yICYmIGVycm9yLmNhdXNlIGluc3RhbmNlb2YgaW1wb3J0X2NsaV9leGVjLlZlcmNlbENsaUVycm9yICYmIChlcnJvci5jYXVzZS5jb2RlID09PSBcIlZFUkNFTF9DTElfTk9UX0ZPVU5EXCIgfHwgZXJyb3IuY2F1c2UuY29kZSA9PT0gXCJWRVJDRUxfQ0xJX0VSUk9SRURcIik7XG59XG5mdW5jdGlvbiByZXF1aXJlc0NsaUxvZ2luKCkge1xuICBjb25zdCBjb25maWdEaXIgPSAoMCwgaW1wb3J0X2NsaV9maWxlcy5nZXRHbG9iYWxQYXRoQ29uZmlnKSgpO1xuICBpZiAocHJvY2Vzcy5lbnYuX19WRVJDRUxfRkZfRFBPUCA9PT0gXCIxXCIgfHwgKDAsIGltcG9ydF9jbGlfZmlsZXMuZ2V0TGlrZWx5RWZmZWN0aXZlQ3JlZFN0b3JhZ2UpKGNvbmZpZ0RpcikgPT09IFwia2V5cmluZ1wiKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgaWYgKHByb2Nlc3MuZW52Ll9fVkVSQ0VMX0ZGX0RQT1AgPT09IFwiMFwiKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHRyeSB7XG4gICAgcmV0dXJuICgwLCBpbXBvcnRfY2xpX2ZpbGVzLnJlYWRHbG9iYWxDb25maWdGaWxlKSgoMCwgaW1wb3J0X2NsaV9maWxlcy5nZXRDb25maWdGaWxlUGF0aCkoY29uZmlnRGlyKSkuZHBvcExvZ2luID09PSB0cnVlO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGlmIChlcnJvci5jb2RlID09PSBcIkVOT0VOVFwiKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRocm93IGVycm9yO1xuICB9XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgcmVmcmVzaFRva2VuXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZSA9IE9iamVjdC5jcmVhdGU7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19nZXRQcm90b09mID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0VTTSA9IChtb2QsIGlzTm9kZU1vZGUsIHRhcmdldCkgPT4gKHRhcmdldCA9IG1vZCAhPSBudWxsID8gX19jcmVhdGUoX19nZXRQcm90b09mKG1vZCkpIDoge30sIF9fY29weVByb3BzKFxuICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNXG4gIC8vIGZpbGUgdGhhdCBoYXMgYmVlbiBjb252ZXJ0ZWQgdG8gYSBDb21tb25KUyBmaWxlIHVzaW5nIGEgQmFiZWwtXG4gIC8vIGNvbXBhdGlibGUgdHJhbnNmb3JtIChpLmUuIFwiX19lc01vZHVsZVwiIGhhcyBub3QgYmVlbiBzZXQpLCB0aGVuIHNldFxuICAvLyBcImRlZmF1bHRcIiB0byB0aGUgQ29tbW9uSlMgXCJtb2R1bGUuZXhwb3J0c1wiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuXG4gIGlzTm9kZU1vZGUgfHwgIW1vZCB8fCAhbW9kLl9fZXNNb2R1bGUgPyBfX2RlZlByb3AodGFyZ2V0LCBcImRlZmF1bHRcIiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LFxuICBtb2RcbikpO1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3dpdGhfcmVmcmVzaF9leHBvcnRzID0ge307XG5fX2V4cG9ydChnZXRfdmVyY2VsX29pZGNfdG9rZW5fd2l0aF9yZWZyZXNoX2V4cG9ydHMsIHtcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuOiAoKSA9PiBnZXRWZXJjZWxPaWRjVG9rZW5cbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3dpdGhfcmVmcmVzaF9leHBvcnRzKTtcbnZhciBpbXBvcnRfcHJvbWlzZXMgPSByZXF1aXJlKFwibm9kZTpmcy9wcm9taXNlc1wiKTtcbnZhciBpbXBvcnRfZXhjaGFuZ2VfdmVyY2VsX29pZGNfdG9rZW4gPSByZXF1aXJlKFwiLi9leGNoYW5nZS12ZXJjZWwtb2lkYy10b2tlblwiKTtcbnZhciBpbXBvcnRfZ2V0X2NvbnRleHQgPSByZXF1aXJlKFwiLi9nZXQtY29udGV4dFwiKTtcbnZhciBpbXBvcnRfZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3N5bmMgPSByZXF1aXJlKFwiLi9nZXQtdmVyY2VsLW9pZGMtdG9rZW4tc3luY1wiKTtcbnZhciBpbXBvcnRfdG9rZW5fZXJyb3IgPSByZXF1aXJlKFwiLi90b2tlbi1lcnJvclwiKTtcbmFzeW5jIGZ1bmN0aW9uIGdldFZlcmNlbE9pZGNUb2tlbihvcHRpb25zKSB7XG4gIGxldCB0b2tlbiA9IFwiXCI7XG4gIGxldCBlcnI7XG4gIGNvbnN0IHRva2VuRnJvbUZpbGUgPSAoMCwgaW1wb3J0X2dldF9jb250ZXh0LmdldENvbnRleHQpKCkuaGVhZGVycz8uW1wieC12ZXJjZWwtb2lkYy10b2tlblwiXSA/IG51bGwgOiBhd2FpdCB0cnlPaWRjVG9rZW5Gcm9tRmlsZSgpO1xuICB0cnkge1xuICAgIHRva2VuID0gdG9rZW5Gcm9tRmlsZSA/PyAoMCwgaW1wb3J0X2dldF92ZXJjZWxfb2lkY190b2tlbl9zeW5jLmdldFZlcmNlbE9pZGNUb2tlblN5bmMpKCk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgZXJyID0gZXJyb3I7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBbeyBnZXRUb2tlblBheWxvYWQsIGlzRXhwaXJlZCB9LCB7IHJlZnJlc2hUb2tlbiB9XSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICAgIGF3YWl0IGltcG9ydChcIi4vdG9rZW4tdXRpbC5qc1wiKSxcbiAgICAgIGF3YWl0IGltcG9ydChcIi4vdG9rZW4uanNcIilcbiAgICBdKTtcbiAgICBpZiAoIXRva2VuIHx8IGlzRXhwaXJlZChnZXRUb2tlblBheWxvYWQodG9rZW4pLCBvcHRpb25zPy5leHBpcmF0aW9uQnVmZmVyTXMpKSB7XG4gICAgICBhd2FpdCByZWZyZXNoVG9rZW4ob3B0aW9ucyk7XG4gICAgICB0b2tlbiA9ICgwLCBpbXBvcnRfZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3N5bmMuZ2V0VmVyY2VsT2lkY1Rva2VuU3luYykoKTtcbiAgICB9XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgbGV0IG1lc3NhZ2UgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogXCJcIjtcbiAgICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBFcnJvcikge1xuICAgICAgbWVzc2FnZSA9IGAke21lc3NhZ2V9XG4ke2Vycm9yLm1lc3NhZ2V9YDtcbiAgICB9XG4gICAgaWYgKG1lc3NhZ2UpIHtcbiAgICAgIHRocm93IG5ldyBpbXBvcnRfdG9rZW5fZXJyb3IuVmVyY2VsT2lkY1Rva2VuRXJyb3IobWVzc2FnZSk7XG4gICAgfVxuICAgIHRocm93IGVycm9yO1xuICB9XG4gIGlmIChvcHRpb25zPy5hdWRpZW5jZSkge1xuICAgIHRva2VuID0gYXdhaXQgKDAsIGltcG9ydF9leGNoYW5nZV92ZXJjZWxfb2lkY190b2tlbi5leGNoYW5nZVBsYXRmb3JtVmVyY2VsT2lkY1Rva2VuKSh7XG4gICAgICB0b2tlbixcbiAgICAgIGF1ZGllbmNlOiBvcHRpb25zLmF1ZGllbmNlLFxuICAgICAganRpOiBvcHRpb25zLmp0aSxcbiAgICAgIHNraXBDYWNoZTogb3B0aW9ucy5za2lwQ2FjaGUsXG4gICAgICBzaWduYWw6IG9wdGlvbnMuc2lnbmFsLFxuICAgICAgZXhwaXJhdGlvbkJ1ZmZlck1zOiBvcHRpb25zLmV4cGlyYXRpb25CdWZmZXJNc1xuICAgIH0pO1xuICB9XG4gIHJldHVybiB0b2tlbjtcbn1cbmFzeW5jIGZ1bmN0aW9uIHRyeU9pZGNUb2tlbkZyb21GaWxlKCkge1xuICBjb25zdCB0b2tlbkZpbGUgPSBwcm9jZXNzLmVudi5WRVJDRUxfT0lEQ19UT0tFTl9GSUxFO1xuICBpZiAoIXRva2VuRmlsZSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGNvbnN0IHRva2VuID0gKGF3YWl0ICgwLCBpbXBvcnRfcHJvbWlzZXMucmVhZEZpbGUpKHRva2VuRmlsZSwgXCJ1dGY4XCIpKS50cmltKCk7XG4gIGlmICghdG9rZW4pIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X3Rva2VuX2Vycm9yLlZlcmNlbE9pZGNUb2tlbkVycm9yKFxuICAgICAgYFRoZSBWZXJjZWwgT0lEQyB0b2tlbiBmaWxlIGlzIGVtcHR5OiAke3Rva2VuRmlsZX1gXG4gICAgKTtcbiAgfVxuICByZXR1cm4gdG9rZW47XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgY3JlYXRlX3ZlcmNlbF9hcHBfdG9rZW5fcHJvdmlkZXJfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoY3JlYXRlX3ZlcmNlbF9hcHBfdG9rZW5fcHJvdmlkZXJfZXhwb3J0cywge1xuICBjcmVhdGVWZXJjZWxBcHBBdXRoSGVhZGVyczogKCkgPT4gY3JlYXRlVmVyY2VsQXBwQXV0aEhlYWRlcnMsXG4gIGNyZWF0ZVZlcmNlbEFwcFRva2VuUHJvdmlkZXI6ICgpID0+IGNyZWF0ZVZlcmNlbEFwcFRva2VuUHJvdmlkZXJcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoY3JlYXRlX3ZlcmNlbF9hcHBfdG9rZW5fcHJvdmlkZXJfZXhwb3J0cyk7XG52YXIgaW1wb3J0X2F1dGhfZXJyb3JzID0gcmVxdWlyZShcIi4vYXV0aC1lcnJvcnNcIik7XG52YXIgaW1wb3J0X3VudGlsX2Fib3J0ZWQgPSByZXF1aXJlKFwiLi91bnRpbC1hYm9ydGVkXCIpO1xudmFyIGltcG9ydF92ZXJzaW9uID0gcmVxdWlyZShcIi4vdmVyc2lvblwiKTtcbmNvbnN0IFRPS0VOX0VORFBPSU5UID0gXCJodHRwczovL2FwaS52ZXJjZWwuY29tL2xvZ2luL29hdXRoL3Rva2VuXCI7XG5jb25zdCBPSURDX0JFQVJFUl9BU1NFUlRJT05fVFlQRSA9IFwidXJuOnZlcmNlbDpwYXJhbXM6b2F1dGg6Y2xpZW50LWFzc2VydGlvbi10eXBlOm9pZGMtYmVhcmVyXCI7XG5jb25zdCBERUZBVUxUX0VYUElSQVRJT05fQlVGRkVSX01TID0gNmU0O1xuY29uc3QgUkVRVUVTVF9USU1FT1VUX01TID0gM2U0O1xuY29uc3QgUkVUUllfREVMQVlfTVMgPSA1ZTM7XG5jb25zdCBNQVhfUkVUUllfREVMQVlfTVMgPSAzZTQ7XG5jb25zdCBNQVhfUkVUUllfQUZURVJfTVMgPSAzZTU7XG5mdW5jdGlvbiBjcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyKG9wdGlvbnMpIHtcbiAgY29uc3QgeyBjbGllbnRJZCwgdGVhbUlkIH0gPSBvcHRpb25zO1xuICBpZiAoIWNsaWVudElkKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcImBjbGllbnRJZGAgaXMgcmVxdWlyZWQuXCIpO1xuICB9XG4gIGlmIChvcHRpb25zLm9pZGNUb2tlbiA9PT0gdm9pZCAwID09PSAob3B0aW9ucy5jbGllbnRTZWNyZXQgPT09IHZvaWQgMCkpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiUGFzcyBleGFjdGx5IG9uZSBvZiBgb2lkY1Rva2VuYCBvciBgY2xpZW50U2VjcmV0YC5cIik7XG4gIH1cbiAgaWYgKG9wdGlvbnMuY2xpZW50U2VjcmV0ICE9PSB2b2lkIDAgJiYgIW9wdGlvbnMuY2xpZW50U2VjcmV0KSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcImBjbGllbnRTZWNyZXRgIG11c3Qgbm90IGJlIGVtcHR5LlwiKTtcbiAgfVxuICBpZiAob3B0aW9ucy5vaWRjVG9rZW4gPT09IFwiXCIpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiYG9pZGNUb2tlbmAgbXVzdCBub3QgYmUgZW1wdHkuXCIpO1xuICB9XG4gIGNvbnN0IGJ1ZmZlck1zID0gb3B0aW9ucy5leHBpcmF0aW9uQnVmZmVyTXMgPz8gREVGQVVMVF9FWFBJUkFUSU9OX0JVRkZFUl9NUztcbiAgaWYgKCEoYnVmZmVyTXMgPj0gMCkpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiYGV4cGlyYXRpb25CdWZmZXJNc2AgbXVzdCBiZSAwIG9yIG1vcmUuXCIpO1xuICB9XG4gIGxldCBjYWNoZWQ7XG4gIGxldCBwZW5kaW5nO1xuICBsZXQgZmFpbHVyZTtcbiAgbGV0IGZhaWx1cmVzID0gMDtcbiAgYXN5bmMgZnVuY3Rpb24gZ2V0TmV3VG9rZW4oKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNpZ25hbCA9IEFib3J0U2lnbmFsLnRpbWVvdXQoUkVRVUVTVF9USU1FT1VUX01TKTtcbiAgICAgIGNvbnN0IGF1dGggPSBvcHRpb25zLmNsaWVudFNlY3JldCAhPT0gdm9pZCAwID8geyBjbGllbnRTZWNyZXQ6IG9wdGlvbnMuY2xpZW50U2VjcmV0IH0gOiB7XG4gICAgICAgIG9pZGNUb2tlbjogYXdhaXQgKDAsIGltcG9ydF91bnRpbF9hYm9ydGVkLnVudGlsQWJvcnRlZCkoXG4gICAgICAgICAgcmVhZE9pZGNUb2tlbihvcHRpb25zLm9pZGNUb2tlbiksXG4gICAgICAgICAgc2lnbmFsXG4gICAgICAgIClcbiAgICAgIH07XG4gICAgICBjb25zdCByZXF1ZXN0ZWRBdCA9IERhdGUubm93KCk7XG4gICAgICBjb25zdCB7IGFjY2Vzc1Rva2VuLCBleHBpcmVzSW4gfSA9IGF3YWl0IHJlcXVlc3RWZXJjZWxBcHBUb2tlbih7XG4gICAgICAgIGNsaWVudElkLFxuICAgICAgICB0ZWFtSWQ6IHRlYW1JZCB8fCAoXCJvaWRjVG9rZW5cIiBpbiBhdXRoID8gZ2V0T3duZXJJZChhdXRoLm9pZGNUb2tlbikgOiB2b2lkIDApLFxuICAgICAgICBhdXRoLFxuICAgICAgICBzaWduYWxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgbGlmZXRpbWVNcyA9IGV4cGlyZXNJbiAqIDFlMztcbiAgICAgIGNvbnN0IGV4cGlyZXNBdCA9IHJlcXVlc3RlZEF0ICsgbGlmZXRpbWVNcztcbiAgICAgIGNvbnN0IHJlZnJlc2hNcyA9IE1hdGgubWluKGJ1ZmZlck1zLCBsaWZldGltZU1zIC8gMik7XG4gICAgICBjYWNoZWQgPSB7XG4gICAgICAgIHRva2VuOiBhY2Nlc3NUb2tlbixcbiAgICAgICAgZXhwaXJlc0F0LFxuICAgICAgICByZWZyZXNoQXQ6IGV4cGlyZXNBdCAtIHJlZnJlc2hNcyxcbiAgICAgICAgd2FpdEF0OiBleHBpcmVzQXQgLSByZWZyZXNoTXMgLyAyXG4gICAgICB9O1xuICAgICAgZmFpbHVyZSA9IHZvaWQgMDtcbiAgICAgIGZhaWx1cmVzID0gMDtcbiAgICAgIHJldHVybiBhY2Nlc3NUb2tlbjtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgZmFpbHVyZXMgKz0gMTtcbiAgICAgIGZhaWx1cmUgPSB7XG4gICAgICAgIGVycm9yLFxuICAgICAgICByZXRyeUF0OiBEYXRlLm5vdygpICsgZ2V0UmV0cnlEZWxheU1zKGZhaWx1cmVzLCBlcnJvcilcbiAgICAgIH07XG4gICAgICBpZiAoY2FjaGVkICE9PSB2b2lkIDAgJiYgRGF0ZS5ub3coKSA8IGNhY2hlZC5leHBpcmVzQXQpIHtcbiAgICAgICAgcmV0dXJuIGNhY2hlZC50b2tlbjtcbiAgICAgIH1cbiAgICAgIHRocm93IGVycm9yO1xuICAgIH1cbiAgfVxuICByZXR1cm4gKCkgPT4ge1xuICAgIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gICAgaWYgKGNhY2hlZCAhPT0gdm9pZCAwICYmIG5vdyA8IGNhY2hlZC5yZWZyZXNoQXQpIHtcbiAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoY2FjaGVkLnRva2VuKTtcbiAgICB9XG4gICAgY29uc3QgdmFsaWRUb2tlbiA9IGNhY2hlZCAhPT0gdm9pZCAwICYmIG5vdyA8IGNhY2hlZC5leHBpcmVzQXQgPyBjYWNoZWQudG9rZW4gOiB2b2lkIDA7XG4gICAgaWYgKHBlbmRpbmcgPT09IHZvaWQgMCAmJiBmYWlsdXJlICE9PSB2b2lkIDAgJiYgbm93IDwgZmFpbHVyZS5yZXRyeUF0KSB7XG4gICAgICByZXR1cm4gdmFsaWRUb2tlbiAhPT0gdm9pZCAwID8gUHJvbWlzZS5yZXNvbHZlKHZhbGlkVG9rZW4pIDogUHJvbWlzZS5yZWplY3QoZmFpbHVyZS5lcnJvcik7XG4gICAgfVxuICAgIGlmIChwZW5kaW5nID09PSB2b2lkIDApIHtcbiAgICAgIHBlbmRpbmcgPSBnZXROZXdUb2tlbigpLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICBwZW5kaW5nID0gdm9pZCAwO1xuICAgICAgfSk7XG4gICAgICBwZW5kaW5nLmNhdGNoKCgpID0+IHtcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoY2FjaGVkID09PSB2b2lkIDAgfHwgbm93ID49IGNhY2hlZC5leHBpcmVzQXQpIHtcbiAgICAgIHJldHVybiBwZW5kaW5nO1xuICAgIH1cbiAgICBpZiAobm93IDwgY2FjaGVkLndhaXRBdCkge1xuICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShjYWNoZWQudG9rZW4pO1xuICAgIH1cbiAgICByZXR1cm4gd2FpdEF0TW9zdChwZW5kaW5nLCAoY2FjaGVkLmV4cGlyZXNBdCAtIG5vdykgLyAyLCBjYWNoZWQudG9rZW4pO1xuICB9O1xufVxuZnVuY3Rpb24gY3JlYXRlVmVyY2VsQXBwQXV0aEhlYWRlcnMob3B0aW9ucykge1xuICBjb25zdCBnZXRWZXJjZWxBcHBUb2tlbiA9IGNyZWF0ZVZlcmNlbEFwcFRva2VuUHJvdmlkZXIob3B0aW9ucyk7XG4gIHJldHVybiBhc3luYyAoKSA9PiAoe1xuICAgIGF1dGhvcml6YXRpb246IGBCZWFyZXIgJHthd2FpdCBnZXRWZXJjZWxBcHBUb2tlbigpfWBcbiAgfSk7XG59XG5mdW5jdGlvbiBnZXRSZXRyeURlbGF5TXMoZmFpbHVyZXMsIGVycm9yKSB7XG4gIGNvbnN0IGJhY2tvZmZNcyA9IE1hdGgubWluKFJFVFJZX0RFTEFZX01TICogMiAqKiAoZmFpbHVyZXMgLSAxKSwgTUFYX1JFVFJZX0RFTEFZX01TKSAqICgwLjUgKyBNYXRoLnJhbmRvbSgpKTtcbiAgY29uc3QgcmV0cnlBZnRlck1zID0gZXJyb3IgaW5zdGFuY2VvZiBpbXBvcnRfYXV0aF9lcnJvcnMuVmVyY2VsQXBwVG9rZW5FcnJvciAmJiBlcnJvci5yZXRyeUFmdGVyTXMgIT09IHZvaWQgMCA/IE1hdGgubWluKGVycm9yLnJldHJ5QWZ0ZXJNcywgTUFYX1JFVFJZX0FGVEVSX01TKSA6IDA7XG4gIHJldHVybiBNYXRoLm1heChiYWNrb2ZmTXMsIHJldHJ5QWZ0ZXJNcyk7XG59XG5mdW5jdGlvbiBwYXJzZVJldHJ5QWZ0ZXJNcyh2YWx1ZSkge1xuICBpZiAodmFsdWUgPT09IG51bGwgfHwgIXZhbHVlLnRyaW0oKSkge1xuICAgIHJldHVybiB2b2lkIDA7XG4gIH1cbiAgY29uc3Qgc2Vjb25kcyA9IE51bWJlcih2YWx1ZSk7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUoc2Vjb25kcykpIHtcbiAgICByZXR1cm4gTWF0aC5tYXgoMCwgc2Vjb25kcyAqIDFlMyk7XG4gIH1cbiAgY29uc3QgZGF0ZSA9IERhdGUucGFyc2UodmFsdWUpO1xuICByZXR1cm4gTnVtYmVyLmlzTmFOKGRhdGUpID8gdm9pZCAwIDogTWF0aC5tYXgoMCwgZGF0ZSAtIERhdGUubm93KCkpO1xufVxuY29uc3QgVkVSQ0VMX09JRENfSVNTVUVSID0gXCJodHRwczovL29pZGMudmVyY2VsLmNvbVwiO1xuZnVuY3Rpb24gZ2V0T3duZXJJZChvaWRjVG9rZW4pIHtcbiAgY29uc3QgcGF5bG9hZCA9IG9pZGNUb2tlbi5zcGxpdChcIi5cIilbMV07XG4gIGlmICghcGF5bG9hZCkge1xuICAgIHJldHVybiB2b2lkIDA7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBjbGFpbXMgPSBhc1JlY29yZChcbiAgICAgIEpTT04ucGFyc2UoYXRvYihwYXlsb2FkLnJlcGxhY2UoLy0vZywgXCIrXCIpLnJlcGxhY2UoL18vZywgXCIvXCIpKSlcbiAgICApO1xuICAgIGNvbnN0IGlzcyA9IGFzU3RyaW5nKGNsYWltcz8uaXNzKTtcbiAgICBpZiAoaXNzICE9PSBWRVJDRUxfT0lEQ19JU1NVRVIgJiYgIWlzcz8uc3RhcnRzV2l0aChgJHtWRVJDRUxfT0lEQ19JU1NVRVJ9L2ApKSB7XG4gICAgICByZXR1cm4gdm9pZCAwO1xuICAgIH1cbiAgICBjb25zdCBvd25lcklkID0gYXNTdHJpbmcoY2xhaW1zPy5vd25lcl9pZCk7XG4gICAgcmV0dXJuIG93bmVySWQ/LnN0YXJ0c1dpdGgoXCJ0ZWFtX1wiKSA/IG93bmVySWQgOiB2b2lkIDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB2b2lkIDA7XG4gIH1cbn1cbmZ1bmN0aW9uIHdhaXRBdE1vc3QocHJvbWlzZSwgbXMsIGZhbGxiYWNrKSB7XG4gIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHJlc29sdmUoZmFsbGJhY2spLCBtcyk7XG4gICAgcHJvbWlzZS50aGVuKFxuICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgfSxcbiAgICAgIChlcnJvcikgPT4ge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICByZWplY3QoZXJyb3IpO1xuICAgICAgfVxuICAgICk7XG4gIH0pO1xufVxuYXN5bmMgZnVuY3Rpb24gcmVhZE9pZGNUb2tlbihvaWRjVG9rZW4pIHtcbiAgY29uc3QgdG9rZW4gPSB0eXBlb2Ygb2lkY1Rva2VuID09PSBcImZ1bmN0aW9uXCIgPyBhd2FpdCBvaWRjVG9rZW4oKSA6IG9pZGNUb2tlbjtcbiAgaWYgKHR5cGVvZiB0b2tlbiAhPT0gXCJzdHJpbmdcIiB8fCAhdG9rZW4udHJpbSgpKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF9hdXRoX2Vycm9ycy5WZXJjZWxBcHBUb2tlbkVycm9yKFwiVGhlIE9JREMgdG9rZW4gaXMgZW1wdHkuXCIpO1xuICB9XG4gIHJldHVybiB0b2tlbi50cmltKCk7XG59XG5hc3luYyBmdW5jdGlvbiByZXF1ZXN0VmVyY2VsQXBwVG9rZW4oe1xuICBjbGllbnRJZCxcbiAgdGVhbUlkLFxuICBhdXRoLFxuICBzaWduYWxcbn0pIHtcbiAgY29uc3QgZm9ybSA9IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgIGdyYW50X3R5cGU6IFwiY2xpZW50X2NyZWRlbnRpYWxzXCIsXG4gICAgY2xpZW50X2lkOiBjbGllbnRJZFxuICB9KTtcbiAgaWYgKFwiY2xpZW50U2VjcmV0XCIgaW4gYXV0aCkge1xuICAgIGZvcm0uc2V0KFwiY2xpZW50X3NlY3JldFwiLCBhdXRoLmNsaWVudFNlY3JldCk7XG4gIH0gZWxzZSB7XG4gICAgZm9ybS5zZXQoXCJjbGllbnRfYXNzZXJ0aW9uX3R5cGVcIiwgT0lEQ19CRUFSRVJfQVNTRVJUSU9OX1RZUEUpO1xuICAgIGZvcm0uc2V0KFwiY2xpZW50X2Fzc2VydGlvblwiLCBhdXRoLm9pZGNUb2tlbik7XG4gIH1cbiAgaWYgKHRlYW1JZCkge1xuICAgIGZvcm0uc2V0KFwidGVhbV9pZFwiLCB0ZWFtSWQpO1xuICB9XG4gIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goVE9LRU5fRU5EUE9JTlQsIHtcbiAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgIGhlYWRlcnM6IHtcbiAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkXCIsXG4gICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgXCJVc2VyLUFnZW50XCI6IGBAdmVyY2VsL29pZGNAJHtpbXBvcnRfdmVyc2lvbi52ZXJzaW9ufWBcbiAgICB9LFxuICAgIGJvZHk6IGZvcm0sXG4gICAgc2lnbmFsXG4gIH0pO1xuICBsZXQgZGF0YTtcbiAgdHJ5IHtcbiAgICBkYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGlmIChyZXNwb25zZS5vayAmJiAhKGVycm9yIGluc3RhbmNlb2YgU3ludGF4RXJyb3IpKSB7XG4gICAgICB0aHJvdyBlcnJvcjtcbiAgICB9XG4gICAgZGF0YSA9IHZvaWQgMDtcbiAgfVxuICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgdGhyb3cgY3JlYXRlRXJyb3JGcm9tUmVzcG9uc2UocmVzcG9uc2UsIGRhdGEpO1xuICB9XG4gIGlmICghZGF0YSB8fCB0eXBlb2YgZGF0YSAhPT0gXCJvYmplY3RcIikge1xuICAgIHRocm93IG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuVmVyY2VsQXBwVG9rZW5FcnJvcihcbiAgICAgIFwiRmFpbGVkIHRvIGdldCBhIFZlcmNlbCBBcHAgdG9rZW46IHJlc3BvbnNlIHdhcyBub3QgYSBKU09OIG9iamVjdFwiLFxuICAgICAgeyBzdGF0dXM6IHJlc3BvbnNlLnN0YXR1cyB9XG4gICAgKTtcbiAgfVxuICBjb25zdCBib2R5ID0gZGF0YTtcbiAgaWYgKHR5cGVvZiBib2R5LmFjY2Vzc190b2tlbiAhPT0gXCJzdHJpbmdcIiB8fCAhYm9keS5hY2Nlc3NfdG9rZW4pIHtcbiAgICB0aHJvdyBuZXcgaW1wb3J0X2F1dGhfZXJyb3JzLlZlcmNlbEFwcFRva2VuRXJyb3IoXG4gICAgICBcIkZhaWxlZCB0byBnZXQgYSBWZXJjZWwgQXBwIHRva2VuOiByZXNwb25zZSBkaWQgbm90IGNvbnRhaW4gYW4gYWNjZXNzIHRva2VuXCIsXG4gICAgICB7IHN0YXR1czogcmVzcG9uc2Uuc3RhdHVzIH1cbiAgICApO1xuICB9XG4gIGlmICh0eXBlb2YgYm9keS50b2tlbl90eXBlICE9PSBcInN0cmluZ1wiIHx8IGJvZHkudG9rZW5fdHlwZS50b0xvd2VyQ2FzZSgpICE9PSBcImJlYXJlclwiKSB7XG4gICAgdGhyb3cgbmV3IGltcG9ydF9hdXRoX2Vycm9ycy5WZXJjZWxBcHBUb2tlbkVycm9yKFxuICAgICAgXCJGYWlsZWQgdG8gZ2V0IGEgVmVyY2VsIEFwcCB0b2tlbjogcmVzcG9uc2UgZGlkIG5vdCBjb250YWluIGEgQmVhcmVyIHRva2VuXCIsXG4gICAgICB7IHN0YXR1czogcmVzcG9uc2Uuc3RhdHVzIH1cbiAgICApO1xuICB9XG4gIGNvbnN0IGV4cGlyZXNJbiA9IHR5cGVvZiBib2R5LmV4cGlyZXNfaW4gPT09IFwibnVtYmVyXCIgJiYgTnVtYmVyLmlzRmluaXRlKGJvZHkuZXhwaXJlc19pbikgJiYgYm9keS5leHBpcmVzX2luID4gMCA/IGJvZHkuZXhwaXJlc19pbiA6IDA7XG4gIHJldHVybiB7IGFjY2Vzc1Rva2VuOiBib2R5LmFjY2Vzc190b2tlbiwgZXhwaXJlc0luIH07XG59XG5mdW5jdGlvbiBjcmVhdGVFcnJvckZyb21SZXNwb25zZShyZXNwb25zZSwgZGF0YSkge1xuICBjb25zdCBib2R5ID0gYXNSZWNvcmQoZGF0YSk7XG4gIGNvbnN0IGFwaUVycm9yID0gYXNSZWNvcmQoYm9keT8uZXJyb3IpO1xuICBjb25zdCBjb2RlID0gYXNTdHJpbmcoYm9keT8uZXJyb3IpID8/IGFzU3RyaW5nKGFwaUVycm9yPy5jb2RlKTtcbiAgY29uc3QgZGVzY3JpcHRpb24gPSBhc1N0cmluZyhib2R5Py5lcnJvcl9kZXNjcmlwdGlvbikgPz8gYXNTdHJpbmcoYXBpRXJyb3I/Lm1lc3NhZ2UpO1xuICBjb25zdCByZWFzb24gPSBbY29kZSwgZGVzY3JpcHRpb25dLmZpbHRlcihCb29sZWFuKS5qb2luKFwiOiBcIikgfHwgcmVzcG9uc2Uuc3RhdHVzVGV4dCB8fCBcInVua25vd24gZXJyb3JcIjtcbiAgcmV0dXJuIG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuVmVyY2VsQXBwVG9rZW5FcnJvcihcbiAgICBgRmFpbGVkIHRvIGdldCBhIFZlcmNlbCBBcHAgdG9rZW4gKEhUVFAgJHtyZXNwb25zZS5zdGF0dXN9KTogJHtyZWFzb259YCxcbiAgICB7XG4gICAgICBjb2RlLFxuICAgICAgc3RhdHVzOiByZXNwb25zZS5zdGF0dXMsXG4gICAgICByZXRyeUFmdGVyTXM6IHBhcnNlUmV0cnlBZnRlck1zKHJlc3BvbnNlLmhlYWRlcnMuZ2V0KFwicmV0cnktYWZ0ZXJcIikpXG4gICAgfVxuICApO1xufVxuZnVuY3Rpb24gYXNSZWNvcmQodmFsdWUpIHtcbiAgcmV0dXJuIHZhbHVlICYmIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiA/IHZhbHVlIDogdm9pZCAwO1xufVxuZnVuY3Rpb24gYXNTdHJpbmcodmFsdWUpIHtcbiAgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIiA/IHZhbHVlIDogdm9pZCAwO1xufVxuLy8gQW5ub3RhdGUgdGhlIENvbW1vbkpTIGV4cG9ydCBuYW1lcyBmb3IgRVNNIGltcG9ydCBpbiBub2RlOlxuMCAmJiAobW9kdWxlLmV4cG9ydHMgPSB7XG4gIGNyZWF0ZVZlcmNlbEFwcEF1dGhIZWFkZXJzLFxuICBjcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2RlZlByb3AgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG52YXIgX19nZXRPd25Qcm9wRGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG52YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcztcbnZhciBfX2hhc093blByb3AgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIF9fZXhwb3J0ID0gKHRhcmdldCwgYWxsKSA9PiB7XG4gIGZvciAodmFyIG5hbWUgaW4gYWxsKVxuICAgIF9fZGVmUHJvcCh0YXJnZXQsIG5hbWUsIHsgZ2V0OiBhbGxbbmFtZV0sIGVudW1lcmFibGU6IHRydWUgfSk7XG59O1xudmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHtcbiAgaWYgKGZyb20gJiYgdHlwZW9mIGZyb20gPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGZyb20gPT09IFwiZnVuY3Rpb25cIikge1xuICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSlcbiAgICAgIGlmICghX19oYXNPd25Qcm9wLmNhbGwodG8sIGtleSkgJiYga2V5ICE9PSBleGNlcHQpXG4gICAgICAgIF9fZGVmUHJvcCh0bywga2V5LCB7IGdldDogKCkgPT4gZnJvbVtrZXldLCBlbnVtZXJhYmxlOiAhKGRlc2MgPSBfX2dldE93blByb3BEZXNjKGZyb20sIGtleSkpIHx8IGRlc2MuZW51bWVyYWJsZSB9KTtcbiAgfVxuICByZXR1cm4gdG87XG59O1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgb2lkY190b2tlbl9maWxlX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KG9pZGNfdG9rZW5fZmlsZV9leHBvcnRzLCB7XG4gIG9pZGNUb2tlbkZyb21GaWxlOiAoKSA9PiBvaWRjVG9rZW5Gcm9tRmlsZVxufSk7XG5tb2R1bGUuZXhwb3J0cyA9IF9fdG9Db21tb25KUyhvaWRjX3Rva2VuX2ZpbGVfZXhwb3J0cyk7XG52YXIgaW1wb3J0X3Byb21pc2VzID0gcmVxdWlyZShcIm5vZGU6ZnMvcHJvbWlzZXNcIik7XG52YXIgaW1wb3J0X2F1dGhfZXJyb3JzID0gcmVxdWlyZShcIi4vYXV0aC1lcnJvcnNcIik7XG5mdW5jdGlvbiBvaWRjVG9rZW5Gcm9tRmlsZShmaWxlUGF0aCkge1xuICBpZiAoIWZpbGVQYXRoKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcImBmaWxlUGF0aGAgaXMgcmVxdWlyZWQuXCIpO1xuICB9XG4gIGxldCBwZW5kaW5nUmVhZDtcbiAgcmV0dXJuICgpID0+IHtcbiAgICBwZW5kaW5nUmVhZCA/Pz0gcmVhZFRva2VuRmlsZShmaWxlUGF0aCkuZmluYWxseSgoKSA9PiB7XG4gICAgICBwZW5kaW5nUmVhZCA9IHZvaWQgMDtcbiAgICB9KTtcbiAgICByZXR1cm4gcGVuZGluZ1JlYWQ7XG4gIH07XG59XG5hc3luYyBmdW5jdGlvbiByZWFkVG9rZW5GaWxlKGZpbGVQYXRoKSB7XG4gIGNvbnN0IHRva2VuID0gKGF3YWl0ICgwLCBpbXBvcnRfcHJvbWlzZXMucmVhZEZpbGUpKGZpbGVQYXRoLCBcInV0ZjhcIikpLnRyaW0oKTtcbiAgaWYgKCF0b2tlbikge1xuICAgIHRocm93IG5ldyBpbXBvcnRfYXV0aF9lcnJvcnMuVmVyY2VsQXBwVG9rZW5FcnJvcihgVGhlIE9JREMgdG9rZW4gZmlsZSBpcyBlbXB0eTogJHtmaWxlUGF0aH1gKTtcbiAgfVxuICByZXR1cm4gdG9rZW47XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgb2lkY1Rva2VuRnJvbUZpbGVcbn0pO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbnZhciBfX2dldE93blByb3BEZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbnZhciBfX2dldE93blByb3BOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0NvbW1vbkpTID0gKG1vZCkgPT4gX19jb3B5UHJvcHMoX19kZWZQcm9wKHt9LCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KSwgbW9kKTtcbnZhciBzcmNfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQoc3JjX2V4cG9ydHMsIHtcbiAgQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3I6ICgpID0+IGltcG9ydF9hdXRoX2Vycm9ycy5BY2Nlc3NUb2tlbk1pc3NpbmdFcnJvcixcbiAgUmVmcmVzaEFjY2Vzc1Rva2VuRmFpbGVkRXJyb3I6ICgpID0+IGltcG9ydF9hdXRoX2Vycm9ycy5SZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvcixcbiAgVmVyY2VsQXBwVG9rZW5FcnJvcjogKCkgPT4gaW1wb3J0X2F1dGhfZXJyb3JzLlZlcmNlbEFwcFRva2VuRXJyb3IsXG4gIGNyZWF0ZVZlcmNlbEFwcEF1dGhIZWFkZXJzOiAoKSA9PiBpbXBvcnRfY3JlYXRlX3ZlcmNlbF9hcHBfdG9rZW5fcHJvdmlkZXIuY3JlYXRlVmVyY2VsQXBwQXV0aEhlYWRlcnMsXG4gIGNyZWF0ZVZlcmNlbEFwcFRva2VuUHJvdmlkZXI6ICgpID0+IGltcG9ydF9jcmVhdGVfdmVyY2VsX2FwcF90b2tlbl9wcm92aWRlci5jcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyLFxuICBleGNoYW5nZVZlcmNlbE9pZGNUb2tlbjogKCkgPT4gaW1wb3J0X2V4Y2hhbmdlX3ZlcmNlbF9vaWRjX3Rva2VuLmV4Y2hhbmdlVmVyY2VsT2lkY1Rva2VuLFxuICBnZXRDb250ZXh0OiAoKSA9PiBpbXBvcnRfZ2V0X2NvbnRleHQuZ2V0Q29udGV4dCxcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuOiAoKSA9PiBpbXBvcnRfZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3dpdGhfcmVmcmVzaC5nZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlblN5bmM6ICgpID0+IGltcG9ydF9nZXRfdmVyY2VsX29pZGNfdG9rZW5fc3luYy5nZXRWZXJjZWxPaWRjVG9rZW5TeW5jLFxuICBnZXRWZXJjZWxUb2tlbjogKCkgPT4gaW1wb3J0X3Rva2VuX3V0aWwuZ2V0VmVyY2VsVG9rZW4sXG4gIG9pZGNUb2tlbkZyb21GaWxlOiAoKSA9PiBpbXBvcnRfb2lkY190b2tlbl9maWxlLm9pZGNUb2tlbkZyb21GaWxlXG59KTtcbm1vZHVsZS5leHBvcnRzID0gX190b0NvbW1vbkpTKHNyY19leHBvcnRzKTtcbnZhciBpbXBvcnRfZ2V0X3ZlcmNlbF9vaWRjX3Rva2VuX3dpdGhfcmVmcmVzaCA9IHJlcXVpcmUoXCIuL2dldC12ZXJjZWwtb2lkYy10b2tlbi13aXRoLXJlZnJlc2hcIik7XG52YXIgaW1wb3J0X2dldF92ZXJjZWxfb2lkY190b2tlbl9zeW5jID0gcmVxdWlyZShcIi4vZ2V0LXZlcmNlbC1vaWRjLXRva2VuLXN5bmNcIik7XG52YXIgaW1wb3J0X2dldF9jb250ZXh0ID0gcmVxdWlyZShcIi4vZ2V0LWNvbnRleHRcIik7XG52YXIgaW1wb3J0X2F1dGhfZXJyb3JzID0gcmVxdWlyZShcIi4vYXV0aC1lcnJvcnNcIik7XG52YXIgaW1wb3J0X2V4Y2hhbmdlX3ZlcmNlbF9vaWRjX3Rva2VuID0gcmVxdWlyZShcIi4vZXhjaGFuZ2UtdmVyY2VsLW9pZGMtdG9rZW5cIik7XG52YXIgaW1wb3J0X3Rva2VuX3V0aWwgPSByZXF1aXJlKFwiLi90b2tlbi11dGlsXCIpO1xudmFyIGltcG9ydF9jcmVhdGVfdmVyY2VsX2FwcF90b2tlbl9wcm92aWRlciA9IHJlcXVpcmUoXCIuL2NyZWF0ZS12ZXJjZWwtYXBwLXRva2VuLXByb3ZpZGVyXCIpO1xudmFyIGltcG9ydF9vaWRjX3Rva2VuX2ZpbGUgPSByZXF1aXJlKFwiLi9vaWRjLXRva2VuLWZpbGVcIik7XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgQWNjZXNzVG9rZW5NaXNzaW5nRXJyb3IsXG4gIFJlZnJlc2hBY2Nlc3NUb2tlbkZhaWxlZEVycm9yLFxuICBWZXJjZWxBcHBUb2tlbkVycm9yLFxuICBjcmVhdGVWZXJjZWxBcHBBdXRoSGVhZGVycyxcbiAgY3JlYXRlVmVyY2VsQXBwVG9rZW5Qcm92aWRlcixcbiAgZXhjaGFuZ2VWZXJjZWxPaWRjVG9rZW4sXG4gIGdldENvbnRleHQsXG4gIGdldFZlcmNlbE9pZGNUb2tlbixcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuU3luYyxcbiAgZ2V0VmVyY2VsVG9rZW4sXG4gIG9pZGNUb2tlbkZyb21GaWxlXG59KTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2NyZWF0ZSA9IE9iamVjdC5jcmVhdGU7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19nZXRQcm90b09mID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xudmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgX19leHBvcnQgPSAodGFyZ2V0LCBhbGwpID0+IHtcbiAgZm9yICh2YXIgbmFtZSBpbiBhbGwpXG4gICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTtcbn07XG52YXIgX19jb3B5UHJvcHMgPSAodG8sIGZyb20sIGV4Y2VwdCwgZGVzYykgPT4ge1xuICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZnJvbSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgZm9yIChsZXQga2V5IG9mIF9fZ2V0T3duUHJvcE5hbWVzKGZyb20pKVxuICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdClcbiAgICAgICAgX19kZWZQcm9wKHRvLCBrZXksIHsgZ2V0OiAoKSA9PiBmcm9tW2tleV0sIGVudW1lcmFibGU6ICEoZGVzYyA9IF9fZ2V0T3duUHJvcERlc2MoZnJvbSwga2V5KSkgfHwgZGVzYy5lbnVtZXJhYmxlIH0pO1xuICB9XG4gIHJldHVybiB0bztcbn07XG52YXIgX190b0VTTSA9IChtb2QsIGlzTm9kZU1vZGUsIHRhcmdldCkgPT4gKHRhcmdldCA9IG1vZCAhPSBudWxsID8gX19jcmVhdGUoX19nZXRQcm90b09mKG1vZCkpIDoge30sIF9fY29weVByb3BzKFxuICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNXG4gIC8vIGZpbGUgdGhhdCBoYXMgYmVlbiBjb252ZXJ0ZWQgdG8gYSBDb21tb25KUyBmaWxlIHVzaW5nIGEgQmFiZWwtXG4gIC8vIGNvbXBhdGlibGUgdHJhbnNmb3JtIChpLmUuIFwiX19lc01vZHVsZVwiIGhhcyBub3QgYmVlbiBzZXQpLCB0aGVuIHNldFxuICAvLyBcImRlZmF1bHRcIiB0byB0aGUgQ29tbW9uSlMgXCJtb2R1bGUuZXhwb3J0c1wiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuXG4gIGlzTm9kZU1vZGUgfHwgIW1vZCB8fCAhbW9kLl9fZXNNb2R1bGUgPyBfX2RlZlByb3AodGFyZ2V0LCBcImRlZmF1bHRcIiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LFxuICBtb2RcbikpO1xudmFyIF9fdG9Db21tb25KUyA9IChtb2QpID0+IF9fY29weVByb3BzKF9fZGVmUHJvcCh7fSwgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSksIG1vZCk7XG52YXIgYXdzX2NyZWRlbnRpYWxzX3Byb3ZpZGVyX2V4cG9ydHMgPSB7fTtcbl9fZXhwb3J0KGF3c19jcmVkZW50aWFsc19wcm92aWRlcl9leHBvcnRzLCB7XG4gIGF3c0NyZWRlbnRpYWxzUHJvdmlkZXI6ICgpID0+IGF3c0NyZWRlbnRpYWxzUHJvdmlkZXJcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMoYXdzX2NyZWRlbnRpYWxzX3Byb3ZpZGVyX2V4cG9ydHMpO1xudmFyIGltcG9ydF9vaWRjID0gcmVxdWlyZShcIkB2ZXJjZWwvb2lkY1wiKTtcbmFzeW5jIGZ1bmN0aW9uIGxvYWRBd3NDcmVkZW50aWFsUHJvdmlkZXJXZWJJZGVudGl0eSgpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gYXdhaXQgaW1wb3J0KFwiQGF3cy1zZGsvY3JlZGVudGlhbC1wcm92aWRlci13ZWItaWRlbnRpdHlcIik7XG4gIH0gY2F0Y2ggKF9lcnIpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBcInBhY2thZ2UgJ0Bhd3Mtc2RrL2NyZWRlbnRpYWwtcHJvdmlkZXItd2ViLWlkZW50aXR5JyBub3QgZm91bmRcIlxuICAgICk7XG4gIH1cbn1cbmZ1bmN0aW9uIGF3c0NyZWRlbnRpYWxzUHJvdmlkZXIoaW5pdCkge1xuICByZXR1cm4gYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IHsgZnJvbVdlYlRva2VuIH0gPSBhd2FpdCBsb2FkQXdzQ3JlZGVudGlhbFByb3ZpZGVyV2ViSWRlbnRpdHkoKTtcbiAgICByZXR1cm4gZnJvbVdlYlRva2VuKHtcbiAgICAgIC4uLmluaXQsXG4gICAgICB3ZWJJZGVudGl0eVRva2VuOiAoMCwgaW1wb3J0X29pZGMuZ2V0VmVyY2VsT2lkY1Rva2VuU3luYykoKVxuICAgIH0pKCk7XG4gIH07XG59XG4vLyBBbm5vdGF0ZSB0aGUgQ29tbW9uSlMgZXhwb3J0IG5hbWVzIGZvciBFU00gaW1wb3J0IGluIG5vZGU6XG4wICYmIChtb2R1bGUuZXhwb3J0cyA9IHtcbiAgYXdzQ3JlZGVudGlhbHNQcm92aWRlclxufSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xudmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xudmFyIF9fZ2V0T3duUHJvcE5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXM7XG52YXIgX19oYXNPd25Qcm9wID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4ge1xuICBmb3IgKHZhciBuYW1lIGluIGFsbClcbiAgICBfX2RlZlByb3AodGFyZ2V0LCBuYW1lLCB7IGdldDogYWxsW25hbWVdLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xufTtcbnZhciBfX2NvcHlQcm9wcyA9ICh0bywgZnJvbSwgZXhjZXB0LCBkZXNjKSA9PiB7XG4gIGlmIChmcm9tICYmIHR5cGVvZiBmcm9tID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBmcm9tID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICBmb3IgKGxldCBrZXkgb2YgX19nZXRPd25Qcm9wTmFtZXMoZnJvbSkpXG4gICAgICBpZiAoIV9faGFzT3duUHJvcC5jYWxsKHRvLCBrZXkpICYmIGtleSAhPT0gZXhjZXB0KVxuICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7XG4gIH1cbiAgcmV0dXJuIHRvO1xufTtcbnZhciBfX3RvQ29tbW9uSlMgPSAobW9kKSA9PiBfX2NvcHlQcm9wcyhfX2RlZlByb3Aoe30sIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pLCBtb2QpO1xudmFyIG9pZGNfZXhwb3J0cyA9IHt9O1xuX19leHBvcnQob2lkY19leHBvcnRzLCB7XG4gIGF3c0NyZWRlbnRpYWxzUHJvdmlkZXI6ICgpID0+IGltcG9ydF9hd3NfY3JlZGVudGlhbHNfcHJvdmlkZXIuYXdzQ3JlZGVudGlhbHNQcm92aWRlcixcbiAgZ2V0VmVyY2VsT2lkY1Rva2VuOiAoKSA9PiBpbXBvcnRfb2lkYy5nZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlblN5bmM6ICgpID0+IGltcG9ydF9vaWRjLmdldFZlcmNlbE9pZGNUb2tlblN5bmNcbn0pO1xubW9kdWxlLmV4cG9ydHMgPSBfX3RvQ29tbW9uSlMob2lkY19leHBvcnRzKTtcbnZhciBpbXBvcnRfYXdzX2NyZWRlbnRpYWxzX3Byb3ZpZGVyID0gcmVxdWlyZShcIi4vYXdzLWNyZWRlbnRpYWxzLXByb3ZpZGVyXCIpO1xudmFyIGltcG9ydF9vaWRjID0gcmVxdWlyZShcIkB2ZXJjZWwvb2lkY1wiKTtcbi8vIEFubm90YXRlIHRoZSBDb21tb25KUyBleHBvcnQgbmFtZXMgZm9yIEVTTSBpbXBvcnQgaW4gbm9kZTpcbjAgJiYgKG1vZHVsZS5leHBvcnRzID0ge1xuICBhd3NDcmVkZW50aWFsc1Byb3ZpZGVyLFxuICBnZXRWZXJjZWxPaWRjVG9rZW4sXG4gIGdldFZlcmNlbE9pZGNUb2tlblN5bmNcbn0pO1xuIiwgImltcG9ydCB7IGdldFZlcmNlbE9pZGNUb2tlbiB9IGZyb20gJ0B2ZXJjZWwvZnVuY3Rpb25zL29pZGMnXG5cbi8vIEhhbmRsZSBwcm94eSBmb3IgUGxhdXNpYmxlIGlmIGVuYWJsZWQgKGlmIHRoZSBQTEFVU0lCTEVfQVBJX0VWRU5UIGVudiB2YXIgY29udGFpbnMgdGhlIFVSTCBvZiB0aGUgUGxhdXNpYmxlIHNlcnZlciwgd2l0aCBodHRwcyBwcmVmaXgpXG4vLyBQcm94eSAobm8gY2FjaGUpIHRoZSBtZXNzYWdlIHNlbmRpbmcgdGhlIHJlcXVlc3QgKGZyb20gL3Bscy9hcGkvZXZlbnQgdG8gJHtQTEFVU0lCTEVfQVBJX0VWRU5UfSwgd2hpY2ggc2hvdWxkIGVuZCB3aXRoIC9hcGkvZXZlbnQpXG5leHBvcnQgZGVmYXVsdCB7XG4gIGFzeW5jIGZldGNoKHJlcXVlc3Q6IFJlcXVlc3QpIHtcbiAgICBpZiAoIXByb2Nlc3MuZW52LlBMQVVTSUJMRV9BUElfRVZFTlQpIHtcbiAgICAgIHJldHVybiBSZXNwb25zZS5qc29uKHsgZXJyb3I6ICdQTEFVU0lCTEVfQVBJX0VWRU5UIGFuYWx5dGljcyBub3QgY29uZmlndXJlZCcgfSwgeyBzdGF0dXM6IDUwMCB9KVxuICAgIH1cblxuICAgIGNvbnN0IG5ld1JlcSA9IG5ldyBSZXF1ZXN0KHByb2Nlc3MuZW52LlBMQVVTSUJMRV9BUElfRVZFTlQsIG5ldyBSZXF1ZXN0KHJlcXVlc3QsIHt9KSlcblxuICAgIC8vIFNldCB0aGUgWC1Gb3J3YXJkZWQtRm9yIGhlYWRlclxuICAgIC8vIEZpcnN0LCBjaGVjayBpZiB0aGUgcmVxdWVzdCBoYWQgYW4gWC1Gb3J3YXJkZWQtRm9yIGFscmVhZHlcbiAgICBpZiAoIW5ld1JlcS5oZWFkZXJzLmdldCgneC1mb3J3YXJkZWQtZm9yJykpIHtcbiAgICAgIC8vIEZhbGxiYWNrIHRvIFgtUmVhbC1JUFxuICAgICAgY29uc3QgdmFsID0gbmV3UmVxLmhlYWRlcnMuZ2V0KCd4LXJlYWwtaXAnKVxuICAgICAgaWYgKHZhbCkge1xuICAgICAgICBuZXdSZXEuaGVhZGVycy5zZXQoJ3gtZm9yd2FyZGVkLWZvcicsIHZhbClcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTZXQgdGhlIEF1dGhvcml6YXRpb24gaGVhZGVyIHdpdGggdGhlIFZlcmNlbCBPSURDIHRva2VuXG4gICAgY29uc3QgdG9rZW4gPSBhd2FpdCBnZXRWZXJjZWxPaWRjVG9rZW4oe1xuICAgICAgYXVkaWVuY2U6IHByb2Nlc3MuZW52LlBMQVVTSUJMRV9PSURDX1RPS0VOX0FVRElFTkNFID8/IHVuZGVmaW5lZCxcbiAgICB9KVxuICAgIGlmICh0b2tlbikge1xuICAgICAgLy8gQWRkIHRoZSBWZXJjZWwgT0lEQyB0b2tlbiB0byB0aGUgcmVxdWVzdFxuICAgICAgbmV3UmVxLmhlYWRlcnMuc2V0KCdhdXRob3JpemF0aW9uJywgJ0JlYXJlciAnICsgdG9rZW4pXG4gICAgfVxuXG4gICAgLy8gTmVlZCB0byByZW1vdmUgdGhlIEhvc3QgYW5kIENvb2tpZSBoZWFkZXJzLCBvciB0aGUgcmVxdWVzdCB3aWxsIGZhaWxcbiAgICAvLyBTaG91bGQgYWxzbyByZW1vdmUgYWxsIFZlcmNlbCBoZWFkZXJzXG4gICAgbmV3UmVxLmhlYWRlcnMuZGVsZXRlKCdIb3N0JylcbiAgICBuZXdSZXEuaGVhZGVycy5kZWxldGUoJ0Nvb2tpZScpXG4gICAgLy8gSXRlcmF0ZSBvdmVyIGEgY29weSBvZiB0aGUga2V5cywgYmVjYXVzZSBkZWxldGluZyBmcm9tIGEgbGl2ZSBpdGVyYXRvciBza2lwcyBlbnRyaWVzXG4gICAgZm9yIChjb25zdCBrZXkgb2YgWy4uLm5ld1JlcS5oZWFkZXJzLmtleXMoKV0pIHtcbiAgICAgIGlmIChrZXkuc3RhcnRzV2l0aCgneC12ZXJjZWwtJykpIHtcbiAgICAgICAgbmV3UmVxLmhlYWRlcnMuZGVsZXRlKGtleSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNYWtlIHRoZSByZXF1ZXN0XG4gICAgY29uc3QgdXBzdHJlYW1SZXNwb25zZSA9IGF3YWl0IGZldGNoKG5ld1JlcSlcblxuICAgIC8vIFN0cmlwIENsb3VkZmxhcmUtc3BlY2lmaWMgcmVzcG9uc2UgaGVhZGVyc1xuICAgIGNvbnN0IHJlc3BvbnNlSGVhZGVycyA9IG5ldyBIZWFkZXJzKHVwc3RyZWFtUmVzcG9uc2UuaGVhZGVycylcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBbLi4ucmVzcG9uc2VIZWFkZXJzLmtleXMoKV0pIHtcbiAgICAgIGlmIChrZXkudG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKCdjZi0nKSkge1xuICAgICAgICByZXNwb25zZUhlYWRlcnMuZGVsZXRlKGtleSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUaGUgYm9keSB3YXMgYWxyZWFkeSBkZWNvbXByZXNzZWQgYnkgZmV0Y2gsIHNvIHRoZXNlIGhlYWRlcnMgZG8gbm90IGRlc2NyaWJlIGl0IGFueW1vcmVcbiAgICByZXNwb25zZUhlYWRlcnMuZGVsZXRlKCdjb250ZW50LWVuY29kaW5nJylcbiAgICByZXNwb25zZUhlYWRlcnMuZGVsZXRlKCdjb250ZW50LWxlbmd0aCcpXG5cbiAgICAvLyBTZW5kIHRoZSByZXNwb25zZVxuICAgIHJldHVybiBuZXcgUmVzcG9uc2UodXBzdHJlYW1SZXNwb25zZS5ib2R5LCB7XG4gICAgICBzdGF0dXM6IHVwc3RyZWFtUmVzcG9uc2Uuc3RhdHVzLFxuICAgICAgc3RhdHVzVGV4dDogdXBzdHJlYW1SZXNwb25zZS5zdGF0dXNUZXh0LFxuICAgICAgaGVhZGVyczogcmVzcG9uc2VIZWFkZXJzLFxuICAgIH0pXG4gIH0sXG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBLDhEQUFBQSxVQUFBQyxTQUFBO0FBQUE7QUFDQSxRQUFJQyxhQUFZLE9BQU87QUFDdkIsUUFBSUMsb0JBQW1CLE9BQU87QUFDOUIsUUFBSUMscUJBQW9CLE9BQU87QUFDL0IsUUFBSUMsZ0JBQWUsT0FBTyxVQUFVO0FBQ3BDLFFBQUlDLFlBQVcsQ0FBQyxRQUFRLFFBQVE7QUFDOUIsZUFBUyxRQUFRO0FBQ2YsUUFBQUosV0FBVSxRQUFRLE1BQU0sRUFBRSxLQUFLLElBQUksSUFBSSxHQUFHLFlBQVksS0FBSyxDQUFDO0FBQUEsSUFDaEU7QUFDQSxRQUFJSyxlQUFjLENBQUMsSUFBSSxNQUFNLFFBQVEsU0FBUztBQUM1QyxVQUFJLFFBQVEsT0FBTyxTQUFTLFlBQVksT0FBTyxTQUFTLFlBQVk7QUFDbEUsaUJBQVMsT0FBT0gsbUJBQWtCLElBQUk7QUFDcEMsY0FBSSxDQUFDQyxjQUFhLEtBQUssSUFBSSxHQUFHLEtBQUssUUFBUTtBQUN6QyxZQUFBSCxXQUFVLElBQUksS0FBSyxFQUFFLEtBQUssTUFBTSxLQUFLLEdBQUcsR0FBRyxZQUFZLEVBQUUsT0FBT0Msa0JBQWlCLE1BQU0sR0FBRyxNQUFNLEtBQUssV0FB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QUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFDRTtRQUNGQyxVQUFVO01BTlo7TUFRQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO1FBQ1ZDLFFBQVE7TUFOVjtNQVFBO1FBQ0VMLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtRQUNWQyxRQUFRO01BTlY7TUFRQTtRQUNFTCxNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7UUFDVkMsUUFBUTtNQU5WO01BUUE7UUFDRUwsTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFDRUosTUFBTTtRQUNOQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsYUFBYTtRQUNiQyxVQUFVO01BTFo7TUFPQTtRQUNFSixNQUFNO1FBQ05DLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxhQUFhO1FBQ2JDLFVBQVU7TUFMWjtNQU9BO1FBQ0VKLE1BQU07UUFDTkMsUUFBUTtRQUNSQyxRQUFRO1FBQ1JDLGFBQWE7UUFDYkMsVUFBVTtNQUxaO01BT0E7UUFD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UUFBUSxpQkFBaUIsT0FBTztBQUM1RCxlQUFXLE9BQU8sQ0FBQyxHQUFHLGdCQUFnQixLQUFLLENBQUMsR0FBRztBQUM3QyxVQUFJLElBQUksWUFBWSxFQUFFLFdBQVcsS0FBSyxHQUFHO0FBQ3ZDLHdCQUFnQixPQUFPLEdBQUc7QUFBQSxNQUM1QjtBQUFBLElBQ0Y7QUFHQSxvQkFBZ0IsT0FBTyxrQkFBa0I7QUFDekMsb0JBQWdCLE9BQU8sZ0JBQWdCO0FBR3ZDLFdBQU8sSUFBSSxTQUFTLGlCQUFpQixNQUFNO0FBQUEsTUFDekMsUUFBUSxpQkFBaUI7QUFBQSxNQUN6QixZQUFZLGlCQUFpQjtBQUFBLE1BQzdCLFNBQVM7QUFBQSxJQUNYLENBQUM7QUFBQSxFQUNIO0FBQ0Y7IiwKICAibmFtZXMiOiBbImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImV4Y2hhbmdlVmVyY2VsT2lkY1Rva2VuIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZ2V0Q29udGV4dCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0NvbW1vbkpTIiwgImdldFZlcmNlbE9pZGNUb2tlblN5bmMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJfX2V4cG9ydCIsICJWZXJjZWxDbGlFcnJvciIsICJtb2R1bGUiLCAiX190b0NvbW1vbkpTIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgInBhdGgiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAib25ldGltZSIsICJTSUdOQUxTIiwgIm5hbWUiLCAibnVtYmVyIiwgImFjdGlvbiIsICJkZXNjcmlwdGlvbiIsICJzdGFuZGFyZCIsICJmb3JjZWQiLCAiZXhwb3J0cyIsICJnZXRSZWFsdGltZVNpZ25hbHMiLCAibGVuZ3RoIiwgIlNJR1JUTUFYIiwgIlNJR1JUTUlOIiwgIkFycmF5IiwgImZyb20iLCAiZ2V0UmVhbHRpbWVTaWduYWwiLCAiZXhwb3J0cyIsICJ2YWx1ZSIsICJpbmRleCIsICJuYW1lIiwgIm51bWJlciIsICJhY3Rpb24iLCAiZGVzY3JpcHRpb24iLCAic3RhbmRhcmQiLCAiZ2V0U2lnbmFscyIsICJyZWFsdGltZVNpZ25hbHMiLCAic2lnbmFscyIsICJTSUdOQUxTIiwgIm1hcCIsICJub3JtYWxpemVTaWduYWwiLCAiZXhwb3J0cyIsICJuYW1lIiwgIm51bWJlciIsICJkZWZhdWx0TnVtYmVyIiwgImRlc2NyaXB0aW9uIiwgImFjdGlvbiIsICJmb3JjZWQiLCAic3RhbmRhcmQiLCAiY29uc3RhbnRTaWduYWwiLCAiY29uc3RhbnRzIiwgInN1cHBvcnRlZCIsICJ1bmRlZmluZWQiLCAiZ2V0U2lnbmFsc0J5TmFtZSIsICJzaWduYWxzIiwgInJlZHVjZSIsICJnZXRTaWduYWxCeU5hbWUiLCAic2lnbmFsQnlOYW1lTWVtbyIsICJuYW1lIiwgIm51bWJlciIsICJkZXNjcmlwdGlvbiIsICJzdXBwb3J0ZWQiLCAiYWN0aW9uIiwgImZvcmNlZCIsICJzdGFuZGFyZCIsICJzaWduYWxzQnlOYW1lIiwgImV4cG9ydHMiLCAiZ2V0U2lnbmFsc0J5TnVtYmVyIiwgImxlbmd0aCIsICJTSUdSVE1BWCIsICJzaWduYWxzQSIsICJBcnJheSIsICJmcm9tIiwgInZhbHVlIiwgImdldFNpZ25hbEJ5TnVtYmVyIiwgIk9iamVjdCIsICJhc3NpZ24iLCAic2lnbmFsIiwgImZpbmRTaWduYWxCeU51bWJlciIsICJ1bmRlZmluZWQiLCAiZmluZCIsICJjb25zdGFudHMiLCAic2lnbmFsQSIsICJzaWduYWxzQnlOdW1iZXIiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAicmVxdWlyZV9zaWduYWxzIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgInByb2Nlc3MiLCAidW5sb2FkIiwgImVtaXQiLCAibG9hZCIsICJwcm9jZXNzUmVhbGx5RXhpdCIsICJwcm9jZXNzRW1pdCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJzdHJlYW0iLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19leHBvcnQiLCAibW9kdWxlIiwgIl9fdG9Db21tb25KUyIsICJfX3RvRVNNIiwgInBhdGgiLCAiX19leHBvcnQiLCAibW9kdWxlIiwgIl9fdG9Db21tb25KUyIsICJfX2V4cG9ydCIsICJtb2R1bGUiLCAiX190b0NvbW1vbkpTIiwgIl9fdG9FU00iLCAicGF0aCIsICJfX2V4cG9ydCIsICJtb2R1bGUiLCAiX190b0NvbW1vbkpTIiwgIl9fdG9FU00iLCAicGF0aCIsICJyZWFzb24iLCAiX19leHBvcnQiLCAiY2xlYXJWZXJjZWxDbGlMb29rdXBDYWNoZSIsICJmaW5kVmVyY2VsQ2xpIiwgIm1vZHVsZSIsICJfX3RvQ29tbW9uSlMiLCAiX190b0VTTSIsICJwYXRoIiwgIl9fZXhwb3J0IiwgImV4ZWNWZXJjZWxDbGkiLCAibW9kdWxlIiwgIl9fdG9Db21tb25KUyIsICJfX3RvRVNNIiwgInBhdGgiLCAiZXhlY2EiLCAiX19leHBvcnQiLCAibW9kdWxlIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJyZXF1aXJlX2xpYiIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJvcHRpb25zIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19jcmVhdGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19nZXRQcm90b09mIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvRVNNIiwgIl9fdG9Db21tb25KUyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJfX2NyZWF0ZSIsICJfX2RlZlByb3AiLCAiX19nZXRPd25Qcm9wRGVzYyIsICJfX2dldE93blByb3BOYW1lcyIsICJfX2dldFByb3RvT2YiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9FU00iLCAiX190b0NvbW1vbkpTIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJBY2Nlc3NUb2tlbk1pc3NpbmdFcnJvciIsICJSZWZyZXNoQWNjZXNzVG9rZW5GYWlsZWRFcnJvciIsICJWZXJjZWxBcHBUb2tlbkVycm9yIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fY3JlYXRlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9fZ2V0UHJvdG9PZiIsICJfX2hhc093blByb3AiLCAiX19leHBvcnQiLCAiX19jb3B5UHJvcHMiLCAiX190b0VTTSIsICJfX3RvQ29tbW9uSlMiLCAiZ2V0VmVyY2VsT2lkY1Rva2VuIiwgImdldFZlcmNlbFRva2VuIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJnZXRWZXJjZWxPaWRjVG9rZW4iLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJjcmVhdGVWZXJjZWxBcHBBdXRoSGVhZGVycyIsICJjcmVhdGVWZXJjZWxBcHBUb2tlblByb3ZpZGVyIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAib2lkY1Rva2VuRnJvbUZpbGUiLCAicmVxdWlyZV9kaXN0IiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiX19kZWZQcm9wIiwgIl9fZ2V0T3duUHJvcERlc2MiLCAiX19nZXRPd25Qcm9wTmFtZXMiLCAiX19oYXNPd25Qcm9wIiwgIl9fZXhwb3J0IiwgIl9fY29weVByb3BzIiwgIl9fdG9Db21tb25KUyIsICJhd3NDcmVkZW50aWFsc1Byb3ZpZGVyIiwgImltcG9ydF9vaWRjIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIl9fZGVmUHJvcCIsICJfX2dldE93blByb3BEZXNjIiwgIl9fZ2V0T3duUHJvcE5hbWVzIiwgIl9faGFzT3duUHJvcCIsICJfX2V4cG9ydCIsICJfX2NvcHlQcm9wcyIsICJfX3RvQ29tbW9uSlMiLCAiaW1wb3J0X29pZGMiXQp9Cg==
