import type { Post as PayloadPost } from "@payload-types"
export type Post = PayloadPost

export interface ListPostsParams {
  page?: number
  limit?: number
  category?: string
  locale?: string
}
