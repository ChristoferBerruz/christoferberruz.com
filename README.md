# christoferberruz.com

Christofer W. Berruz Chungata’s personal site. Astro generates static HTML from Markdown and Astro templates.

## Develop locally

Use Node 24 (`nvm use` with nvm installed).

```sh
npm ci
npm run dev
```

Open `http://localhost:4321/christoferberruz.com/`. Use `npm run build` to generate `dist/` and `npm run preview` to serve it locally.

## Edit content

- Add a Markdown file to `src/content/projects/` for a project. Include `title`, `description` and `year` in the frontmatter.
- Add a Markdown file to `src/content/writing/` for an article. Include `title`, `description` and `date` in the frontmatter, with the date in YYYY-MM-DD format.
- The file name becomes the page slug. Update `src/pages/about.astro` for your bio and personal interests.
- Update `src/content/resume.md` when your résumé changes.

## Deploy

1. In the GitHub repository, open **Settings → Pages** and choose **GitHub Actions** as the source.
2. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab. The default build is for `https://christoferberruz.github.io/christoferberruz.com/`.
3. To move to `christoferberruz.com`, follow GitHub’s custom domain setup. Verify the domain, add it in the Pages settings, and update the DNS records at GoDaddy if it hosts your DNS. Set the repository Actions variable `SITE_CUSTOM_DOMAIN` to `true` and run the workflow again to build for the root of the custom domain. Enable **Enforce HTTPS** in Pages once it becomes available.

To build locally in custom domain mode, run `SITE_CUSTOM_DOMAIN=true npm run build`. [Astro deployment guide](https://docs.astro.build/en/guides/deploy/github/) · [GitHub custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
