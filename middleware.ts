import { clerkMiddleware } from '@clerk/nextjs/server';

export default clerkMiddleware();

export const config = {
  matcher: [
    
    '/((?!_next|.*\\.(?:js|css|png|jpg|jpeg|svg|ico|woff|woff2|ttf|eot)|/api/webhooks/stripe).*)',
    // Always match other API routes
    '/(api|trpc)(.*)',
  ],
};
 