import { QueryClientProvider } from "@/shared/api"
import { locales } from "@/shared/i18n/config"
import { routing } from "@/shared/i18n/routing"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { Geist } from "next/font/google"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
})

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${geistSans.variable} scroll-smooth antialiased font-sans`}>
        <NextIntlClientProvider messages={messages}>
          <QueryClientProvider>{children}</QueryClientProvider>
        </NextIntlClientProvider>
        {/*<div className="flex min-h-screen flex-col">
            <HeaderServer locale={locale} />
            <main className="flex-1">{children}</main>
          </div>*/}
      </body>
    </html>
  )
}
