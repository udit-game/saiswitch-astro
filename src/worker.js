export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Let assets.directory handle static files
    // This Worker only runs for requests that don't match a static file
    // But if we have a main entry, we can intercept and add headers

    const response = await env.ASSETS.fetch(request);

    // Clone response to modify headers
    const newResponse = new Response(response.body, response);
    const contentType = newResponse.headers.get("content-type") || "";

    if (contentType.includes("text/html")) {
      // HTML pages: cache 1 hour, serve stale for 24h
      newResponse.headers.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
    } else if (url.pathname.startsWith("/_astro/")) {
      // Hashed assets: cache forever
      newResponse.headers.set("Cache-Control", "public, max-age=31536000, immutable");
    } else if (url.pathname.startsWith("/images/")) {
      // Images: cache 1 week
      newResponse.headers.set("Cache-Control", "public, max-age=604800, immutable");
    }

    return newResponse;
  }
};
