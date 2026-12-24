# Saniya & Mohit • Wedding Invitation (Next.js)

Mobile-first wedding invitation that reads like a book: opening doors, slow page-turn transitions, writing placed directly on the artwork, a scratch-to-reveal date, photos and background music.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start
```

Requires Node.js 18.18 or newer.

## Edit the content

All names, dates, times, venue and event details live in `data/wedding-content.json`.

- `couple`: first and second name
- `families.first`, `families.second`: `grandparents`, `parents` and `city` for each side
- `shlok`: the lines on the blessings page
- `wedding.date`: ISO date with offset, used by the countdown and the scratch heart (`2027-02-02T11:30:00+05:30`, the Shubh Lagna)
- `wedding.venue`, `wedding.kicker`: visible text
- `events`: one object per page (name, date, time, venue, tag, accent colour, `dark` flag, background image). Use `schedule` (a list of `[label, time]` pairs) instead of `time` for several ceremonies on one page. Optional `address`, `desc`, `dress` (dress code) and `map` (Google Maps link, or `false` to hide the button; without it the button searches for the venue name)
- `gallery`: photo paths such as `"/images/photo1.jpg"`; put the files in `public/images/`. Use 4:5 photos. They change every 4.5 seconds (`SLIDE_MS` in `components/Gallery.js`), except with `prefers-reduced-motion`

## Replace the images

Files are in `public/images/`. Artwork settings are in the JSON file (`art.cover`, `art.blessing`, `art.paper`, `art.closing` and each event's `art`). `art.paper` is the plain background used for the date page. `art.moments` is the photo frame: `window` is the `[x, y, width, height]` of its transparent opening, where the photos show.

- `src`: image path
- `size`: the image's `[width, height]` in pixels (update this when you replace a file)
- `crop`: optional `[x, y, width, height]` to trim borders baked into the file
- `centerX`, `centerY`, `width`: where the writing sits, as percentages of the page

`hero.jpg` has white borders, which are hidden with `crop`.

## Replace the background music

The file `public/music/wedding-song.mp3` is a silent 30-second placeholder. Replace it with your song, keeping the same name (or change `music.src` in the JSON file). Music starts when the guest taps to open the doors, and the button at the top pauses it.

Make sure you have the rights to use any song you add to a public page.

## Turning pages and animations

- The invitation opens with one tap on the doors (`components/Intro.js`). The door artwork is in `components/Door.js`, drawn in code so it stays sharp on any screen.
- After that, pages turn by scrolling only: mouse wheel or trackpad, a finger swipe up or down on phones, or the keyboard scroll keys (up/down arrows, Page Up/Down, Space).
- Each turn is a slow page curl. Its speed is `TURN_SECONDS` in `components/Book.js`; the fold geometry is in `components/curl.js`.
- The list of pages is in `components/pages.js`.
- On each page the writing appears line by line, the artwork slowly zooms, and petals fall (lights twinkle on dark pages).
- With `prefers-reduced-motion`, the doors open straight away, pages cross-fade instead of curling and petals are hidden.

Fonts (Great Vibes, Cormorant Garamond) are bundled through `@fontsource`, so the build does not need Google Fonts.
