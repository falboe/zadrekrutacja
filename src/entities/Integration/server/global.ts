import { revalidateTag } from "next/cache"
import type { GlobalConfig } from "payload"

export const IntegrationsPage: GlobalConfig = {
  slug: "integrations-page",
  label: {
    en: "Integrations Page (SEO)",
    pl: "Strona Integracji (SEO)",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag("integrations-page-seo", { expire: 0 })
        return doc
      },
    ],
  },
  fields: [
    {
      name: "seoTitle",
      type: "text",
      localized: true,
      required: true,
      label: { en: "SEO Title", pl: "Tytuł SEO" },
    },
    {
      name: "seoDescription",
      type: "textarea",
      localized: true,
      label: { en: "SEO Description", pl: "Opis SEO" },
    },
  ],
}
