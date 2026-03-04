import { getCategoriesByType } from "@/entities/Category/server/services"
import { getPosts } from "@/entities/Post/server/services"
import { Locale } from "@/shared/i18n/config"
import type { NewsFeedTranslations } from "../model/news-feed"
import { NewsFeed } from "./NewsFeed.client"

interface NewsFeedServerProps {
  searchParams: PageProps<"/[locale]/news">["searchParams"]
  locale: Locale
  translations: NewsFeedTranslations
}

export async function NewsFeedServer({ searchParams, locale, translations }: NewsFeedServerProps) {
  const resolvedSearchParams = await searchParams
  const categoryParam = resolvedSearchParams.category
  const category = Array.isArray(categoryParam) ? categoryParam[0] : categoryParam
  const [postsData, categoriesData] = await Promise.all([
    getPosts({ category, locale, limit: 9 }),
    getCategoriesByType({ type: "post" }),
  ])

  const categories = categoriesData.docs.map((c) => ({
    slug: c.slug,
    name: c.name,
  }))

  return (
    <NewsFeed
      initialData={postsData}
      categories={categories}
      serverCategory={category}
      locale={locale}
      translations={translations}
    />
  )
}
