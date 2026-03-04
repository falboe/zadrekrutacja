"use client"

import { useInfinitePostsQuery } from "@/entities/Post"

import { useSearchParams } from "next/navigation"
import { NewsFeedProps } from "../model/news-feed"

export function NewsFeed({
  initialData,
  categories,
  serverCategory,
  locale,
  translations,
}: NewsFeedProps) {
  const searchParams = useSearchParams()
  const clientCategory = searchParams.get("category") ?? undefined
  const isCategoryChanged = clientCategory !== serverCategory
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfinitePostsQuery({
    category: clientCategory,
    locale,
    initialData: isCategoryChanged ? undefined : initialData,
  })
  const allPosts =
    data?.pages.flatMap((page) => page.docs) ?? (isCategoryChanged ? [] : initialData.docs)

  return <></>
}
