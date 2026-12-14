# Kush Jain · Developer portfolio

A single-page, statically rendered portfolio built with Next.js 15 App Router, strict TypeScript, Tailwind CSS v4 and pnpm. The page includes a keyboard-accessible section menu, interactive portrait, three project previews, a commit heatmap and inline Cal.com scheduling.

## Local development

Use Node.js 24 and pnpm 10.18.0. With Node installed, run the following in the repository root.

```sh
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm install --frozen-lockfile
pnpm dev
```

Visit [localhost:3000](http://localhost:3000). The committed snapshot works without a token. Local defaults use that origin for canonical and social links. Set `SITE_URL` to an absolute origin before building on another host. See [.env.example](.env.example).

Run the quality checks in a separate shell after stopping the development server.

```sh
pnpm test
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

Run mobile Lighthouse against the production build in a clean browser. Test navigation with Tab, Shift+Tab, Enter and Escape. Check both touch and reduced-motion modes, interact with the previews, test heatmap arrows, and verify the booking page with the embed unavailable.

For a repeatable Linux check, open [Portfolio quality](https://github.com/kushjainv1903/portfolio/actions/workflows/quality.yml) and choose **Run workflow → main**. This manual job runs the tests, lint, type check, production build and mobile Lighthouse. It saves HTML and JSON reports with the run and fails if any category scores below 90.

## Edit content

[Portfolio data](data/portfolio.ts) contains the owner profile, social URLs, section names, project descriptions and UI copy. Review each `TODO(owner)` before publishing.

- Verify the linked Drive PDF remains public and current.
- Approve the draft role, availability and pitch.
- Personalize the bio, focus and interests.
- Confirm the listed skills, stack and descriptions.
- Confirm each project role. Fill its `live` field only when a public deployment exists. With an empty URL, the button opens a browser example of one documented feature. Examples classify topic accuracy at zero failed attempts, move a sample ticket through its lifecycle and compute distance between 3D points. They do not call a production backend or use the camera.

The portrait at [public/images/kush.png](public/images/kush.png) is the owner-supplied original. Screenshots come from [Learning Recommendation Engine](https://github.com/kushjainv1903/Learning-Recommendation-Engine), [PatchLog](https://github.com/kushjainv1903/PatchLog) and [AR Tape Measure](https://github.com/kushjainv1903/AR-Tape-Measure-Android). [Artwork notes](ARTWORK.md) document the generated background.

## Rendering and privacy

- Server Components read the validated local JSON during prerendering. The browser receives public display values. A missing, invalid or three-day-old snapshot shows a profile link and hides stale project metrics. A client timer also expires the dashboard if a scheduled build is missed.
- The section menu uses a native modal dialog, Framer Motion, focus wrapping and hash navigation. CSS provides the stars, lighting and hover effects. One lazy SVG fox uses transform updates and requestAnimationFrame only during movement. Reduced motion disables tracking and animations. Touch disables tracking. Pause motion stops the continuous effects.
- Cal.com loads near the booking section through `@calcom/embed-react`. The direct booking link stays available. Cal.com and the linked services handle their own external interactions.
- Vercel Web Analytics is the only analytics integration and loads on Vercel. Icons use Lucide and Simple Icons. The typeface is served locally. The static `/share` route renders the 1200 × 630 Open Graph and Twitter image. Person JSON-LD, canonical URL, robots and sitemap use the production origin.

## Daily GitHub refresh

[Update live data](.github/workflows/update-live-data.yml) runs daily at 01:00 UTC and on manual dispatch from `main`. It runs the TypeScript collector directly with Node 24, without installing site dependencies. Only the collection step receives `GH_STATS_TOKEN`. The bot commits only [data/live/github.json](data/live/github.json) with GitHub's built-in repository token when the file differs. Avoid adding the PAT to Vercel, client code, Git or any `NEXT_PUBLIC_` variable.

1. In [developer settings](https://github.com/settings/tokens), create a personal access token (classic) with an expiration date and only `read:user`. Copy it once. See [GitHub's token instructions](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens).
2. In the repository open **Settings → Secrets and variables → Actions → New repository secret**. Set the name to `GH_STATS_TOKEN` and paste the token as the value. Rotate it before expiration. [Repository secret instructions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).
3. Go to [Actions → Update live data](https://github.com/kushjainv1903/portfolio/actions/workflows/update-live-data.yml). Select **Run workflow**, choose `main` and submit. Inspect the run and the bot commit. The workflow requests `contents: write` for that push. A protected branch may require a repository-owner-approved change to the update process.
4. A public repository's schedule can be disabled after 60 days without repository activity. Reopen the workflow under Actions, click **Enable workflow**, then run it manually. See [GitHub's workflow instructions](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows).
5. For an optional local refresh, inject the token through your shell's secret manager and run `pnpm update:github`. The script reads the process environment. Failed HTTP or GraphQL requests, incomplete pagination and invalid data exit nonzero before replacing the last good file.

**Counting rules.** The collector uses the GitHub GraphQL calendar for day boundaries and sums [daily commit contributions](https://docs.github.com/en/graphql/reference/users) across repositories. Pull requests and issues are excluded, so totals may differ from GitHub's profile graph. Private contributions only count if enabled under [Contribution settings → Private contributions](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/manage-visibility-settings-for-private-contributions-and-achievements) and available as commit counts to the token. Hidden activity with an unknown type is excluded. Only public repository metadata is saved.

The rolling year ends on the snapshot's UTC day. The current streak may end yesterday if today is still empty. Ties for busiest day use the most recent date. Languages are weighted by bytes across owned public repositories. Popular repositories sort by stars, latest update, then name. The collector paginates repositories and requests at most 92 days per activity query. It stops on conservative API limits instead of publishing truncated data.

## Deploy on Vercel and connect a .dev domain

1. Sign in to [Vercel](https://vercel.com/new) with GitHub. Choose **Add New → Project** and import `kushjainv1903/portfolio`. Grant access to this repository if prompted.
2. Keep the root directory at the repository root, choose Next.js, Node.js 24 and production branch `main`. Let the lockfile select pnpm. The install command is `pnpm install --frozen-lockfile` and the build command is `pnpm build`. Keep the default output directory. Click **Deploy**.
3. Open the generated production URL. In **Analytics**, enable [Web Analytics](https://vercel.com/docs/analytics/quickstart). Do not copy the GitHub secret into Vercel.
4. Register or use a .dev domain you control. In **Project → Settings → Domains**, add the apex domain and its `www` alias. Set the apex as primary and redirect `www` to it. Follow the [domain setup guide](https://vercel.com/docs/domains/working-with-domains/add-a-domain).
5. At your DNS provider use the exact targets displayed for this project. Usually the apex uses an A record at `@` and `www` uses a CNAME. Add a verification TXT record if requested. Preserve unrelated mail and verification records. Wait for valid DNS and the HTTPS certificate before opening the .dev URL.
6. In **Settings → Environment Variables**, set `SITE_URL` for Production to the complete HTTPS origin of the chosen domain, without a path. Redeploy the latest production commit to rebuild the canonical URL, sitemap, structured data and social cards. Without an override the build uses the Vercel production URL, then the deployment URL, then localhost.
7. Verify `/robots.txt`, `/sitemap.xml`, `/share`, the resume and booking links. Run Lighthouse on the production domain. Confirm that the next changed snapshot push to `main` creates a production deployment under [Vercel's GitHub integration](https://vercel.com/docs/git/vercel-for-github). A same-day rerun with unchanged data intentionally creates no commit or deployment.

## License

[Apache License 2.0](LICENSE). The original license remains in the repository. Replace personal details, portrait and project material before adapting this portfolio for someone else.
