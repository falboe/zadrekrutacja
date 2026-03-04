"use client"
import { useInfiniteIntegrationsQuery } from "@/entities/Integration"

import { useSearchParams } from "next/navigation"
import { IntegrationsCatalogProps } from "../model/integrations-catalog"

export function IntegrationsCatalog({
  initialData,
  categories,
  serverCategory,
  serverQ,
  categoryDescription,
  locale,
  translations,
}: IntegrationsCatalogProps) {
  const searchParams = useSearchParams()
  const clientCategory = searchParams.get("category") ?? undefined
  const clientQ = searchParams.get("q") ?? undefined

  const isCategoryChanged = clientCategory !== serverCategory
  const isQChanged = clientQ !== serverQ
  const isClientDirty = isCategoryChanged || isQChanged
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteIntegrationsQuery({
    category: clientCategory,
    q: clientQ,
    locale,
    initialData: isClientDirty ? undefined : initialData,
  })

  const allIntegrations =
    data?.pages.flatMap((page) => page.docs) ?? (isCategoryChanged ? [] : initialData.docs)

  return <></>
}
