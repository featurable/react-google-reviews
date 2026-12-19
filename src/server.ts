/**
 * Server-only entry point: `react-google-reviews/server`.
 *
 * It doesn't import React, the components or any CSS, so it can be used in
 * React Server Components, server actions and route handlers (for example in
 * the Next.js App Router), where importing the component bundle fails.
 */
export { dangerouslyFetchPlaceReviews } from "./lib/fetchPlaceReviews";
export type { GoogleReview as ReactGoogleReview } from "./types/review";
