/**
 * Contact form for static hosting.
 * - If SITE_CONFIG.contactForm.endpoint is set → POST (FormData) to that form service.
 * - Otherwise → compose the inquiry and open WhatsApp with the text pre-filled.
 * Without JS, the form falls back to its HTML action (the endpoint, or the WhatsApp page).
 */
import { track } from './tracking.js';

export function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-form-status]');
  const cfg = window.SITE_CONFIG || {};
  const endpoint = cfg.contactForm && cfg.contactForm.endpoint;

  const say = (msg, ok) => {
    status.textContent = msg;
    status.className = `mt-4 rounded-xl p-3 font-bold ${ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('company_website')) return; // honeypot filled → bot

    track('form_submit', { service: data.get('service') || '' });

    if (endpoint) {
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say('تم استلام طلبك، وسنتواصل معك قريبًا.', true);
      } catch (_) {
        say('تعذّر الإرسال الآن. يمكنك التواصل معنا مباشرة عبر واتساب أو الاتصال.', false);
      }
      return;
    }

    const lines = [
      'طلب تسعيرة نقل عفش',
      `الاسم: ${data.get('name')}`,
      `الجوال: ${data.get('phone')}`,
      `الخدمة: ${data.get('service')}`,
      `من: ${data.get('from')}`,
      `إلى: ${data.get('to')}`,
      data.get('date') ? `التاريخ المفضل: ${data.get('date')}` : '',
      data.get('details') ? `تفاصيل: ${data.get('details')}` : '',
    ].filter(Boolean);
    const wa = (cfg.business && cfg.business.whatsapp) || '';
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    say('فُتحت محادثة واتساب برسالة جاهزة. أرسلها لإتمام الطلب.', true);
  });
}
