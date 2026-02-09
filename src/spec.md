# Specification

## Summary
**Goal:** Add an on-page AI Stylist section that lets any visitor upload a photo and receive client-side fashion styling recommendations.

**Planned changes:**
- Add a new single-page section with anchor id="stylist" (using the same section wrapper/scroll offset behavior as existing sections).
- Implement client-side image upload (JPG/PNG) with preview, plus remove/replace functionality without page refresh.
- Add a “Get recommendations” CTA that is only enabled when a valid image is selected.
- Add basic client-side validation (e.g., very low pixel dimensions) and show the specified fallback prompt verbatim when no/invalid image is provided.
- Display generated recommendations in grouped categories: colors, casual wear, formal wear, accessories, and grooming tips, styled consistently with the site.
- Update navbar (desktop + mobile) to include “AI Stylist” that smooth-scrolls to #stylist, updates the URL hash, and closes the mobile menu on tap.
- Ensure the feature works for unauthenticated visitors and does not require backend persistence; keep existing contact form backend unchanged.

**User-visible outcome:** Visitors can open the new “AI Stylist” section from the navbar, upload a JPG/PNG photo, preview and replace/remove it, then generate and read grouped fashion recommendations; if no/unclear image is provided, they see the exact fallback prompt.
