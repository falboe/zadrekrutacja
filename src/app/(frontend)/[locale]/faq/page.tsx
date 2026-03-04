import { getFaqs } from "@/entities/Faq/server/services"
import { Locale } from "@/shared/i18n/config"
import { getTranslations, setRequestLocale } from "next-intl/server"

export default async function FaqPage(props: PageProps<"/[locale]/faq">) {
  const resolvedParams = await props.params
  const locale = resolvedParams.locale as Locale

  setRequestLocale(locale)

  const t = await getTranslations("faq")
  const faqCategories = await getFaqs({ locale })

  return <></>
}
