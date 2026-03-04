import type { Integration } from "@/entities/Integration"
import type { Locale } from "@/shared/i18n/config"
import type { PaginatedDocs } from "payload"

export interface IntegrationsCatalogTranslations {
  searchPlaceholder: string
  allCategories: string
  noResults: string
  loadingMore: string
}

export interface IntegrationsCatalogProps {
  initialData: PaginatedDocs<Integration>
  categories: Array<{ slug: string; name: string }>
  serverCategory?: string
  serverQ?: string
  locale: Locale
  categoryDescription?: string
  translations: IntegrationsCatalogTranslations
}
