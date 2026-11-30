# BM Group of Companies

Modern Jekyll website for BM Group of Companies, with Home of Jumping Castles as the primary customer-facing experience.

## Stack
- Jekyll / GitHub Pages
- Liquid templates and YAML data
- SCSS
- Vanilla JavaScript

## Content updates
- Edit `_data/services.yml` to add or update catalogue services. Use `image` for a locally hosted image or `image_url` for an approved remote image, and provide descriptive `image_alt` text.
- Edit `_data/site.yml` to configure the brand description, WhatsApp number, email and Instagram account.
- Add approved company photography under `assets/images/` and reference it from the service data or page using the Jekyll `relative_url` filter.
- The catalogue notes that stock images are illustrative and actual service styles and availability may vary.

## Photography credits
Illustrative service imagery is served from Pexels:
- Thérésa Hedges — inflatable slide
- David Iloba — trampoline activity
- Abhishek Mehta — go-karts
- Prasanna clicks — face painting
- Kampus Production — party snacks
- Amine — ice cream

The main jumping-castle, character-entertainment and event-setup photographs remain the supplied BM Group images stored in `assets/images/`.

## WhatsApp setup
Set `whatsapp` in `_data/site.yml` to the international phone number using digits only, including the country code. The quote form opens a prefilled WhatsApp message when this number is configured. Until then, it copies the request text when browser clipboard access is available.

## Deploy
In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`. GitHub Pages will build the Jekyll site automatically.
