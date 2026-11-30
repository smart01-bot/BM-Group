# BM Group of Companies

Modern Jekyll website for BM Group of Companies, with Home of Jumping Castles as the primary customer-facing experience.

## Stack
- Jekyll / GitHub Pages
- Liquid templates and YAML data
- SCSS
- Vanilla JavaScript

## Content updates
- Edit `_data/services.yml` to add or update catalogue services. Use `image` for a locally hosted image or `image_url` for a remote image, and provide descriptive `image_alt` text.
- Edit `_data/site.yml` to configure the brand description, WhatsApp number, email, Instagram account and homepage photo URLs.
- Add approved company photography under `assets/images/` and reference it from the service data or page using the Jekyll `relative_url` filter.

## Photography
The homepage hero, feature section and service catalogue now use photos from the latest supplied photo set. The images are served from Pexels' image CDN.

Photo credits:
- Thérésa Hedges — inflatable slide
- David Iloba — trampoline activity
- Abhishek Mehta — go-karts
- Prasanna clicks — face painting
- Ionela Mat — costumed characters
- Kampus Production — party snacks
- Amine — ice cream
- Pixabay — event table setup

Photos are illustrative. They should not be treated as a guarantee of the exact equipment, character costumes or service styles available for a booking.

## WhatsApp quote requests
Set `whatsapp` in `_data/site.yml` to BM Group's WhatsApp number in international format using digits only, including the country code (for Tanzania, start with `255`; do not include a plus sign or spaces).

The quote builder collects selected services, customer name, event date, guest count, location and optional notes, then opens a prefilled `wa.me` chat. The customer reviews the draft and taps **Send** in WhatsApp. Until a real number is configured, the form copies the request text when browser clipboard access is available.

## Deploy
In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`. GitHub Pages will build the Jekyll site automatically.
