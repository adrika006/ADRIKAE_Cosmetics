# ADRIKAÉ Cosmetics — Brand-Focused Skincare E-Commerce Storefront

## Project Overview
**ADRIKAÉ Cosmetics** is a responsive, brand-oriented e-commerce storefront designed for the **ShadowFox Frontend Developer Internship (Intermediate Level)**. Built with semantic HTML5, modern CSS3, and vanilla JavaScript, the storefront delivers an editorial skincare shopping experience—from product discovery and regulatory batch inspection to UPI QR checkout and real-time order tracking.

## Brand Theme & Visual Hierarchy
- **Aesthetic & Color System:** Crafted with a warm ivory canvas (`#fdf8f5`), dusty rose accents (`#c9647b`), soft blush surfaces (`#f7ebe8`), and deep espresso typography (`#2a1e22`) to evoke a clean, barrier-first botanical apothecary identity.
- **Typography:** Pairs high-contrast editorial serif headings (`Cormorant Garamond`) with clean geometric body text (`Plus Jakarta Sans`) to guide visual hierarchy across hero banners, product cards, and checkout flows.

## Key Features & User Journey
1. **Editorial Homepage & 3-Step Ritual:** Features a promotional announcement bar, hero showcase with trust indicators, a 3-step daily skincare ritual guide, and verified buyer highlights.
2. **Filterable Product Catalog:** Interactive category pills (*All Products*, *Serums*, *Moisturizers*, *Cleansers & Mists*) dynamically filter custom skincare formulations with skin-type tags and quick-add buttons.
3. **Interactive Product Detail Modal:** Clicking any product opens a detailed inspection view featuring:
   - Manufacturing Date (`MFD`), Expiry Date (`EXP`), Batch Code, and Period After Opening (`PAO`)
   - Full active ingredients list and usage instructions
   - Dynamic size selector (`30ml` vs. `50ml` with real-time price updates)
   - Verified customer reviews tailored to skin types
4. **Slide-Out Shopping Bag Drawer:** Tracks item quantities (`+`/`-`), calculates subtotals dynamically, and updates an interactive free-gift progress bar (`₹1,499` threshold for a complimentary Rose Quartz Gua Sha).
5. **Contact Checkout & Dynamic UPI QR Code:** Collects validated customer contact/delivery details and lets shoppers toggle between **UPI QR Scan** (dynamically generated for the exact cart total) and **Cash on Delivery (COD)**.
6. **Persistent Order Tracking & Cancellation (`localStorage`):** Saves confirmed orders with unique Order IDs (`#ADR-XXXX`), live status milestones (*Order Placed → Quality Packed → Dispatched Soon*), and a customer order cancellation flow with reason selection.

## Folder Structure
```text
adrikae-skincare/
├── index.html      # Semantic page layout, product detail modal, cart drawer & orders modal
├── style.css       # Custom CSS variables, Flexbox/Grid layouts, responsive media queries
├── script.js       # Product catalog data, filtering, cart state, UPI QR generation & order tracking
├── images/         # Custom product PNG imagery
└── README.md       # Design thinking, UX flow & frontend architecture documentation