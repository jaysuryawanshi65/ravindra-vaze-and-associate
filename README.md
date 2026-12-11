# Ravindra Vaze & Associates — Website Frontend

A responsive React + Vite + Tailwind CSS website built from the supplied company portfolio.

## Included sections
- Home / hero banner
- About the company and journey timeline
- Civil consultancy services
- Project portfolio overview
- Civil Industry Platform, professional network and the 30-group membership directory
- Redevelopment consultancy, 2026 document checklist and related technical services
- Meetings, events, professional activities and knowledge-sharing information
- Gallery with all 93 portfolio page images, pagination and lightbox
- Download of the original 93-page company portfolio PDF
- Contact section with a WhatsApp enquiry form
- Responsive navigation and footer

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/   Reusable page sections
  data/         Company details, services and milestones
  App.jsx       Page composition
  main.jsx      React entry point
  index.css     Global styles and Tailwind import
public/
  images/
    hero-building.jpg
    founder-portrait.jpg
    portfolio/  93 source portfolio page images
```

## Content notes

Company details and service names are based on the supplied Ravindra Vaze & Associates portfolio. The source portfolio states 1000+ professionals and 51+ completed projects. Its group count is inconsistent: some pages state 30 groups and other pages state 31; the detailed membership schedule on page 91 lists 30 groups. The website preserves this discrepancy transparently. The detailed schedule lists Group A as paid at ₹1,500/year and the other 29 groups as free, with free joining limited to one regular group. Confirm current figures, fees and contact details with the company before public launch.

The original 93-page source PDF is included at `public/portfolio.pdf` for download. The gallery includes page images from the complete portfolio. The PDF also contains photographs and supporting records that are represented in the gallery rather than duplicated as long text on the landing page.

The contact form opens a pre-filled WhatsApp message; it does not store submissions on a server. A backend or CRM integration would be needed for stored enquiries.

## Before launch
- Confirm all contact details and current statistics.
- Confirm image permissions and replace any portfolio visuals that should not be public.
- Add the final official logo if a separate vector/logo file is available.
- Configure domain, hosting, analytics and search metadata.
