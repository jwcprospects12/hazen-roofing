(function () {
  var KEY = 'hazen_cookie_consent';
  function getConsent() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  var banner = document.getElementById('cookie');
  var wa = document.getElementById('wa');
  if (banner) {
    var settings = banner.querySelector('.cookie-set');
    var setBtn = banner.querySelector('[data-ck="settings"]');
    var an = document.getElementById('ck-analytics');
    var mk = document.getElementById('ck-marketing');
    var show = function (withSettings) {
      var c = getConsent();
      an.checked = !!(c && c.analytics);
      mk.checked = !!(c && c.marketing);
      settings.hidden = !withSettings;
      setBtn.setAttribute('aria-expanded', String(!!withSettings));
      banner.hidden = false;
      if (wa) wa.hidden = true;
    };
    var hide = function () { banner.hidden = true; if (wa) wa.hidden = false; };
    var apply = function (a, m) {
      try { localStorage.setItem(KEY, JSON.stringify({ analytics: a, marketing: m, date: new Date().toISOString() })); } catch (e) {}
      var ad = m ? 'granted' : 'denied';
      gtag('consent', 'update', { analytics_storage: a ? 'granted' : 'denied', ad_storage: ad, ad_user_data: ad, ad_personalization: ad });
      window.dataLayer.push({ event: 'cookie_consent_update', consent_analytics: a, consent_marketing: m });
      hide();
    };
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ck]');
      if (!b) return;
      var t = b.getAttribute('data-ck');
      if (t === 'accept') apply(true, true);
      else if (t === 'reject') apply(false, false);
      else if (t === 'save') apply(an.checked, mk.checked);
      else if (t === 'settings') { settings.hidden = !settings.hidden; b.setAttribute('aria-expanded', String(!settings.hidden)); }
    });
    document.querySelectorAll('[data-cookie-settings]').forEach(function (el) {
      el.addEventListener('click', function () { show(true); });
    });
    if (!getConsent()) show(false);
  }

  var dds = document.querySelectorAll('.has-dd');
  function closeAll() {
    dds.forEach(function (li) { li.classList.remove('open'); li.querySelector('button.top').setAttribute('aria-expanded', 'false'); });
  }
  dds.forEach(function (li) {
    var b = li.querySelector('button.top');
    b.addEventListener('click', function () {
      var willOpen = !li.classList.contains('open');
      closeAll();
      if (willOpen) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
    li.addEventListener('mouseleave', function () { li.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-dd')) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  var mps = document.querySelectorAll('[data-mp]');
  function closeMps() { mps.forEach(function (o) { o.setAttribute('aria-expanded', 'false'); document.getElementById('mp-' + o.getAttribute('data-mp')).hidden = true; }); }
  mps.forEach(function (b) {
    b.addEventListener('click', function () {
      var panel = document.getElementById('mp-' + b.getAttribute('data-mp'));
      var willOpen = panel.hidden;
      closeMps();
      if (willOpen) { panel.hidden = false; b.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMps(); });

  document.querySelectorAll('form.qform').forEach(function (f) {
    f.addEventListener('submit', function () {
      window.dataLayer.push({ event: 'quote_form_submit', form_page: location.pathname });
    });
  });
})();
