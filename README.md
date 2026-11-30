# BM Group of Companies

Modern Jekyll website for BM Group of Companies, with Home of Jumping Castles as the primary customer-facing experience.

## Stack
- Jekyll / GitHub Pages
- Liquid templates and YAML data
- SCSS
- Vanilla JavaScript

## Content updates
- Edit `_data/services.yml` to add or update catalogue services.
- Edit `_data/site.yml` to configure the brand description, WhatsApp number, email and Instagram account.
- Add approved company photography under `assets/images/` and update the relevant image references in the styles or page.

## WhatsApp setup
Set `whatsapp` in `_data/site.yml` to the international phone number using digits only, including the country code. The quote form will use this number when configured.

## Deploy
In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`. GitHub Pages will build the Jekyll site automatically.
