import createMiddleware from "next-intl/middleware"
import { routing } from "@/shared/i18n/routing"

export default createMiddleware(routing)

export const config = {
  matcher: [
    // Match all pathnames except for
    // - /api (API routes)
    // - /admin (Payload admin)
    // - /_next (Next.js internals)
    // - /media (uploaded files)
    // - /_vercel (Vercel internals)
    // - static files (e.g. /favicon.ico)
    "/((?!api|admin|_next|media|_vercel|.*\\..*).*)",
  ],
}
