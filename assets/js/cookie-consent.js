(function () {
  'use strict';

  var answered = false;
  try { answered = !!localStorage.getItem('cookieConsent'); } catch (_) {}
  if (answered) return;

  var privacyHref = 'privacy.html';

  // Inject scoped styles so this script works on every page without a shared stylesheet
  var style = document.createElement('style');
  style.textContent =
    '#cc-banner{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);z-index:9999;width:calc(100% - 48px);max-width:680px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,.18);padding:18px 22px;font-family:inherit;transition:opacity .4s ease,transform .4s ease;opacity:0;pointer-events:none}' +
    'body.dark #cc-banner{background:#161b2e;border-color:rgba(255,255,255,.09)}' +
    '#cc-banner.cc-show{opacity:1;transform:translateX(-50%) translateY(0);pointer-events:auto}' +
    '#cc-banner.cc-hide{opacity:0;transform:translateX(-50%) translateY(16px)}' +
    '#cc-inner{display:flex;align-items:center;gap:20px;flex-wrap:wrap}' +
    '#cc-inner p{flex:1;min-width:200px;margin:0;font-size:13.5px;color:#6b7280;line-height:1.6}' +
    'body.dark #cc-inner p{color:#94a3b8}' +
    '#cc-inner p a{color:#635bff;text-decoration:none}' +
    '#cc-inner p a:hover{text-decoration:underline}' +
    '#cc-actions{display:flex;gap:8px;flex-shrink:0}' +
    '#cc-accept,#cc-decline{padding:8px 18px;font-size:13px;font-family:inherit;font-weight:600;border-radius:8px;cursor:pointer;transition:background .15s,color .15s,border-color .15s}' +
    '#cc-accept{background:#635bff;color:#fff;border:none}' +
    '#cc-accept:hover{background:#4f46e5}' +
    '#cc-decline{background:transparent;border:1.5px solid #e5e7eb;color:#6b7280}' +
    'body.dark #cc-decline{border-color:rgba(255,255,255,.15);color:#94a3b8}' +
    '#cc-decline:hover{background:#f3f4f6;color:#374151}' +
    'body.dark #cc-decline:hover{background:rgba(255,255,255,.08);color:#e2e8f0}' +
    '@media(max-width:600px){#cc-banner{bottom:16px;width:calc(100% - 32px)}#cc-inner{flex-direction:column;align-items:stretch}#cc-actions{justify-content:flex-end}}';
  document.head.appendChild(style);

  // Build banner element
  var banner = document.createElement('div');
  banner.id = 'cc-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Cookie consent');
  banner.innerHTML =
    '<div id="cc-inner">' +
      '<p>We use cookies to improve your experience and analyse site traffic. See our <a href="' + privacyHref + '">Privacy Statement</a>.</p>' +
      '<div id="cc-actions">' +
        '<button id="cc-accept" type="button">Accept</button>' +
        '<button id="cc-decline" type="button">Decline</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(banner);

  // Slide in after a short delay so it doesn't fight with page load
  setTimeout(function () {
    banner.classList.add('cc-show');
  }, 1200);

  function dismiss(choice) {
    try { localStorage.setItem('cookieConsent', choice); } catch (_) {}
    banner.classList.remove('cc-show');
    banner.classList.add('cc-hide');
    setTimeout(function () {
      if (banner.parentNode) banner.parentNode.removeChild(banner);
      if (style.parentNode) style.parentNode.removeChild(style);
    }, 400);
  }

  document.getElementById('cc-accept').addEventListener('click', function () { dismiss('accepted'); });
  document.getElementById('cc-decline').addEventListener('click', function () { dismiss('declined'); });
})();
