import config from "@payload-config"
import { Config } from "@payload-types"
import { unstable_cache } from "next/cache"
import { getPayload } from "payload"

async function getMainMenuDB(locale: Config["locale"]) {
  const payload = await getPayload({ config })
  return payload.findGlobal({
    slug: "main-menu",
    locale,
    fallbackLocale: "en",
  })
}

export async function getMainMenu(locale: Config["locale"]) {
  const fetchCachedMenu = unstable_cache(async () => getMainMenuDB(locale), ["main-menu", locale], {
    tags: ["main-menu"],
  })

  return fetchCachedMenu()
}
