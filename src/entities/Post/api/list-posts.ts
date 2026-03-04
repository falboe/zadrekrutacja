import { PaginatedDocs } from "payload"
import type { ListPostsParams, Post } from "../model/post"

export async function listPosts({
  page = 1,
  limit = 9,
  category,
  locale,
}: ListPostsParams = {}): Promise<PaginatedDocs<Post>> {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
    "where[_status][equals]": "published",
    sort: "-publishedAt",
    depth: "2",
  })

  if (category) {
    params.set("where[category.slug][equals]", category)
  }

  if (locale) {
    params.set("locale", locale)
  }

  const res = await fetch(`/api/posts?${params.toString()}`)

  if (!res.ok) {
    throw new Error("Failed to fetch posts")
  }

  return res.json()
}
