/**
 * Conversion tracking + consent.
 * - IDs come from window.SITE_CONFIG (generated from site.config.js at build time).
 * - Nothing is loaded when no ID is configured.
 * - When requireConsent is true, GTM/GA4 load only after the visitor accepts.
 * - Events pushed to dataLayer: phone_click, whatsapp_click, cta_click, form_submit.
 *   Create matching triggers in GTM (see README → "Analytics & conversions").
 */
const CONSENT_KEY = 'analytics-consent';

window.dataLayer = window.dataLayer || [];

export function track(event, params = {}) {
  window.dataLayer.push({ event, page_path: location.pathname, ...params });
}

function loadScript(src) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadAnalytics(cfg) {
  if (window.__analyticsLoaded) return;
  window.__analyticsLoaded = true;
  if (cfg.gtmId) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(cfg.gtmId)}`);
  } else if (cfg.ga4Id) {
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', cfg.ga4Id);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.ga4Id)}`);
  }
}

function consentBanner(cfg) {
  const bar = document.createElement('div');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'إشعار ملفات تعريف الارتباط');
  bar.className = 'fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-2xl lg:bottom-6';
  bar.innerHTML = '<p class="leading-7">نستخدم أدوات قياس الزيارات لتحسين الموقع بعد موافقتك فقط. <a class="font-bold text-brand-600 underline" href="/privacy-policy/">سياسة الخصوصية</a></p>'
    + '<div class="mt-3 flex gap-2"><button type="button" class="btn-primary !min-h-[40px] !py-1.5" data-consent="yes">موافق</button>'
    + '<button type="button" class="btn-ghost !min-h-[40px] !py-1.5" data-consent="no">رفض</button></div>';
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    const yes = b.dataset.consent === 'yes';
    try { localStorage.setItem(CONSENT_KEY, yes ? 'granted' : 'denied'); } catch (_) { /* storage blocked */ }
    bar.remove();
    if (yes) loadAnalytics(cfg);
  });
  document.body.appendChild(bar);
}

export function initTracking() {
  const cfg = (window.SITE_CONFIG && window.SITE_CONFIG.tracking) || {};

  // Click events — delegated, so they work for every phone/WhatsApp/CTA link on the page.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-track]');
    if (!a) return;
    const type = a.dataset.track;
    const map = { phone: 'phone_click', whatsapp: 'whatsapp_click', cta: 'cta_click' };
    if (map[type]) track(map[type], { link_text: (a.textContent || '').trim().slice(0, 60) });
  });

  if (!cfg.gtmId && !cfg.ga4Id) return; // nothing configured → load nothing
  let consent = null;
  try { consent = localStorage.getItem(CONSENT_KEY); } catch (_) { /* ignore */ }
  if (!cfg.requireConsent || consent === 'granted') loadAnalytics(cfg);
  else if (consent !== 'denied') consentBanner(cfg);
}
