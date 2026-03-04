import { postgresAdapter } from "@payloadcms/db-postgres"
import { lexicalEditor } from "@payloadcms/richtext-lexical"
import path from "path"
import { buildConfig } from "payload"
import sharp from "sharp"
import { fileURLToPath } from "url"

import { Categories } from "@/entities/Category/server"
import { Consultation } from "@/entities/Consultation/server"
import { Faqs } from "@/entities/Faq/server"
import { Footer } from "@/entities/Footer/server"
import { Integrations, IntegrationsPage } from "@/entities/Integration/server"
import { Media } from "@/entities/Media/server"
import { MainMenu } from "@/entities/Menu/MainMenu/server"
import { Posts } from "@/entities/Post/server"
import { Users } from "@/entities/User/server"
import { en } from "@payloadcms/translations/languages/en"
import { pl } from "@payloadcms/translations/languages/pl"

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Categories, Posts, Faqs, Integrations, Consultation],
  globals: [IntegrationsPage, MainMenu, Footer],
  i18n: {
    fallbackLanguage: "en",
    supportedLanguages: { en, pl },
  },
  localization: {
    locales: [
      { label: "English", code: "en" },
      { label: "Polski", code: "pl" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || "",
    },
  }),
  sharp,
  plugins: [],
})
