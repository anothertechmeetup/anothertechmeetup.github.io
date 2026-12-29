# Another Tech Meetup

The website for [Another Tech Meetup](https://www.anothertechmeetup.com), an independent
technology community founded in Panama City, Florida, in 2023 and returning in 2027.

Built with [Astro](https://astro.build) as a fully static site and hosted on GitHub Pages.
No database, no CMS, no accounts.

## Run it

```sh
npm install
npm run dev      # local site at http://localhost:4321
npm run build    # type-check, then build to dist/
npm run preview  # serve the built site
```

Needs Node 22 or newer.

## Change the content

Everything editable is Markdown or one small data file.

| What | Where |
| --- | --- |
| Upcoming meetups | `src/content/meetups/` (one file per season) |
| Past meetups | `src/content/archive/` (one file per meetup) |
| Photos and flyers | `src/assets/archive/<meetup>/` |
| Name, tagline, social links, interview link | `src/data/site.ts` |

### Announce a date

Open the season's file, for example `src/content/meetups/2027-spring.md`, and uncomment the
fields you know:

```yaml
season: Spring
year: 2027
order: 1
date: 2027-04-17
venue: "Venue name"
```

Until a `date` is set the site shows "Date TBD". Nothing is ever guessed.

### Add a past meetup

Copy an existing file in `src/content/archive/`. Only `title` is required. Leave out anything
that is not verified. Put images in `src/assets/archive/<meetup>/` at their original size and
list them under `images` with `kind: photo` or `kind: graphic`. Astro resizes and converts
them at build time. The `notes` field is for maintainers and is never shown on the site.

## The particle animation

`src/scripts/particles.ts` is the original 2023 animation, ported line for line. Its physics,
constants and colours are unchanged, and the background is still exactly `#ff9058`. Additions
made for the relaunch are marked `[2027]` in the file: touch support, a particle ceiling for
phones, a still frame for visitors who prefer reduced motion, and the pause control in the
footer. Please do not replace it with a particle library.

The original site is preserved in the `original-site-2023` tag.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it
to GitHub Pages. Pull requests are built but not deployed. In the repository's
**Settings > Pages**, the source must be set to **GitHub Actions**. The custom domain lives in
`public/CNAME`.
