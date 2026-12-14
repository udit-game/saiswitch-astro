export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    let response;
    try {
      response = await env.ASSETS.fetch(request);
    } catch (err) {
      // If the asset fetch itself throws (e.g. a binding error), return a
      // proper 500 with context instead of letting the worker crash with 503.
      return new Response(`Server error: ${err.message}`, {
        status: 500,
        headers: { "Content-Type": "text/plain" },
      });
    }

    // Clone response to modify headers
    const newResponse = new Response(response.body, response);
    const contentType = newResponse.headers.get("content-type") || "";

    if (contentType.includes("text/html")) {
      newResponse.headers.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
    } else if (url.pathname.startsWith("/_astro/")) {
      newResponse.headers.set("Cache-Control", "public, max-age=31536000, immutable");
    } else if (url.pathname.startsWith("/images/")) {
      newResponse.headers.set("Cache-Control", "public, max-age=604800, immutable");
    } else if (url.pathname === "/llms.txt" || url.pathname.startsWith("/.well-known/")) {
      // Machine-readable discovery files: cache 1 day
      newResponse.headers.set("Cache-Control", "public, max-age=86400");
    }

    return newResponse;
  }
};
