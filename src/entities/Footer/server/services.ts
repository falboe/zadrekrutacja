import config from "@payload-config"
import { Config } from "@payload-types"
import { unstable_cache } from "next/cache"
import { getPayload } from "payload"

async function getFooterDB(locale: Config["locale"]) {
  const payload = await getPayload({ config })
  return payload.findGlobal({
    slug: "footer",
    locale,
    fallbackLocale: "en",
  })
}

export async function getFooter(locale: Config["locale"]) {
  const fetchCachedFooter = unstable_cache(async () => getFooterDB(locale), ["footer", locale], {
    tags: ["footer"],
  })

  return fetchCachedFooter()
}
