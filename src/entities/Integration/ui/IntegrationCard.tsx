import { Media } from "@/entities/Media/@x/Integration"
import Image from "next/image"
import { Integration } from "../model/integration"

interface IntegrationCardProps {
  integration: Integration
}

export function IntegrationCard({ integration }: IntegrationCardProps) {
  const logo =
    integration.logo && typeof integration.logo === "object" ? (integration.logo as Media) : null

  return (
    <div className="flex flex-row items-center gap-4 rounded-2xl bg-dark-card p-4 transition-all duration-200 hover:bg-dark-card/70">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-border">
        {logo?.url ? (
          <Image
            src={logo.url}
            alt={logo.alt || integration.title}
            fill
            className="object-contain p-1.5"
            sizes="48px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted">
            {integration.title.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold text-foreground">{integration.title}</span>
        {integration.description && (
          <span className="truncate text-xs text-muted">{integration.description}</span>
        )}
      </div>
    </div>
  )
}
