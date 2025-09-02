import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://astro-naut.statichost.eu/",
  // Might not work in production, but let's give it a shot!
  server: {
    headers: {
      "Content-Security-Policy": "script-src 'self' 'unsafe-inline'",
      "Permissions-Policy": "geolocation=(), camera=(), microphone=()",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
    },
  },
});
