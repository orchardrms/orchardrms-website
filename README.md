# OrchardWorks and OrchardRMS v3 marketing website

Open `index.html` in a browser to preview the local website. Open a solution through its homepage card or directly from `solutions/`. Refresh the browser after saving edits. No installation or local server is required.

- `index.html` contains the homepage and the editable retail checkout illustration.
- `solutions/` contains six standalone industry pages.
- `assets/css/site.css` controls layout, typography and colours.
- `assets/js/site.js` handles mobile navigation.
- `assets/images/` and `assets/icons/` contain local brand assets. Industry icons are inline in the HTML.

The checkout illustration uses a fictional walk-in transaction. The provided cart screenshots were references for layout and were excluded from the site assets.

## Search and production hosting

The site uses `https://www.orchardrms.ca/` as the assumed production address. The canonical URLs, social metadata, structured data, `sitemap.xml`, `robots.txt` and `llms.txt` use that address. Update them together if the production host or page paths change.

A GitHub Pages review copy can keep the production canonicals. For a preview meant to stay out of search, add a temporary `noindex` robots meta tag to every page in the preview copy and keep the pages crawlable so search engines can see it. Remove the preview-only tag before production release.

On production, serve the sitemap and robots file from the site root, redirect the alternate hostname to the preferred hostname, and redirect any replaced URLs that have backlinks or search traffic to their closest new equivalents. Submit the sitemap in Google Search Console and Bing Webmaster Tools after launch. `llms.txt` is a proposed discovery format for AI tools and does not control crawler access or guarantee rankings or citations.
