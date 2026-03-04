import { revalidateTag } from "next/cache"
import type { CollectionConfig } from "payload"

export const Faqs: CollectionConfig = {
  slug: "faqs",
  admin: {
    useAsTitle: "question",
    defaultColumns: ["question", "category", "order"],
    group: {
      en: "Content",
      pl: "Treść",
    },
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag("faqs", { expire: 0 })

        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag("posts", { expire: 0 })

        return doc
      },
    ],
  },
  fields: [
    {
      name: "question",
      type: "text",
      required: true,
      localized: true,
      label: {
        en: "Question",
        pl: "Pytanie",
      },
    },
    {
      name: "answer",
      type: "richText",
      required: true,
      localized: true,
      label: {
        en: "Answer",
        pl: "Odpowiedź",
      },
    },
    {
      name: "category",
      type: "text",
      required: true,
      localized: true,
      admin: {
        description: {
          en: 'Category name for grouping (e.g., "General", "Pricing", "Technical")',
          pl: 'Nazwa kategorii do grupowania (np. "Ogólne", "Cennik", "Techniczne")',
        },
      },
      label: {
        en: "Category",
        pl: "Kategoria",
      },
    },
    {
      name: "categoryDescription",
      type: "textarea",
      localized: true,
      admin: {
        description: {
          en: "Short description for the category section. Note: Will be taken from the first item in the category.",
          pl: "Krótki opis sekcji kategorii. Uwaga: Zostanie pobrany z pierwszego elementu w danej kategorii.",
        },
      },
      label: {
        en: "Category description",
        pl: "Opis kategorii",
      },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: {
        position: "sidebar",
      },
      label: {
        en: "Order",
        pl: "Kolejność",
      },
    },
  ],
  timestamps: true,
}
