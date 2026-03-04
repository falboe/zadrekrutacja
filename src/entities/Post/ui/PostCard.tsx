import { Media } from "@/entities/Media/@x/Post"
import type { Post } from "@/entities/Post/model/post"
import Image from "next/image"
import Link from "next/link"

interface PostCardProps {
  post: Post
  locale: string
  readArticleLabel: string
  minReadLabel: string
}

export function PostCard({ post, locale, readArticleLabel, minReadLabel }: PostCardProps) {
  const image = post.image && typeof post.image === "object" ? (post.image as Media) : null
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : ""

  return (
    <Link href={`/${locale}/news/${post.slug}`} className="group block">
      <article className="flex h-full flex-col overflow-hidden rounded-[32px] bg-card text-card-foreground transition-transform duration-300 group-hover:scale-[1.02]">
        {/* Image */}
        <div className="p-3">
          <div className="relative aspect-16/10 overflow-hidden rounded-[24px]">
            {image?.url ? (
              <Image
                src={image.url}
                alt={image.alt || post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-200">
                <span className="text-gray-400">No image</span>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col px-6 pb-6 pt-2">
          {/* Meta */}
          <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
            {date && <span>{date}</span>}
            {post.readTime && (
              <>
                <span>·</span>
                <span>
                  {post.readTime} {minReadLabel}
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <h3 className="mb-2 text-lg font-semibold leading-tight text-card-foreground line-clamp-2">
            {post.title}
          </h3>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
              {post.excerpt}
            </p>
          )}

          {/* Read Article Pill */}
          <div className="mt-auto pt-2">
            <span className="inline-flex items-center rounded-full bg-gray-100 px-4 py-1.5 text-xs font-medium text-gray-600 transition-colors group-hover:bg-mint group-hover:text-mint-foreground">
              {readArticleLabel}
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
