# W Mac Utilities

Landing site for **W Mac Utilities**, a native macOS app by Wynn Solutions Myanmar. It shows how to capture and mark up screenshots, turn on-screen text into editable translations, and record the screen with optional audio and webcam.

The app is currently in **private beta**. This repository contains the landing page, product demos, support, and legal pages. The intended production address is [wmacutilities.wynnsolutionsmyanmar.com](https://wmacutilities.wynnsolutionsmyanmar.com/).

## Run locally

Use Node.js 22.12 or later in the 22.x series, or Node.js 24 or later.

```sh
npm ci
npm run dev
```

Verify the production build with:

```sh
npm run build
npm run preview
```

The React, TypeScript, and Vite build writes pre-rendered HTML, assets, sitemap, and robots.txt to `dist/`.

## First commit and push to main

Run these commands from the `w-mac-utilities-site` folder. Confirm the current branch is `main` and `origin` points to `HeinThuraWynnn/w-mac-utilities-site`. You need write access to that repository.

```sh
git status -sb
git remote -v
git ls-remote --heads origin
```

For the first push to an empty remote, the last command completes successfully with no branches listed. If it lists an existing `main`, fetch and review that branch before pushing. If it reports an authentication error, sign in with an account that has write access and retry.

```sh
npm ci
npm run build
git add -- .github .gitignore README.md docs index.html legal package.json package-lock.json privacy public scripts src support terms tsconfig.json vite.config.ts
git diff --cached --stat
git diff --cached --check
git commit -m "Build W Mac Utilities landing site"
git push -u origin main
```

The staging list includes the website source, portfolio materials, and the usability test template. Keep private tester responses outside this repository. The Actions workflow builds `dist/` from source.

## Publish to GitHub Pages

1. In [repository Pages settings](https://github.com/HeinThuraWynnn/w-mac-utilities-site/settings/pages), select **GitHub Actions** under **Build and deployment → Source**.
2. Set **Custom domain** to `wmacutilities.wynnsolutionsmyanmar.com`. At your DNS provider, add a **CNAME** for `wmacutilities` pointing to `heinthurawynnn.github.io`. If GitHub is waiting for DNS, retry the domain check once the record resolves.
3. In **Actions**, open **Deploy to GitHub Pages**, choose `main`, and select **Run workflow**. Run it again whenever you want to publish later changes. [Deployment workflow](.github/workflows/pages.yml)
4. When GitHub has issued the certificate, enable **Enforce HTTPS**. Open `/`, `/support/`, `/privacy/`, `/terms/`, `/robots.txt`, and `/sitemap.xml` on the custom domain. Check that the demo images and videos load. [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Update content and release details

- [Site configuration](src/site.config.ts) controls branding, support contact, media, the production URL, and the release button. Keep `release` set to `null` until the public HTTPS download points to a verified, signed and notarized build. List only the architectures in that build.
- [Page metadata](src/page-metadata.ts) supplies titles and descriptions. The build uses the production URL to generate canonicals and the sitemap.
- [Public assets](public/assets/) contains the screenshots, posters, and demo videos. When replacing a screenshot, update its alt text and dimensions in the site configuration.
- [Privacy Policy](legal/Privacy.txt) and [Terms](legal/Terms.txt) supply the public legal pages. The support form uses a browser-side human check before preparing an email draft or copying feedback. Sending takes place in the visitor’s email app.
