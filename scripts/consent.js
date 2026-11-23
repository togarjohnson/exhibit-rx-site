/* Exhibit RX cookie consent.
   Google Analytics loads only after the visitor clicks "Accept all".
   The gtag() stub below queues events so existing calls never break. */
(function () {
  var GA_ID = 'G-JRV4RDNP2F';
  var KEY = 'erx-consent'; // 'granted' | 'denied'

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded) return;
    gaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  function injectStyles() {
    if (document.getElementById('erx-cc-style')) return;
    var css =
      '.erx-cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#01283B;color:#fff;border-radius:16px;padding:18px 20px;box-shadow:0 18px 50px rgba(0,0,0,.3);font-family:"Source Sans 3",Arial,sans-serif;font-size:15px;line-height:1.5}' +
      '.erx-cc p{margin:0 0 14px;color:#D6E0E5}' +
      '.erx-cc a{color:#00A298;font-weight:700}' +
      '.erx-cc-btns{display:flex;gap:10px;flex-wrap:wrap}' +
      '.erx-cc button{flex:1;min-width:150px;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:14px;padding:12px 16px;border-radius:999px;cursor:pointer;border:2px solid #fff;background:transparent;color:#fff}' +
      '.erx-cc button.erx-cc-ok{background:#fff;color:#01283B}' +
      '.erx-cc button:focus-visible{outline:3px solid #00A298;outline-offset:2px}' +
      '@media print{.erx-cc{display:none}}';
    var st = document.createElement('style');
    st.id = 'erx-cc-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function hide() { var b = document.getElementById('erx-cc'); if (b) b.remove(); }

  function show() {
    hide();
    injectStyles();
    var b = document.createElement('div');
    b.id = 'erx-cc';
    b.className = 'erx-cc';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-live', 'polite');
    b.setAttribute('aria-label', 'Cookie choices');
    b.innerHTML =
      '<p>We use essential cookies to run this site and, with your permission, analytics cookies to see what’s working. <a href="/privacy#cookies">Privacy Policy</a></p>' +
      '<div class="erx-cc-btns">' +
      '<button type="button" class="erx-cc-no">Reject non-essential</button>' +
      '<button type="button" class="erx-cc-ok">Accept all</button>' +
      '</div>';
    document.body.appendChild(b);
    b.querySelector('.erx-cc-ok').addEventListener('click', function () { save('granted'); hide(); loadGA(); });
    b.querySelector('.erx-cc-no').addEventListener('click', function () { save('denied'); hide(); });
  }

  // Footer "Cookie settings" link reopens the banner.
  window.erxCookieSettings = function (e) { if (e) e.preventDefault(); show(); };

  var choice = read();
  if (choice === 'granted') {
    loadGA();
  } else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
    else show();
  }
})();
