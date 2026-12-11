import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },

  // Utiliser le preset Vercel en production sur Vercel.
  // Conserver la configuration par défaut dans Lovable.
  nitro: process.env.VERCEL
    ? { preset: "vercel" }
    : undefined,
});

