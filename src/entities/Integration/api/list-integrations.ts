import { PaginatedDocs } from "payload"
import { Integration, ListIntegrationsParams } from "../model/integration"

export async function listIntegrations({
  q = "",
  page = 1,
  limit = 9,
  category,
  locale,
}: ListIntegrationsParams = {}): Promise<PaginatedDocs<Integration>> {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
    depth: "2",
  })

  if (q && q.trim()) {
    params.set("where[title][like]", q.trim())
  }

  if (category) {
    params.set("where[category.slug][equals]", category)
  }

  if (locale) {
    params.set("locale", locale)
  }

  const res = await fetch(`/api/integrations?${params.toString()}`)

  if (!res.ok) {
    throw new Error("Failed to fetch integrations")
  }

  return res.json()
}
