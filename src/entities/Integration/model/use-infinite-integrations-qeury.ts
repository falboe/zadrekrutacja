"use client"

import { useInfiniteQuery } from "@tanstack/react-query"
import { PaginatedDocs } from "payload"
import { integrationQueryKeys } from "../api/integration.queries"
import { listIntegrations } from "../api/list-integrations"
import { Integration } from "./integration"

interface UseInfiniteIntegrationsOptions {
  q?: string
  category?: string
  locale?: string
  initialData?: PaginatedDocs<Integration>
}

export function useInfiniteIntegrationsQuery({
  category,
  locale,
  q,
  initialData,
}: UseInfiniteIntegrationsOptions = {}) {
  const limit = 12
  return useInfiniteQuery({
    queryKey: integrationQueryKeys.list({ q, category, locale, limit }),
    queryFn: ({ pageParam = 1 }) =>
      listIntegrations({ page: pageParam as number, limit, category, locale, q }),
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
