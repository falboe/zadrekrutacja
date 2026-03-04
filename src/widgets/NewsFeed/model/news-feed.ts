import type { Post } from "@/entities/Post"
import { Locale } from "@/shared/i18n/config"
import type { PaginatedDocs } from "payload"

export interface NewsFeedTranslations {
  allCategories: string
  readArticle: string
  loadingMore: string
  minRead: string
}

export interface NewsFeedProps {
  initialData: PaginatedDocs<Post>
  categories: Array<{ slug: string; name: string }>
  serverCategory?: string
  locale: Locale
  translations: NewsFeedTranslations
}
