import config from "@payload-config"
import { Config } from "@payload-types"
import { unstable_cache } from "next/cache"
import { getPayload } from "payload"
import { Faq } from "../model/faq"

export interface FaqCategory {
  name: string
  description: string
  items: Faq[]
}

interface GetFaqsParams {
  locale: Config["locale"] | "all"
}

async function getFaqsDB({ locale }: GetFaqsParams): Promise<FaqCategory[]> {
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: "faqs",
    limit: 200,
    sort: "order",
    locale,
    overrideAccess: false,
  })

  const grouped = new Map<string, FaqCategory>()

  for (const faq of result.docs) {
    const categoryName = faq.category || "General"
    if (!grouped.has(categoryName)) {
      grouped.set(categoryName, {
        name: categoryName,
        description: faq.categoryDescription || "",
        items: [],
      })
    }
    grouped.get(categoryName)!.items.push(faq)
  }

  return Array.from(grouped.values())
}

export const getFaqs = unstable_cache(getFaqsDB, ["faqs-list"], {
  tags: ["faqs"],
})
