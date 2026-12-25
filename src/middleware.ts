import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Local preview only: this environment has no CLERK_SECRET_KEY.
// Committed middleware remains clerkMiddleware(); /landing is not auth-gated.
export default process.env.CLERK_SECRET_KEY
  ? clerkMiddleware()
  : function middleware() {
      return NextResponse.next();
    };

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|stl|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
