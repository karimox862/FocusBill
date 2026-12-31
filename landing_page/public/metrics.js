(() => {
  const id = 'G-FRJ14N0RSD', key = 'fb-analytics-v1';
  // Per-browser opt-out for internal testing. Never infer internal users from geography.
  const testing = 'fb-exclude-internal-v1';
  try {
    if (location.hash === '#fb-test-on') localStorage.setItem(testing,'1');
    if (location.hash === '#fb-test-off') localStorage.removeItem(testing);
    if (localStorage.getItem(testing) === '1') {
      window['ga-disable-'+id] = true;
      const badge = document.createElement('button');
      badge.textContent = 'Test browser · Analytics off';
      badge.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:9999;background:#061638;color:#8effdb;padding:10px;border-radius:10px';
      badge.title = 'Resume your previous analytics preference';
      badge.onclick = () => {localStorage.removeItem(testing); location.replace(location.pathname + location.search);};
      document.body.append(badge);
      return;
    }
  } catch { return; }
  if (!['www.focusbill.me','focusbill.me'].includes(location.hostname) || /[.]preview[.]chatgpt[.]site$|[.]vercel[.]app$/.test((document.referrer.split('/')[2]||''))) return;
  let choice;
  try { choice = localStorage.getItem(key); } catch { return; }
  const panel = document.createElement('aside');
  panel.setAttribute('aria-label', 'Website analytics');
  panel.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:9999;max-width:min(390px,94vw);box-sizing:border-box;background:white;color:#0a0d24;border:1px solid #dde1ed;border-radius:16px;font:15px/1.45 system-ui;box-shadow:0 6px 28px #0003';
  document.body.append(panel);
  function button(label, action, small=false) {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'cursor:pointer;border:0;border-radius:12px;background:#eef3ff;color:#001391;width:auto;margin:3px;font:bold '+(small?12:15)+'px system-ui;padding:'+(small?'6px':'12px 18px');
    b.textContent = label;
    b.onclick = action;
    panel.append(b);
  }
  function change(value) {
    localStorage.setItem(key,value);
    if (value === 'no' && choice === 'yes') {
      window['ga-disable-'+id] = true;
      for (const c of document.cookie.split(';')) {
        const name = c.trim().split('=')[0];
        if (/^_ga(_|$)/.test(name)) for (const domain of ['', '; Domain=focusbill.me']) document.cookie = name+'=; Max-Age=0; Path=/'+domain;
      }
      location.reload();
      return;
    }
    if (value === 'yes' && choice !== 'yes') start();
    choice = value;
    compact();
  }
  function compact() {
    panel.replaceChildren();
    panel.style.padding = '0';
    button('Analytics settings', openPanel, true);
  }
  function openPanel() {
    panel.style.padding = '16px';
    panel.innerHTML = 'Allow Google Analytics cookies to measure visits, tool use and Chrome Store clicks? We keep your amounts private. <a style="color:#001391;text-decoration:underline" href="/privacy-policy">Privacy policy</a><br>';
    button('Decline',()=>change('no'));
    button('Allow',()=>change('yes'));
  }
  function start() {
    window.dataLayer = window.dataLayer || [];
    function tag() { window.dataLayer.push(arguments); }
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    const params = new URLSearchParams(location.search);
    // Only forward recognized campaign labels. Never send arbitrary query values.
    const source = params.get('utm_source');
    const name = params.get('utm_campaign');
    const content = params.get('utm_content');
    const campaign = {};
    const social = ["one_quick_change","dec26_gpt-63-astra-freelance-billing","dec26_year-end-unbilled-work","dec26_invoice-partial-payment","dec26_bill-ai-code-review","dec26_freelance-rate-increase-letter","dec26_retainer-invoice-overage","dec26_freelance-income-plan-2027"];
    if ((['linkedin','pinterest'].includes(source) && social.includes(name)) ||
        (source === 'pinterest' && ['freelance_pricing','billing_guides'].includes(name)) ||
        (source === 'linkedin' && name === 'billing_guides')) {
      Object.assign(campaign,{campaign_source:source,campaign_medium:'organic_social',campaign_name:name});
      if (name === 'freelance_pricing' && /^reel_[1-5]$/.test(content)) campaign.campaign_content = content;
    } else if (source === 'producthunt' || params.get('ref') === 'producthunt') {
      Object.assign(campaign,{campaign_source:'producthunt',campaign_medium:'referral',campaign_name:'launch'});
    } else if (source === 'chatgpt.com' || (source === 'chatgpt' && !params.has('utm_medium'))) {
      Object.assign(campaign,{campaign_source:'chatgpt.com',campaign_medium:'referral'});
    }
    tag('config',id,{...campaign,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:7776000,cookie_update:false,page_location:location.origin+location.pathname});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
    document.addEventListener('click', e=>{
      const link = e.target.closest('a');
      if(link?.origin===location.origin){
        if(/^\/(blog|pulse)\//.test(location.pathname)&&/^\/(tools\/|invoice-generator|billable-hours)/.test(link.pathname)) tag('event','article_to_tool',{source_path:location.pathname});
        if(link.pathname.startsWith('/downloads/'))tag('event','resource_download',{resource:link.pathname});
      }
      if (link?.hostname === 'chromewebstore.google.com' && link.pathname.split('/').includes('glplibjdioejcpplfcighonmllnmhall')) tag('event','chrome_store_click',{source_path:location.pathname});
    },true);
    // Only record completed tool actions. Never forward invoice or session values.
    // Hydration may finish before this script loads. Only count with prior consent.
    if (choice === 'yes' && performance.getEntriesByName('invoice_hours_imported','mark').length)
      tag('event','invoice_hours_imported',{source_path:location.pathname});
    for (const event of ['result_copied','excel_export','csv_export','invoice_hours_imported','invoice_pdf_created','focus_round_started','focus_round_completed']) {
      window.addEventListener(event,()=>tag('event',event,{source_path:location.pathname}));
    }
    const measured = new WeakSet();
    document.addEventListener('change',e=>{
      const calculator = e.target.closest('[data-billing-calculator]');
      if (calculator && !measured.has(calculator) && calculator.dataset.valid === 'true' &&
          e.target.matches('input:valid,textarea:valid,select:valid')) {
        measured.add(calculator);
        tag('event','calculator_use',{source_path:location.pathname});
      }
      if (location.pathname === '/freelancers' && e.target.matches('#estimate input:valid')) tag('event','calculator_use',{source_path:location.pathname});
      if (e.target.matches('form input:valid') && location.pathname === '/billable-hours-calculator.html') tag('event','calculator_use');
    },true);
  }
  if (choice === 'yes') start();
  if (choice) compact(); else openPanel();
})();
