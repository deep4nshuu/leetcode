import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isPublicRoute = createRouteMatcher(['/sign-in(.*)', '/sign-up(.*)', "/"])

export default clerkMiddleware(async (auth, req) => {
  if(!isPublicRoute(req)){
    await auth.protect()
  }
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
    // Always run for Clerk-specific frontend API routes
    '/__clerk/(.*)',
  ],
}

// we use '/' inside isPublic route in proxy.ts to show homepage to evry user
// createRouteMatcher() -> creates a fn that checks whether curr req url matches any pattern specified or it allow to specify pattern so that we can protect any specific route or make specific route public