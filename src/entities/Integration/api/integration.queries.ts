import { tuple } from "@/shared/lib/collections"
import { ListIntegrationsParams } from "../model/integration"

const ROOT = tuple("integration")

export const integrationQueryKeys = {
  all: ROOT,
  listRoot: tuple(...ROOT, "list"),
  list: (params: ListIntegrationsParams) => tuple(...ROOT, "list", { ...params }),
}
