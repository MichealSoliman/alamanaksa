/**
 * ============================================================================
 *  SITE CONFIGURATION — the single place for business facts and tracking IDs.
 * ============================================================================
 *
 *  Any value that starts with "TODO" is a PLACEHOLDER. While placeholders exist:
 *   - the build prints a warning for each one,
 *   - placeholder values are NEVER written into structured data (JSON-LD),
 *   - `npm run audit` reports them as launch blockers.
 *
 *  Do not fill these with guesses. Only real, verifiable business details.
 *  After editing: `npm run check` (rebuild + audit), then upload dist/.
 */
module.exports = {
  // Final production origin, https, no trailing slash. Decide www vs non-www once.
  siteUrl: 'https://alamanaksa.com', // final domain (non-www); www and http are 301-redirected here

  business: {
    name: 'شركة الأمانة لنقل العفش بالرياض',
    shortName: 'الأمانة لنقل العفش',
    nameEn: 'Al Amanah Furniture Moving Riyadh',

    // Saudi mobile in international format, digits only after +, e.g. +9665XXXXXXXX
    phone: '+966553943789', // 0553943789
    // WhatsApp number in international format WITHOUT "+" or spaces, e.g. 9665XXXXXXXX
    whatsapp: '966553943789', // 0553943789
    email: null, // no business email yet (owner, 2026-12-09) — the email line is hidden; set a real address to show it

    // Only fill if the business has a real premises customers can visit or that appears on
    // its Google Business Profile. Leave as null for a service-area business.
    address: null, // e.g. { street: '...', district: '...', city: 'الرياض', postalCode: '...', country: 'SA' }

    // Commercial Registration number — shown in the footer only when provided.
    commercialRegistration: null, // none (owner, 2026-12-23) — line hidden; the site does not rely on it

    // Real working hours, e.g. 'يوميًا من 8 صباحًا حتى 10 مساءً'. null = hidden.
    hours: 'نعمل 24 ساعة على مدار اليوم', // owner, 2026-12-20

    // Real profiles only (Google Business Profile, Instagram, X, Snapchat, TikTok ...).
    sameAs: [],

    // Does the business really operate a storage facility? Controls wording on the storage page.
    hasOwnStorage: true, // owner confirmed 2026-12-09: own warehouse (location/size not published) // true | false | null (unknown → neutral wording + launch blocker)
  },

  tracking: {
    // Leave empty until real IDs exist. Nothing loads when these are empty.
    gtmId: '', // e.g. GTM-XXXXXXX
    ga4Id: '', // e.g. G-XXXXXXXXXX — only used if gtmId is empty
    // Content of the google-site-verification meta tag (or verify by DNS instead).
    googleSiteVerification: '',
    // Ask for consent before loading analytics (recommended under Saudi PDPL).
    requireConsent: true,
  },

  contactForm: {
    // Static hosting has no backend. Options (see README → "Contact form"):
    //  - '' (default): the form opens WhatsApp with the inquiry pre-filled.
    //  - a form-service endpoint URL (Formspree, Getform, Basin...) that accepts POST.
    endpoint: '',
  },

  // Date the current content was written/last genuinely revised (used for sitemap lastmod
  // when a page does not set its own `updated`). Change ONLY when content really changes.
  contentDate: '2026-12-08', // first publication (used as article publish date)
  modifiedDate: '2026-12-20', // last real content change (sitemap lastmod)
};
