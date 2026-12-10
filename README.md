# Alvin & Joan - Wedding Invitation

Plain HTML, CSS and JavaScript. No build step. Hosted on Vercel from the repo root.

## Where to edit
- `js/content.js` - names, dates, entourage, schedule, dress code, gifts, photos, RSVP and tracking settings (every section is commented).
- `images/` - photos (`cover.jpg` is the cover picture).
- `audio/music.mp3` - background music.
- `css/style.css` - colors and fonts are in the first block; the animation rules are in the last block (delete that block to remove all animation).
- `icon.svg`, `favicon-32.png`, `apple-touch-icon.png` - the small icon shown in the browser tab and on a phone's home screen.

## Supabase (RSVP + visit tracking)
1. Supabase > SQL Editor > paste all of `supabase-setup.sql` > Run (safe to run again).
2. Put the Project URL and the publishable key in `js/content.js` (section 13). Never use the `service_role` key.
3. Replies: Table Editor > `rsvps`. Visits: `visits`.

## RSVP deadline
`rsvp.deadlineDate` in `js/content.js`. After that date the form stays open, but the line above it changes to `rsvp.lateText`.
