# CDIH JAMB Study UI/UX refresh

## Goal
Make the existing offline study app feel clear, trustworthy, and comfortable on phones without changing study rules or stored content.

## Work
- Replace the generic blue-white presentation with a distinct campus-study palette using the existing semantic theme tokens, then add the missing page styles that current screens rely on.
- Refine the shared header and bottom navigation, the home subject picker, subject collection list, About page, and the question-reading flow for stronger hierarchy, readable contrast, and reliable touch targets.
- Make selected answers, revealed explanations, current/visited question navigation, loading, and empty states visually clear while preserving the existing study behavior and demo-question notices.
- Replace root fallback metadata placeholders with CDIH-specific text; retain each page’s existing unique metadata.
- Verify the app at phone and desktop sizes, check the question reveal/navigation flow, run relevant tests, and review the latest build diagnostics.

## Technical details
- Keep the work in existing React routes and `src/styles.css`; use semantic design tokens and existing Button components.
- Do not add authentication, accounts, timed testing, scores, new question content, or online-only dependencies.
