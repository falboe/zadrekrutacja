import type { Integration as PayloadIntegration } from "@payload-types"

export type Integration = PayloadIntegration

export interface ListIntegrationsParams {
  q?: string
  page?: number
  limit?: number
  category?: string
  locale?: string
}
