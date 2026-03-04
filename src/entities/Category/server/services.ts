import config from "@payload-config"
import { Config } from "@payload-types"
import { unstable_cache } from "next/cache"
import { getPayload } from "payload"
import { Category } from "../model/category"

const DEFAULT_LIMIT = 20

interface GetCategoriesParams {
  limit: number
  locale: Config["locale"] | "all"
}

export async function getCategoriesDB({ limit = DEFAULT_LIMIT, locale }: GetCategoriesParams) {
  const payload = await getPayload({ config })

  const safeLimit = limit < 0 || limit > 100 ? DEFAULT_LIMIT : limit

  return payload.find({
    collection: "categories",
    limit: safeLimit,
    sort: "name",
    locale,
    overrideAccess: false,
  })
}

export const getCategories = unstable_cache(getCategoriesDB, ["categories-all"], {
  tags: ["categories"],
})

interface GetCategoriesByTypeParams {
  type: Category["type"]
  limit?: number
  locale?: Config["locale"] | "all"
}

export async function getCategoriesByTypeDB({
  type,
  locale,
  limit = DEFAULT_LIMIT,
}: GetCategoriesByTypeParams) {
  const payload = await getPayload({ config })

  const safeLimit = limit < 0 || limit > 100 ? DEFAULT_LIMIT : limit

  return payload.find({
    collection: "categories",
    where: {
      type: { equals: type },
    },
    limit: safeLimit,
    sort: "name",
    locale,
    overrideAccess: false,
  })
}

export const getCategoriesByType = unstable_cache(getCategoriesByTypeDB, ["categories-by-type"], {
  tags: ["categories"],
})
