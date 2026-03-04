import { revalidateTag } from "next/cache"
import type { GlobalConfig } from "payload"

export const MainMenu: GlobalConfig = {
  slug: "main-menu",
  label: { en: "Main Menu", pl: "Menu Główne" },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag("main-menu", { expire: 0 })
        return doc
      },
    ],
  },
  fields: [
    {
      name: "navItems",
      type: "array",
      label: { en: "Navigation Items", pl: "Elementy Nawigacji" },
      minRows: 1,
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
          localized: true,
          label: { en: "Label (e.g., Platform)", pl: "Etykieta (np. Platform)" },
        },
        {
          name: "submenu",
          type: "array",
          label: { en: "Dropdown Items", pl: "Elementy Rozwijane" },
          admin: {
            description: {
              en: "Add links that appear when hovering over this element",
              pl: "Dodaj linki, które pojawią się po najechaniu na ten element",
            },
          },
          fields: [
            {
              name: "label",
              type: "text",
              required: true,
              localized: true,
            },
            {
              name: "url",
              type: "text",
              required: true,
              admin: {
                description: {
                  en: "e.g. /intergrations | https://google.com",
                  pl: "np. /integrations | https://google.com",
                },
              },
            },
            {
              name: "description",
              type: "textarea",
              localized: true,
              admin: {
                description: {
                  en: "Optional short description displayed in the Mega Menu",
                  pl: "Opcjonalny krótki opis widoczny w Mega Menu",
                },
              },
            },
          ],
        },
      ],
    },
  ],
}
