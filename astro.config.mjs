// @ts-check
import { defineConfig } from "astro/config"
import react from "@astrojs/react"

export default defineConfig({
  site: "https://laescueladelfogon.org",

  // Genera about.html en vez de about/index.html, para conservar las
  // direcciones que ya tenía el sitio (/about, /contacto, /casos/...).
  build: { format: "file" },
  trailingSlash: "never",

  // Sin precarga de enlaces: los PDF del manual pesan 40 MB cada uno.
  prefetch: false,

  integrations: [react()],

  // Compatibilidad con celulares que no están al día. Sin esto, el diseño para
  // pantallas medianas y grandes no se aplica en Safari anterior a 16.4.
  vite: {
    build: { target: ["chrome87", "edge88", "firefox78", "safari14"] },
  },
})
