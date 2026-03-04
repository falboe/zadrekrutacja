import { revalidateTag } from "next/cache"
import type { GlobalConfig } from "payload"

export const Footer: GlobalConfig = {
  slug: "footer",
  label: { en: "Footer", pl: "Stopka" },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag("footer", { expire: 0 })
        return doc
      },
    ],
  },
  fields: [
    {
      name: "contactColumn",
      type: "group",
      label: { en: "Column 1 (Contact)", pl: "Kolumna 1 (Kontakt)" },
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
          defaultValue: "Contact",
          label: { en: "Title", pl: "Tytuł (np. Contact)" },
        },
        {
          name: "email",
          type: "text",
          required: true,
          label: "E-mail",
        },
        {
          name: "phone",
          type: "text",
          required: true,
          label: { en: "Phone", pl: "Telefon" },
        },
      ],
    },
    {
      name: "secondColumn",
      type: "group",
      label: { en: "Column 2", pl: "Kolumna 2" },
      fields: [
        {
          name: "links",
          type: "array",
          minRows: 1,
          maxRows: 3,
          label: { en: "Links", pl: "Linki" },
          fields: [
            { name: "label", type: "text", localized: true, required: true },
            { name: "url", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "thirdColumn",
      type: "group",
      label: { en: "Column 3", pl: "Kolumna 3" },
      fields: [
        {
          name: "links",
          type: "array",
          minRows: 1,
          maxRows: 3,
          label: { en: "Links", pl: "Linki" },
          fields: [
            { name: "label", type: "text", localized: true, required: true },
            { name: "url", type: "text", required: true },
          ],
        },
      ],
    },
  ],
}
