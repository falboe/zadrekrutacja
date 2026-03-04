import { getPostBySlug } from "@/entities/Post/server"
import { Locale } from "@/shared/i18n/config"
import type { Metadata } from "next"
import { setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

export async function generateMetadata(
  props: PageProps<"/[locale]/news/[slug]">,
): Promise<Metadata> {
  const resolvedParams = await props.params
  const slug = resolvedParams.slug
  const locale = resolvedParams.locale as Locale
  const post = await getPostBySlug({ slug, locale })

  if (!post) return {}

  const seoTitle = post.meta?.title || post.title || undefined
  const seoDescription = post.meta?.description || post.excerpt || undefined
  const metaImage =
    typeof post.meta?.image === "object" && post.meta.image !== null
      ? post.meta.image.url
      : undefined

  const mainImage =
    typeof post?.image === "object" && post.image !== null ? post.image.url : undefined

  const seoImage = metaImage || mainImage || undefined

  return {
    title: seoTitle,
    description: seoDescription,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: "article",
      url: `/${locale}/news/${slug}`,
      images: seoImage ? [{ url: seoImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: seoImage ? [seoImage] : [],
    },
  }
}

export default async function ArticlePage(props: PageProps<"/[locale]/news/[slug]">) {
  const resolvedParams = await props.params
  const slug = resolvedParams.slug
  const locale = resolvedParams.locale as Locale

  setRequestLocale(locale)

  const post = await getPostBySlug({ slug, locale })
  if (!post) notFound()

  return (
    <>
      {/*<ArticleHero post={post} locale={locale} />
      <ArticleContent content={post.content as SerializedEditorState | undefined} />*/}
    </>
  )
}
