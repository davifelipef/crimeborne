const CACHE_NAME = "crimeborne-v1";

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll([
                "./",
                "./manifest.json"
            ]);
        })
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys
                    .filter((key) => {
                        return (
                            key.startsWith("crimeborne-") &&
                            key !== CACHE_NAME
                        );
                    })
                    .map((key) => caches.delete(key))
            );
        })
    );
});

self.addEventListener("fetch", (event) => {
    if (
        event.request.method !== "GET" ||
        new URL(event.request.url).origin !== self.location.origin
    ) {
        return;
    }

    event.respondWith(
        caches.match(event.request).then(async (cached) => {
            if (cached) {
                return cached;
            }

            const response = await fetch(event.request);

            if (response.ok) {
                const cache = await caches.open(CACHE_NAME);

                await cache.put(
                    event.request,
                    response.clone()
                );
            }

            return response;
        })
    );
});