import { getCategoriesByType } from "@/entities/Category/server"
import { getIntegrations } from "@/entities/Integration/server"
import { Locale } from "@/shared/i18n/config"
import { IntegrationsCatalogTranslations } from "../model/integrations-catalog"
import { IntegrationsCatalog } from "./IntegrationsCalalog.client"

interface IntegrationsCatalogServerProps {
  searchParams: PageProps<"/[locale]/integrations">["searchParams"]
  locale: Locale
  translations: IntegrationsCatalogTranslations
}

export async function IntegrationsCatalogServer({
  locale,
  searchParams,
  translations,
}: IntegrationsCatalogServerProps) {
  const resolvedSearchParams = await searchParams
  const category =
    typeof resolvedSearchParams?.category === "string"
      ? resolvedSearchParams.category
      : resolvedSearchParams?.category?.[0]
  const q =
    typeof resolvedSearchParams?.q === "string"
      ? resolvedSearchParams.q
      : resolvedSearchParams?.q?.[0]

  const [integrationsData, categoriesData] = await Promise.all([
    getIntegrations({ q, category, locale }),
    getCategoriesByType({ type: "integration", locale }),
  ])

  const categories = categoriesData.docs.map((c) => ({
    slug: c.slug,
    name: c.name,
  }))

  const activeCategory = category ? categoriesData.docs.find((c) => c.slug === category) : null

  const categoryDescription = activeCategory?.description || undefined

  return (
    <IntegrationsCatalog
      initialData={integrationsData}
      locale={locale}
      serverCategory={category}
      serverQ={q}
      categories={categories}
      categoryDescription={categoryDescription}
      translations={translations}
    />
  )
}
