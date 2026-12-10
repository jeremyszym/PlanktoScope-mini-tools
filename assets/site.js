/* Footer shared by every PlanktoScope mini tool page.
 * Needs assets/i18n.js. Redrawn when the language changes. */
(function(){
  'use strict';
  if(!window.I18N) return;
  const T = I18N.t;
  const LINKS = [
    { key: 'site.docs',   href: 'https://planktoscope.github.io/PlanktoScope/' },
    { key: 'site.source', href: 'https://github.com/jeremyszym/PlanktoScope-mini-tools' }
  ];

  let footer = null;
  function build(){
    if(!footer){
      footer = document.createElement('div');
      footer.className = 'site-footer';
      footer.setAttribute('role', 'contentinfo');
      document.body.appendChild(footer);
    }
    const inner = document.createElement('div');
    inner.className = 'site-footer-in';

    const name = document.createElement('span');
    name.className = 'nom';
    name.append('PlanktoScope mini tools · ' + T('site.madeBy') + ' ');
    const fs = document.createElement('a');
    fs.href = 'https://www.fairscope.com';
    fs.target = '_blank'; fs.rel = 'noopener';
    fs.textContent = 'FairScope';
    name.appendChild(fs);
    inner.appendChild(name);

    LINKS.forEach(l => {
      const a = document.createElement('a');
      a.href = l.href; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = T(l.key);
      inner.appendChild(a);
    });
    footer.replaceChildren(inner);
  }

  build();
  document.addEventListener('langchange', build);
})();
