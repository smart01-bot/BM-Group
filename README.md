# BM Group of Companies

BM Group's website is a central directory for the group's businesses, services and customer inquiries. It presents BM Group as the parent company, founded in 2013 as a distribution company and diversified over time.

## Stack
- Jekyll / GitHub Pages
- Liquid templates and YAML data
- SCSS
- Vanilla JavaScript

## Business directory and service catalogue
- Edit \`_data/businesses.yml\` to add a business, its public summary, portfolio status and inquiry contact.
- Edit \`_data/services.yml\` to add or update services. Every service must include a \`business\` value matching a business \`id\` in \`businesses.yml\`.
- A business with \`has_services: false\` remains visible in the portfolio and can receive a general inquiry while its detailed service list is being prepared.
- Keep service descriptions grounded in information supplied by BM Group. Do not invent services for portfolio entries whose details have not yet been provided.
- New service entries can be added to the YAML data files without changing the page template or stylesheet.

## Current portfolio information
The current directory includes Mahema Rentals, Jumping Castles, M Mobile LTD, Gabriden International, Six Stars Real Estate Holdings and the existing G.I Marketing portfolio entry.

Current service listings are based on the supplied BM Group message and the supplied Home of Jumping Castles catalogue and Gabriden International expression of interest. The tent-rental offer is listed under Mahema Rentals and chair rentals under M Mobile LTD, following the BM Group business-division information. The event catalogue also includes tables and tablecloths, and mobile toilets under Jumping Castles.

Six Stars Real Estate Holdings and G.I Marketing are shown as portfolio entries with general-inquiry access only; their detailed services have not yet been supplied. The parent company's distribution origins are described as company history and are not presented as a current product catalogue.

## Inquiry and quotation flow
- Customers choose one BM Group business, select its listed services, then provide contact details, location, timing and requirements.
- A request is kept within one business at a time so it is sent to the relevant contact. Customers can submit separate inquiries for different businesses.
- Each business can specify its own WhatsApp destination in \`_data/businesses.yml\`. If no business-specific number is available, the existing BM Group WhatsApp number in \`_data/site.yml\` is used as the general contact.
- The website prepares a WhatsApp message containing the selected business, requested services and customer requirements. The customer reviews and sends the message; the website does not calculate prices or claim that a request has been submitted until the customer sends it.

## Contacts currently used
- Jumping Castles / Mahema Rentals: +255 653 370 139, as printed in the supplied event catalogue contact details.
- Gabriden International: +255 676 443 197 and Gabridentz@gmail.com, as printed in the supplied EOI.
- Other businesses: the existing BM Group WhatsApp contact +255 710 964 117 is used as a general fallback until dedicated contacts are supplied.

## UI preservation
The existing stylesheet, layout classes, responsive breakpoints, typography, colours, spacing, animations, theme toggle and English/Swahili control are retained. The page content and inquiry logic use the existing visual system; no new CSS is required for additional businesses or services.

## Deploy
In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch \`main\`, folder \`/ (root)\`. GitHub Pages will build the Jekyll site automatically.
