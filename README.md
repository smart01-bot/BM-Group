# BM Group of Companies

Modern Jekyll website for BM Group of Companies, with Home of Jumping Castles as the primary customer-facing experience.

## Stack
- Jekyll / GitHub Pages
- Liquid templates and YAML data
- SCSS
- Vanilla JavaScript

## Content updates
- Edit `_data/services.yml` to add or update catalogue services. Set `image` and `image_alt` only when an approved business photo is available; services without a photo use the illustrated fallback.
- Edit `_data/site.yml` to configure the brand description, WhatsApp number, email and Instagram account.
- Add optimized WebP photography under `assets/images/` and reference it from the service data or page using the Jekyll `relative_url` filter.

## WhatsApp setup
Set `whatsapp` in `_data/site.yml` to the international phone number using digits only, including the country code. The quote form opens a prefilled WhatsApp message when this number is configured. Until then, it copies the request text when browser clipboard access is available.

## Deploy
In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`. GitHub Pages will build the Jekyll site automatically.
