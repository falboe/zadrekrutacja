import { revalidateTag } from "next/cache"
import type { CollectionConfig } from "payload"

export const Integrations: CollectionConfig = {
  slug: "integrations",
  labels: {
    singular: {
      en: "Integration",
      pl: "Integracja",
    },
    plural: {
      en: "Integrations",
      pl: "Integracje",
    },
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "createdAt"],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag("integrations", { expire: 0 })
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag("integrations", { expire: 0 })
        return doc
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      localized: true,
      label: {
        en: "Title",
        pl: "Tytuł",
      },
    },
    {
      name: "description",
      type: "textarea",
      localized: true,
      label: {
        en: "Description",
        pl: "Opis",
      },
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      filterOptions: {
        type: { equals: "integration" },
      },
      label: {
        en: "Category",
        pl: "Kategoria",
      },
    },
    {
      name: "websiteUrl",
      type: "text",
      admin: {
        description: {
          en: "External website URL for the integration",
          pl: "Zewnętrzny adres URL dla integracji",
        },
      },
    },
  ],
  timestamps: true,
}
