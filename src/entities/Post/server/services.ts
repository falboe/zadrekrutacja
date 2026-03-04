import config from "@payload-config"
import { Config } from "@payload-types"
import { unstable_cache } from "next/cache"
import { getPayload, Where } from "payload"

interface GetPostsParams {
  page?: number
  limit?: number
  category?: string
  locale?: Config["locale"] | "all"
}

async function getPostsDB({ page = 1, limit = 9, category, locale }: GetPostsParams = {}) {
  const payload = await getPayload({ config })

  const conditions: Where[] = [{ _status: { equals: "published" } }]

  if (category) {
    conditions.push({
      "category.slug": { equals: category },
    })
  }

  const where: Where = { and: conditions }

  return payload.find({
    collection: "posts",
    where,
    limit,
    page,
    sort: "-publishedAt",
    depth: 2,
    locale: locale,
    fallbackLocale: "en",
    overrideAccess: false,
  })
}

export const getPosts = unstable_cache(getPostsDB, ["posts-list"], {
  tags: ["posts"],
})

interface getPostBySlugParams {
  slug: string
  locale?: Config["locale"] | "all"
}

async function getPostBySlugDB(params: getPostBySlugParams) {
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: "posts",
    where: {
      slug: { equals: params.slug },
      _status: { equals: "published" },
    },
    limit: 1,
    depth: 2,
    locale: params.locale,
    fallbackLocale: "en",
    overrideAccess: false,
  })

  return result.docs[0] || null
}

export async function getPostBySlug(params: getPostBySlugParams) {
  const fetchCachedPost = unstable_cache(
    async () => getPostBySlugDB(params),
    [`post-${params.slug}`, `locale-${params.locale}`],
    {
      tags: [`post-${params.slug}`, "posts"],
    },
  )
  return fetchCachedPost()
}
