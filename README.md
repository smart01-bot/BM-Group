# BM Group of Companies

BM Group's company website, presenting the parent company and its business portfolio while retaining the existing Home of Jumping Castles event-services catalogue and WhatsApp enquiry flow.

## Stack
- Jekyll / GitHub Pages
- Liquid templates and YAML data
- SCSS
- Vanilla JavaScript

## Content updates
- Edit `_data/services.yml` to add or update the Home of Jumping Castles event catalogue. Use `image` for a locally hosted image or `image_url` for a remote image, and provide descriptive `image_alt` text.
- Edit `_data/site.yml` to configure BM Group's description, WhatsApp contact, email, Instagram account and homepage photo URLs.
- Edit `index.html` to update the company introduction and portfolio descriptions.
- Add approved company photography under `assets/images/` and reference it from the service data or page using the Jekyll `relative_url` filter.

## Company information
The website presents BM Group as the parent company, established in 2013 as a distribution company and diversified into a broader portfolio. The portfolio content distinguishes group brands and divisions from registered companies where that status is stated in the supplied company information.

The event-services catalogue is based on the Home of Jumping Castles catalogue. Photos are illustrative and should not be treated as a guarantee of the exact equipment, character costumes or service styles available for a booking.

## WhatsApp event enquiries
The event quote builder collects selected catalogue services, customer name, event date, guest count, location and optional notes, then opens a prefilled WhatsApp chat. The customer reviews the draft and taps **Send** in WhatsApp. The current configured number is retained in `_data/site.yml`; change it only when the correct receiving contact has been confirmed.

## Deploy
In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`. GitHub Pages will build the Jekyll site automatically.
