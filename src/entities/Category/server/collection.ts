import { revalidateTag } from "next/cache"
import type { CollectionConfig } from "payload"

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: {
    singular: {
      en: "Category",
      pl: "Kategoria",
    },
    plural: {
      en: "Categories",
      pl: "Kategorie",
    },
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "type", "slug"],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag("categories", { expire: 0 })
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag("categories", { expire: 0 })
        return doc
      },
    ],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      localized: true,
      label: {
        en: "Name",
        pl: "Nazwa",
      },
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      label: {
        en: "Slug / URL",
        pl: "Przyjazny link (Slug)",
      },
    },
    {
      name: "type",
      type: "select",
      required: true,
      label: {
        en: "Type",
        pl: "Typ",
      },
      options: [
        { label: "Post", value: "post" },
        { label: "FAQ", value: "faq" },
        { label: "Integration", value: "integration" },
      ],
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
  ],
  timestamps: true,
}
