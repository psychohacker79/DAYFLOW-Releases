const BUILD_ID = "2.0.0-72d5683a2236";
const PRECACHE_PATHS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/AccountLinkingModal-3yLNzYk5.js",
  "./assets/CalendarView--vGtY1-A.js",
  "./assets/DailyPlanner-B5sOK3a9.js",
  "./assets/HabitsView-DRy7O-tf.js",
  "./assets/ProgressView-CcKqCfUN.js",
  "./assets/SettingsView-Ci3N9M9T.js",
  "./assets/TaskModal-CiJP7OUG.js",
  "./assets/calendar-BlET-jVX.js",
  "./assets/index-BY9_YHZ6.css",
  "./assets/index-D7LGeLt3.js",
  "./assets/pencil-lONMm37V.js",
  "./assets/shield-check-D97VacSM.js",
  "./boot-init.js",
  "./icon-192x192.png",
  "./icon-512x512.png",
  "./icon-maskable-512x512.png",
  "./icon.svg",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_PREFIX = "dayflow-web-v1-";
const ACTIVE_CACHE = CACHE_PREFIX + BUILD_ID;
const MAX_RETAINED_FALLBACK_CACHES = 2;

function getScopeUrl() {
  return new URL("./", self.registration.scope);
}

function isForbiddenPath(pathname, scopePath) {
  const normalizedScope = scopePath.endsWith("/") ? scopePath : `${scopePath}/`;
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith(`${normalizedScope}api/`) ||
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname === `${normalizedScope}login` ||
    pathname.startsWith(`${normalizedScope}login/`) ||
    pathname === "/register" ||
    pathname.startsWith("/register/") ||
    pathname === `${normalizedScope}register` ||
    pathname.startsWith(`${normalizedScope}register/`) ||
    pathname.endsWith(".map")
  ) {
    return true;
  }
  return false;
}

async function queryClientBuildId(client, timeoutMs = 450) {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      resolve({ responded: false, buildId: null });
    }, timeoutMs);

    channel.port1.onmessage = (event) => {
      clearTimeout(timer);
      const buildId =
        event.data && typeof event.data.buildId === "string"
          ? event.data.buildId
          : null;
      resolve({ responded: true, buildId });
    };

    try {
      client.postMessage({ type: "QUERY_BUILD_ID" }, [channel.port2]);
    } catch {
      clearTimeout(timer);
      resolve({ responded: false, buildId: null });
    }
  });
}

/**
 * Retains the active cache plus any older cache still needed by open clients.
 * If any open window fails to reply, keeps recent caches intact so older tabs
 * never lose access to lazy-loaded chunks mid-session.
 */
async function cleanupObsoleteCachesSafe() {
  const allKeys = (await caches.keys()).filter((k) => k.startsWith(CACHE_PREFIX));
  const oldKeys = allKeys.filter((k) => k !== ACTIVE_CACHE);
  if (oldKeys.length === 0) {
    return;
  }

  const windowClients = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });

  if (windowClients.length === 0) {
    // Preserve at most MAX_RETAINED_FALLBACK_CACHES recent versions; trim oldest excess
    const toDelete = oldKeys.slice(0, Math.max(0, oldKeys.length - MAX_RETAINED_FALLBACK_CACHES));
    await Promise.all(toDelete.map((key) => caches.delete(key)));
    return;
  }

  const results = await Promise.all(
    windowClients.map((client) => queryClientBuildId(client))
  );

  const anyUnresponsive = results.some((r) => !r.responded);
  if (anyUnresponsive) {
    // At least one tab may still run an older bundle and did not answer in time
    return;
  }

  const activeBuildIds = new Set(
    results.map((r) => r.buildId).filter((id) => typeof id === "string" && id.length > 0)
  );

  await Promise.all(
    oldKeys.map((key) => {
      const cacheBuildId = key.slice(CACHE_PREFIX.length);
      if (activeBuildIds.has(cacheBuildId)) {
        return Promise.resolve(false);
      }
      return caches.delete(key);
    })
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const scopeUrl = getScopeUrl();
      const urlsToCache = Array.from(
        new Set(PRECACHE_PATHS.map((rel) => new URL(rel, scopeUrl).href))
      );

      const cache = await caches.open(ACTIVE_CACHE);
      try {
        for (const targetUrl of urlsToCache) {
          const response = await fetch(targetUrl, {
            cache: "reload",
            credentials: "same-origin",
          });
          if (
            !response.ok ||
            response.redirected ||
            response.type !== "basic"
          ) {
            throw new Error(`Failed to precache asset cleanly: ${targetUrl} (${response.status})`);
          }
          await cache.put(targetUrl, response);
        }
      } catch (err) {
        // Atomic rollback: never retain a half-installed cache
        await caches.delete(ACTIVE_CACHE);
        throw err;
      }
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(cleanupObsoleteCachesSafe());
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data.type !== "string") return;

  if (data.type === "GET_SW_VERSION_INFO" && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ buildId: BUILD_ID });
    return;
  }

  if (data.type === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
    return;
  }

  if (data.type === "CLIENT_READY") {
    event.waitUntil(cleanupObsoleteCachesSafe());
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const action = event.action || "open";

  event.waitUntil(
    (async () => {
      const windowClients = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });

      if (action === "pause") {
        for (const client of windowClients) {
          client.postMessage({ type: "TASK_TIMER_PAUSE" });
        }
        return;
      }

      if (windowClients.length > 0) {
        const client = windowClients[0];
        if ("focus" in client) {
          await client.focus();
          return;
        }
      }

      if (self.clients.openWindow) {
        await self.clients.openWindow(getScopeUrl().href);
      }
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  const scopeUrl = getScopeUrl();
  const scopePath = scopeUrl.pathname.endsWith("/")
    ? scopeUrl.pathname
    : `${scopeUrl.pathname}/`;
  const swUrl = new URL("sw.js", scopeUrl).href;

  if (url.href === swUrl) {
    return;
  }

  if (isForbiddenPath(url.pathname, scopePath)) {
    return;
  }

  if (!url.pathname.startsWith(scopePath)) {
    return;
  }

  const indexUrl = new URL("index.html", scopeUrl).href;

  // Navigation requests: try network first for latest shell, fallback to active precached app shell offline
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const networkResponse = await fetch(request);
          if (networkResponse.ok && !networkResponse.redirected && networkResponse.type === "basic") {
            return networkResponse;
          }
        } catch {
          // Offline or unreachable -> serve cached app shell
        }
        const activeCache = await caches.open(ACTIVE_CACHE);
        const cachedIndex = await activeCache.match(indexUrl);
        if (cachedIndex) {
          return cachedIndex;
        }
        const anyCachedIndex = await caches.match(indexUrl);
        return (
          anyCachedIndex ||
          new Response("DAYFLOW offline shell not yet cached. Connect once to load.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          })
        );
      })()
    );
    return;
  }

  // Static app assets: check active version cache first, then retained previous caches for older open tabs
  event.respondWith(
    (async () => {
      const activeCache = await caches.open(ACTIVE_CACHE);
      const activeMatch = await activeCache.match(request);
      if (activeMatch) {
        return activeMatch;
      }

      const legacyMatch = await caches.match(request);
      if (legacyMatch) {
        return legacyMatch;
      }

      return fetch(request);
    })()
  );
});
