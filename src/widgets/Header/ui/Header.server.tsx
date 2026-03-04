import { getMainMenu } from "@/entities/Menu/MainMenu/server"
import { type Locale } from "@/shared/i18n/config"
import { getTranslations } from "next-intl/server" // 🟢 Używamy wersji serwerowej!

interface HeaderProps {
  locale: Locale
}

export async function HeaderServer({ locale }: HeaderProps) {
  const t = await getTranslations("nav")

  const menuData = await getMainMenu(locale)

  const menuItems =
    menuData.navItems?.map((item) => ({
      label: item.label,
      children: item.submenu?.map((child) => {
        const isInternal = child.url.startsWith("/")
        console.log(child)
        const href = isInternal ? `/${locale}${child.url === "/" ? "" : child.url}` : child.url
        return {
          label: child.label,
          href,
        }
      }),
    })) || []

  return <>{/* TODO HeaderServer */}</>
}
