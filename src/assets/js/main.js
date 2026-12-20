/**
 * Entry point. Bundled + minified by esbuild into dist/assets/js/main.js.
 * The site works without JavaScript: navigation links, FAQ (<details>), phone and
 * WhatsApp links are plain HTML. JS only enhances.
 */
import { initNavigation } from './navigation.js';
import { initFaq } from './faq.js';
import { initTracking } from './tracking.js';
import { initContactForm } from './contact-form.js';
import { initReveal } from './reveal.js';

function ready(fn) {
  if (document.readyState !== 'loading') fn();
  else document.addEventListener('DOMContentLoaded', fn);
}

ready(() => {
  initNavigation();
  initFaq();
  initTracking();
  initContactForm();
  initReveal();
});
