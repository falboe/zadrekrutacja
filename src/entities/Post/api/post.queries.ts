import { tuple } from "@/shared/lib/collections"
import type { ListPostsParams } from "../model/post"

const ROOT = tuple("post")

export const postQueryKeys = {
  all: ROOT,
  listRoot: tuple(...ROOT, "list"),
  list: (params: ListPostsParams) => tuple(...ROOT, "list", { ...params }),
}
