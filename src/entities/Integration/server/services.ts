import config from "@payload-config"
import { Config } from "@payload-types"
import { unstable_cache } from "next/cache"
import { getPayload, Where } from "payload"

interface GetIntegrationsOptions {
  q?: string
  category?: string
  locale?: Config["locale"] | "all"
  limit?: number
  page?: number
}

async function getIntegrationsDB({ q, category, locale, limit, page }: GetIntegrationsOptions) {
  const payload = await getPayload({ config })

  const conditions: Where[] = []

  if (q && q.trim()) {
    conditions.push({
      title: { like: q.trim() },
    })
  }

  if (category) {
    conditions.push({
      "category.slug": { equals: category },
    })
  }

  const where: Where = conditions.length > 0 ? { and: conditions } : {}

  return payload.find({
    collection: "integrations",
    where,
    limit,
    page,
    sort: "title",
    depth: 2,
    locale: locale,
    overrideAccess: false,
  })
}

export async function getIntegrations(options: GetIntegrationsOptions = {}) {
  const { q = "", category = "all", locale = "all", page = 1, limit = 100 } = options

  const fetchCachedIntegrations = unstable_cache(
    async () => getIntegrationsDB(options),
    ["integrations", locale, category, q, String(page), String(limit)],

    {
      tags: ["integrations"],
    },
  )

  return fetchCachedIntegrations()
}

async function getIntegrationsPageSeoDB(locale: Config["locale"]) {
  const payload = await getPayload({ config })

  return payload.findGlobal({
    slug: "integrations-page",
    locale,
    fallbackLocale: "en",
  })
}

export async function getIntegrationsPageSeo(locale: Config["locale"]) {
  const fetchCachedSeo = unstable_cache(
    async () => getIntegrationsPageSeoDB(locale),
    ["integrations-page-seo", locale],
    {
      tags: ["integrations-page-seo"],
    },
  )

  return fetchCachedSeo()
}
