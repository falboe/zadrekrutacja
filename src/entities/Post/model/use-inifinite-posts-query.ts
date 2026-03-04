"use client"

import { useInfiniteQuery } from "@tanstack/react-query"
import { PaginatedDocs } from "payload"
import { listPosts } from "../api/list-posts"
import { postQueryKeys } from "../api/post.queries"
import { Post } from "./post"

interface UseInfinitePostsOptions {
  category?: string
  locale?: string
  initialData?: PaginatedDocs<Post>
}

export function useInfinitePostsQuery({
  category,
  locale,
  initialData,
}: UseInfinitePostsOptions = {}) {
  const limit = 9
  return useInfiniteQuery({
    queryKey: postQueryKeys.list({ category, locale, limit }),
    queryFn: ({ pageParam = 1 }) =>
      listPosts({ page: pageParam as number, limit, category, locale }),
    getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.nextPage : undefined),
    initialPageParam: 1,
    initialData: initialData
      ? {
          pages: [initialData],
          pageParams: [1],
        }
      : undefined,
  })
}
