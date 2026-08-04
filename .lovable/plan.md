# Tamkeen — Advance Bootcampus & Freelance Training Project

A modern, responsive government-backed training portal with real user accounts.

## Brand

- Green `#1E8E3E` primary, Blue `#0B4EA2` secondary, white background, soft green/blue gradient accents.
- Uploaded Tamkeen logo used exactly as provided — header, footer, auth pages, favicon. No redesign.
- PITB logo: temporary neutral placeholder slot in header + footer with the line "A Project of Punjab Information Technology Board (PITB)", swapped the moment you upload the file.
- Rounded cards, soft shadows, generous whitespace, modern sans typography.

## Pages

1. **Home** — sticky nav with active highlighting; hero ("Empowering Youth with Skills for Tomorrow" + Explore Courses / Start Freelancing) with a generated illustration of students learning; 4 feature cards; about teaser; popular courses; freelancing steps; animated statistics counters; testimonial slider; success stories preview; CTA band; footer.
2. **About Us** — mission, vision, objectives, student benefits, industry collaboration, government support.
3. **Courses** — all 10 courses as cards with image, duration, level, instructor, description, Enroll button; category filter; course detail dialog.
4. **Freelancing** — 5-step journey (Create Profile, Learn Skills, Build Portfolio, Submit Proposals, Earn Online) with illustrations.
5. **Resources** — PDFs, video tutorials, templates, assignments (download cards).
6. **Success Stories** — student cards with photo, name, course, story, monthly earnings.
7. **FAQs** — accordion.
8. **Contact** — validated contact form, email/phone/address, embedded map, social links.
9. **Auth** — Login, Register, Forgot Password, Reset Password. Card-based layouts with the logo.

Content is realistic placeholder copy you can edit later; course/student imagery is generated.

## Accounts (Lovable Cloud)

- Enable Lovable Cloud for email/password signup, login, logout, password reset.
- `profiles` table (full name, phone, city, avatar) auto-created on signup via trigger, protected so each user only sees their own row.
- Separate `user_roles` table (student/admin) — never roles on the profile.
- `enrollments` table so "Enroll" on a course records a real enrollment for the signed-in user.
- A protected **Dashboard** at `/dashboard`: profile summary and enrolled courses. Header shows account menu + sign out when signed in, Login/Register when not.
- Enroll buttons prompt sign-in when logged out.

## Animations & quality

Smooth scrolling, scroll-reveal fade-ins, hover lifts, animated counters, button transitions, loading states. Responsive across mobile/tablet/desktop, accessible labels and focus states, per-page SEO titles/descriptions/OG tags, semantic HTML.

## Technical notes

TanStack Start + React + Tailwind v4. Brand colors added as semantic tokens in `src/styles.css`; no hardcoded color utilities. Reusable components: Header, Footer, SectionHeading, CourseCard, FeatureCard, StatCounter, TestimonialSlider, StoryCard. Auth via Lovable Cloud with RLS-protected tables and `has_role` security-definer function. Favicon generated from the uploaded logo.
