
self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() =>
        new Response("ઇન્ટરનેટ કનેક્શન ઉપલબ્ધ નથી.", {
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        })
      )
    );
  }
});
