/* Pixel da Meta. Purchase é enviado somente pela Cakto (evita duplicidade). */
(function () {
  var cfg = window.P21 || {};
  function track(n, d) { if (window.fbq) fbq('track', n, d); }
  if (cfg.pixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    // No quiz, desliga a coleta automática de cliques para não enviar respostas à Meta
    if (/quiz/.test(location.pathname)) fbq('set', 'autoConfig', false, cfg.pixelId);
    fbq('init', cfg.pixelId); track('PageView');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.dataset.page, product = { content_name: page === 'upsell' ? 'Parede 21 Fase 2' : 'Parede 21', currency: 'BRL', value: page === 'upsell' ? 47 : 67 };
    if (page === 'sales' || page === 'upsell') track('ViewContent', product);
    if (!cfg.checkout) return;
    // Repassa UTMs e identificadores de clique ao checkout
    var url = new URL(cfg.checkout);
    new URLSearchParams(location.search).forEach(function (v, k) { if (/^(utm_|fbclid|src|sck)/.test(k)) url.searchParams.set(k, v); });
    document.querySelectorAll('a[data-checkout]').forEach(function (a) {
      a.href = url.toString();
      // O InitiateCheckout é disparado pelo checkout da Cakto; aqui registramos só o clique.
      a.addEventListener('click', function () { if (window.fbq) fbq('trackCustom', 'CliqueCheckout', product); });
    });
  });
})();
