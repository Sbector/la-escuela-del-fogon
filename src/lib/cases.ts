import { getCollection } from "astro:content"
import type { CardProps } from "../components/Card"

/** Todos los casos, del más reciente al más antiguo. */
export async function getCases(): Promise<CardProps[]> {
  const casos = await getCollection("casos")
  return casos
    .map(({ id, data }) => ({ ...data, slug: `/casos/${id}` }))
    .sort((a, b) => b.caseNumber.localeCompare(a.caseNumber))
}
