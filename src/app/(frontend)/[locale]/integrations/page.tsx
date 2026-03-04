import { getIntegrationsPageSeo } from "@/entities/Integration/server/services"
import { Locale } from "@/shared/i18n/config"
import { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"

export async function generateMetadata(
  props: PageProps<"/[locale]/integrations">,
): Promise<Metadata> {
  const resolvedParams = await props.params
  const locale = resolvedParams.locale as Locale

  const seoData = await getIntegrationsPageSeo(locale)

  return {
    title: seoData.seoTitle || "Integrations",
    description: seoData.seoDescription || undefined,
    openGraph: {
      title: seoData.seoTitle || "Integrations",
      description: seoData.seoDescription || undefined,
      url: `/${locale}/integrations`,
    },
  }
}

export default async function IntegrationsPage(props: PageProps<"/[locale]/integrations">) {
  const resolvedParams = await props.params
  const locale = resolvedParams.locale as Locale

  setRequestLocale(locale)

  const t = await getTranslations("integrations")

  return <></>
  // <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
  //   <div className="mb-12 text-center">
  //     <h1 className="mb-4 text-3xl font-bold text-foreground md:text-5xl">{t('title')}</h1>
  //     <p className="mx-auto max-w-2xl text-base text-muted md:text-lg">{t('subtitle')}</p>
  //   </div>

  //   <Suspense fallback={<div className="py-20 text-center text-muted">Loading...</div>}>
  //     <IntegrationsCatalogServer
  //       locale={locale}
  //       searchParams={props.searchParams}
  //       translations={{
  //         searchPlaceholder: t('searchPlaceholder'),
  //         allCategories: t('allCategories'),
  //         noResults: t('noResults'),
  //         loadingMore: t('loadingMore'),
  //       }}
  //     />
  //   </Suspense>
  // </div>
}
