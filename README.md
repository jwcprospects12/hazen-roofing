# Hazen Roofing & Construction website

A plain HTML site with no build step. Upload the contents of this folder to the root of your repo or hosting.

## Folder layout

```
index.html                      Homepage
about/                          About Darrel
services/                       Services hub
  roofing/                      Roofing hub
    roof-repairs/ … (12 pages)
  construction/                 Construction hub
    house-extensions/ … (6 pages)
locations/                      Locations hub
  london/                       South London hub
    bromley/ … (7 pages)
  kent/                         Kent hub
    ashford/ … (7 pages)
projects/  reviews/  contact/
thank-you/                      Shown after a form is sent (noindex)
privacy-policy/  cookie-policy/  terms-and-conditions/  sitemap/
404.html                        Custom "page not found"
sitemap.xml  robots.txt  favicon.ico
assets/                         site.css, site.js, logos, icons, hero GIF
```

Every page is an `index.html` inside its own folder, so the URLs are clean with a trailing slash, for example `/services/roofing/roof-repairs/`.

## Before going live

1. **Domain**: the canonical URLs, sitemap.xml and schema use `https://www.hazenroofing.co.uk`. If your domain is different, find and replace it in every file.
2. **Quote form**: the forms are set up for **Netlify Forms** (`data-netlify="true"`). On Netlify they work with no extra setup and send people to `/thank-you/`. On GitHub Pages, forms need a service such as Formspree. Change the form `action` to your Formspree URL.
3. **Placeholders**: replace everything in [square brackets] (About page details, hours, legal details). Add real photos where you see the striped placeholder boxes, and real reviews only.
4. **Google review link**: add it to the "Review us on Google" button on /reviews/.
5. **GTM** (GTM-WGRHC69T) and Google Consent Mode v2 are on every page. In GTM, set GA4 tags to need `analytics_storage` and Ads tags to need `ad_storage`. Form sends push `quote_form_submit`, and the thank-you page pushes `generate_lead`.
6. **Search Console**: add the property, verify it (DNS or GA4) and submit `/sitemap.xml`.
