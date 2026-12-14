# BM Group of Companies

BM Group's website is a central directory for the group's businesses, services and customer inquiries. It presents BM Group as the parent company, founded in 2013 as a distribution company and diversified over time.

## Stack
- Jekyll / GitHub Pages
- Liquid templates and YAML data
- SCSS
- Vanilla JavaScript

## Business directory and service catalogue
- Edit `_data/businesses.yml` to add a business, its public summary, portfolio status and inquiry contact.
- Edit `_data/services.yml` to add or update services. Every service must include a `business` value matching a business `id` in `businesses.yml`.
- A business with `has_services: false` remains visible in the portfolio and can receive a general inquiry while its detailed service list is being prepared.
- Keep service descriptions grounded in information supplied by BM Group. Do not invent services for portfolio entries whose details have not yet been provided.
- New service entries can be added to the YAML data files without changing the page template or stylesheet.

## Photos
- Business logo files are stored in `assets/images/logos/` and displayed beside each business name and description in the parent-company portfolio section. The relevant logo also appears in the quotation summary after a customer selects a service belonging to that business. Logos are presented as contained marks, not oversized background watermarks.
- Business marks are available for BM Group, Home of Jumping Castles, Gabriden International, Mahema Rentals, M Mobile LTD, Six Stars Real Estate Holdings and G.I Marketing. Use the supplied marks rather than creating substitutes.
- Service photos live in `assets/images/services/` as WebP, about 1200 px on the long side (most are 30–180 KB). Point a service at one with `image: assets/images/services/<name>.webp` in `_data/services.yml`.
- Resize camera or stock originals before adding them; full-size photos (often 5–7 MB each) make the page very slow on phones.
- Keep source zips, logo PDFs and other working files out of this repository: everything in it is published on the website.
- The `apps-script` folder is kept for staff but excluded from the published site in `_config.yml`.

## Current portfolio information
The current directory includes Mahema Rentals, Jumping Castles, M Mobile LTD, Gabriden International, Six Stars Real Estate Holdings and the existing G.I Marketing portfolio entry.

Current service listings are based on the supplied BM Group message and the supplied Home of Jumping Castles catalogue and Gabriden International expression of interest. The tent-rental offer is listed under Mahema Rentals and chair rentals under M Mobile LTD, following the BM Group business-division information. The event catalogue also includes tables and tablecloths, and mobile toilets under Jumping Castles.

Six Stars Real Estate Holdings and G.I Marketing are shown as portfolio entries with general-inquiry access only; their detailed services have not yet been supplied. The parent company's distribution origins are described as company history and are not presented as a current product catalogue.

## Inquiry and quotation flow
- Customers choose one BM Group business, select its listed services, then provide contact details, location, timing and requirements.
- A request is kept within one business at a time so it is sent to the relevant contact. Customers can submit separate inquiries for different businesses.
- Each business can specify its own WhatsApp destination in `_data/businesses.yml`. If no business-specific number is available, the existing BM Group WhatsApp number in `_data/site.yml` is used as the general contact.
- The website prepares a WhatsApp message containing the selected business, requested services and customer requirements. The customer reviews and sends the message; the website does not calculate prices or claim that a request has been submitted until the customer sends it.

## Contacts currently used
- Jumping Castles / Mahema Rentals: +255 653 370 139, as printed in the supplied event catalogue contact details.
- Gabriden International: +255 676 443 197 and Gabridentz@gmail.com, as printed in the supplied EOI.
- Other businesses: the existing BM Group WhatsApp contact +255 710 964 117 is used as a general fallback until dedicated contacts are supplied.

## UI preservation
The existing stylesheet, layout classes, responsive breakpoints, typography, colours, spacing, animations, theme toggle and English/Swahili control are retained. The page content and inquiry logic use the existing visual system; no new CSS is required for additional businesses or services.

## Deploy
In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`. GitHub Pages will build the Jekyll site automatically.

  
## Lightweight order register (optional)
The website can save a copy of each prepared quotation request to a private Google Sheet using Google Apps Script. This is an optional, low-cost register; the public site remains static and WhatsApp remains the customer-facing enquiry channel.

- The Apps Script source and setup instructions are in the apps-script folder.
- Create the Google Sheet under a BM Group-controlled Google account, open Extensions → Apps Script, and add the supplied Code.gs.
- Run setupOrderRegister() once to create the Requests sheet and authorize the script.
- Deploy the script as a web app that executes as the deploying owner and permits public submissions. Copy the deployed /exec URL into order_register_endpoint in _data/site.yml.
- Keep the spreadsheet private and share it only with staff who need to manage requests. Never publish the sheet or give customers access to it.
- A row is created when a customer prepares a quotation for WhatsApp. It is marked as a new request with WhatsApp sending unverified; staff must confirm the customer actually sent the message before treating it as a confirmed order.
- The browser sends the register copy separately from WhatsApp. The static site cannot verify that Google accepted the write, and it cannot verify that the customer pressed Send in WhatsApp. Staff should reconcile new rows against incoming WhatsApp conversations.
- The Apps Script endpoint is public by design. The supplied script validates fields, includes a honeypot and suppresses rapid duplicate submissions, but it is not a substitute for a high-security authenticated API.

If the order register is not configured, the existing WhatsApp quotation flow continues to work unchanged.
