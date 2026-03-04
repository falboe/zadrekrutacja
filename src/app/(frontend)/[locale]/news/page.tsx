import { Locale } from "@/shared/i18n/config"
import { getTranslations, setRequestLocale } from "next-intl/server"

export default async function NewsPage(props: PageProps<"/[locale]/news">) {
  const resolvedParams = await props.params
  const locale = resolvedParams.locale as Locale

  setRequestLocale(locale)

  const t = await getTranslations("news")
  return <></>
  // return {
  // }
  // <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
  //   <div className="mb-12 text-center">
  //     <h1 className="mb-4 text-3xl font-bold text-foreground md:text-5xl">{t('title')}</h1>
  //     <p className="mx-auto max-w-2xl text-base text-muted md:text-lg">{t('subtitle')}</p>
  //   </div>

  //   <Suspense fallback={<div className="py-20 text-center text-muted">Loading...</div>}>
  //     <NewsFeedServer
  //       searchParams={props.searchParams}
  //       locale={locale}
  //       translations={{
  //         allCategories: t('allCategories'),
  //         readArticle: t('readArticle'),
  //         loadingMore: t('loadingMore'),
  //         minRead: t('minRead'),
  //       }}
  //     />
  //   </Suspense>
  // </div>
}
