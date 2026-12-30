import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

// Cada caso es un archivo en src/content/casos. El nombre del archivo es su
// dirección: manual-anafre-lata.md -> /casos/manual-anafre-lata
const casos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/casos" }),
  schema: z.object({
    title: z.string(),
    // Acepta 4 o "04" y siempre lo muestra con dos cifras
    caseNumber: z.coerce.string().transform((n) => n.padStart(2, "0")),
    institution: z.string(),
    location: z.string(),
    type: z.string(),
    imageUrl: z.string(),
    // true: la tarjeta abre el aviso "Contenido en desarrollo"
    isComingSoon: z.boolean().default(true),
  }),
})

export const collections = { casos }
