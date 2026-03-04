import { revalidateTag } from "next/cache"
import type { CollectionConfig } from "payload"

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: {
    singular: {
      en: "Post",
      pl: "Post",
    },
    plural: {
      en: "Posts",
      pl: "Posty",
    },
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "status", "slug", "createdAt"],
    group: {
      en: "Content",
      pl: "Treść",
    },
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc, operation }) => {
        revalidateTag("posts", { expire: 0 })

        if (doc?.slug) {
          revalidateTag(`post-${doc.slug}`, { expire: 0 })
        }

        // if slug was changed
        if (operation === "update" && previousDoc?.slug && previousDoc.slug !== doc.slug) {
          revalidateTag(`post-${previousDoc.slug}`, { expire: 0 })
        }

        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag("posts", { expire: 0 })

        if (doc?.slug) {
          revalidateTag(`post-${doc.slug}`, { expire: 0 })
        }

        return doc
      },
    ],
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return { _status: { equals: "published" } }
    },
  },
  versions: {
    drafts: true,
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
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
      },
      label: {
        en: "Slug / URL",
        pl: "Przyjazny link (Slug)",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
      label: {
        en: "Excerpt",
        pl: "Zajawka / Krótki opis",
      },
    },
    {
      name: "content",
      type: "richText",
      localized: true,
      label: {
        en: "Content",
        pl: "Główna treść",
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: {
        en: "Featured Image",
        pl: "Obrazek główny",
      },
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      filterOptions: {
        type: { equals: "post" },
      },
      label: {
        en: "Category",
        pl: "Kategoria",
      },
    },
    {
      name: "readTime",
      type: "number",
      label: {
        en: "Read time",
        pl: "Czas do przeczytania",
      },
      admin: {
        position: "sidebar",
        description: {
          en: "Estimated reading time in minutes",
          pl: "Szacunkowy czas na przeczytanie w minutach",
        },
      },
    },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        position: "sidebar",
      },
      label: {
        en: "Published at",
        pl: "Data publikacji",
      },
    },
    {
      name: "meta",
      label: "SEO & Social Media",
      type: "group",
      admin: {
        position: "sidebar",
      },
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
          label: {
            en: "Meta title",
            pl: "Tytuł meta",
          },
          admin: {
            description: {
              en: "Leave empty to use the main post title.",
              pl: "Zostaw puste, aby użyć głównego tytułu posta.",
            },
          },
        },
        {
          name: "description",
          type: "textarea",
          localized: true,
          label: {
            en: "Meta Description",
            pl: "Opis Meta",
          },
        },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: {
            en: "Meta Image (Open graph)",
            pl: "Meta zdjęcie (Open graph)",
          },
        },
      ],
    },
  ],
  timestamps: true,
}
