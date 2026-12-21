# Pequlieer

**A family of services. A world of possibilities.**

Pequlieer is an independent, family-owned multi-service business based in Cape Town, South Africa. Its growing service areas include tourism and Cape Town experiences, moving, catering, events and décor, digital and business services, English tutoring, cleaning, and babysitting and childcare.

The website is designed to introduce the business, provide dedicated information for each service, and make it easy for prospective customers to enquire.

## Website pages

- `index.html` — homepage, family-owned business positioning, service overview and FAQs
- `cape-town-experiences.html` — tourism and Cape Town experiences
- `moving-services.html` — moving and furniture transport enquiries
- `catering-services.html` — catering enquiries
- `event-services.html` — event services and décor
- `digital-services.html` — website, social media and business marketing support
- `tutoring-services.html` — English tutoring and learning support
- `cleaning-services.html` — home, deep and move-related cleaning
- `babysitting-services.html` — babysitting and childcare enquiries
- `request.html` — customer enquiry form that prepares a WhatsApp message
- `privacy.html` — privacy notice
- `style.css` — shared site styles
- `favicon.svg` — site favicon

## Enquiry behaviour

The website is static. The enquiry form prepares a message for WhatsApp; it does not submit to a database or send automatically. The visitor must review the prepared message and press **Send** in WhatsApp. If WhatsApp does not open automatically, the form provides a fallback link.

## Search visibility

- Each main service has its own indexable landing page with a unique title, description and canonical URL.
- `sitemap.xml` lists the public homepage, service pages, enquiry page and privacy notice.
- `robots.txt` allows crawling and points search engines to the sitemap.
- Dedicated pages should contain useful, accurate information and be kept aligned with services Pequlieer can currently deliver.

## Deployment and checks

The site is static and can be hosted on GitHub Pages, Netlify, Cloudflare Pages or another static host. After changes are committed, allow the configured host time to deploy and verify the live site on desktop and mobile.

The sitemap should be submitted in Google Search Console. Request indexing for the homepage and priority service pages, then monitor indexing, search impressions, clicks and enquiries.

## Operational reminders

- Keep the public privacy notice aligned with the actual data-handling process.
- Confirm service scope, availability, price and responsibilities before accepting a booking.
- Do not advertise services that Pequlieer cannot currently fulfil.
- A static WhatsApp form does not provide a central enquiry log. If enquiry volume grows, consider a secure form service or backend with appropriate privacy and security controls.
