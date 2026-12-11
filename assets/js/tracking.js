(() => {
  'use strict';
  const hosts = new Set(['daftarunsera.id', 'www.daftarunsera.id']);
  const measurement = 'G-YM0Y7CDX3Z';
  const container = 'GTM-WQG8R8D4';
  const consentKey = 'unsera-analytics-consent-v1';
  const regions = new Set(['home','kenapa-daftar','program-studi','keunggulan','unsera-angka','pendaftaran','alur-voucher','beasiswa','blog','program-modal','article-modal']);
  const layer = window.dataLayer = window.dataLayer || [];
  const tag = function () { layer.push(arguments); };
  const production = hosts.has(location.hostname);
  let enabled = false, initialized = false;
  const consent = granted => ({analytics_storage: granted ? 'granted' : 'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
  const readConsent = () => { try { return localStorage.getItem(consentKey); } catch { return null; } };
  const saveConsent = value => { try { localStorage.setItem(consentKey,value); } catch {} };
  const loadScript = source => {
    const script = document.createElement('script'); script.async = true; script.src = source;
    document.head.append(script);
  };
  function enable() {
    if (initialized) return;
    initialized = true; enabled = true;
    window['ga-disable-' + measurement] = false;
    tag('consent','update',consent(true));
    tag('js',new Date());
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch {}
    tag('config',measurement,{page_location:location.origin + location.pathname,page_referrer:referrer,allow_google_signals:false,allow_ad_personalization_signals:false});
    loadScript('https://www.googletagmanager.com/gtag/js?id='+measurement);
    layer.push({'gtm.start':Date.now(),event:'gtm.js'});
    loadScript('https://www.googletagmanager.com/gtm.js?id='+container);
  }
  function classify(el) {
    const href = el.getAttribute('href');
    if (href) {
      if (href.startsWith('mailto:')) return ['email_click','email'];
      if (href.startsWith('tel:')) return ['phone_click','telephone'];
      let url;
      try { url = new URL(href,location.href); } catch { return null; }
      if (url.hostname === 'form.jotform.com' && url.pathname === '/262082798783069') return ['form_open_click','jotform_pmb'];
      if (url.hostname === 'wa.me') return ['whatsapp_click','whatsapp'];
      if (/(^|\.)(facebook\.com|instagram\.com|youtube\.com|tiktok\.com)$/.test(url.hostname)) return ['social_click',url.hostname.replace(/^www\./,'').split('.')[0]];
      if (href.startsWith('#')) return ['navigation_click',regions.has(url.hash.slice(1)) ? url.hash.slice(1) : 'section'];
      if (el.id === 'article-modal-url') return ['article_interaction','read_full'];
      return ['navigation_click','page_link'];
    }
    if (el.hasAttribute('data-copy-rek')) return ['bank_details_copy_click','copy'];
    if (el.matches('[data-tab-filter],[data-program-modal]')) return ['program_interaction',el.hasAttribute('data-tab-filter') ? 'tab' : 'details'];
    if (el.matches('.faq-trigger,#faq-toggle-all')) return ['faq_interaction',el.id === 'faq-toggle-all' ? 'toggle_all' : 'question'];
    if (el.hasAttribute('data-article-id')) return ['article_interaction','summary'];
    if (el.matches('[data-cam-mode],#toggle-3d-night,#toggle-3d-spin')) return ['campus_tour_interaction',el.hasAttribute('data-cam-mode') ? 'zone' : 'view_setting'];
    if (el.id === 'mobile-menu-btn') return ['navigation_click','menu'];
    if (el.hasAttribute('data-close-modal')) return ['button_click','close_dialog'];
    return ['button_click','other'];
  }
  function region(el) {
    if (el.closest('header')) return 'header';
    if (el.closest('footer')) return 'footer';
    const id = el.closest('section,[role="dialog"]')?.id;
    return regions.has(id) ? id : 'main';
  }
  if (production) {
    tag('consent','default',consent(false));
    const banner = document.getElementById('unsera-analytics-banner');
    const settings = document.getElementById('unsera-analytics-settings');
    const choice = readConsent();
    if (choice === 'yes') enable();
    if (!choice && banner) banner.hidden = false;
    settings?.removeAttribute('hidden');
    settings?.addEventListener('click',() => { if (banner) banner.hidden = false; });
    banner?.addEventListener('click',event => {
      const option = event.target.closest('[data-analytics-consent]')?.dataset.analyticsConsent;
      if (!['yes','no'].includes(option)) return;
      saveConsent(option);
      if (option === 'yes') {
        if (initialized && !enabled) window.location.reload();
        else enable();
      } else if (enabled) {
        enabled = false;
        window['ga-disable-' + measurement] = true;
        tag('consent','update',consent(false));
      }
      banner.hidden = true;
    });
  }
  document.addEventListener('click', event => {
    const el = event.target.closest?.('a[href],button,[role="button"],[role="tab"]');
    if (!el || el.disabled || el.closest('#unsera-analytics-banner') || el.id === 'unsera-analytics-settings') return;
    const item = classify(el);
    if (!item || (production && !enabled)) return;
    const [name,action] = item;
    const fields = {ui_action:action,ui_placement:region(el)};
    layer.push({event:name,...fields});
    if (production) tag('event',name,{...fields,send_to:measurement,page_location:location.origin + location.pathname,transport_type:'beacon'});
  },true);
})();
