// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://yanklio.netlify.app",
    trailingSlash: "never",
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: "JetBrains Mono",
            cssVariable: "--font-jetbrains-mono",
            weights: [400, 500, 600, 700],
            styles: ["normal"],
            fallbacks: ["monospace"],
        },
    ],
    integrations: [icon(), sitemap()],
    vite: { plugins: [tailwindcss()] },
});
