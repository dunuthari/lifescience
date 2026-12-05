/* LAUGFS Life Sciences — prototype site script
   Renders shared header/footer, menus, reveal motion, product catalogue and form flows.
   In the WordPress build these become theme templates and server-side form handlers. */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- SVG sprite ---------- */
  const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="mark" viewBox="55 8 447 567"><path fill="#04A6E1" d="M290 55a42 42 0 0 1 84 0v161a42 42 0 0 0 42 42h39a41 41 0 0 1 0 82H330a40 40 0 0 1-40-40z"/><path fill="#7FBC03" transform="rotate(180 278.5 291.5)" d="M290 55a42 42 0 0 1 84 0v161a42 42 0 0 0 42 42h39a41 41 0 0 1 0 82H330a40 40 0 0 1-40-40z"/></symbol>
  <symbol id="arrow" viewBox="0 0 16 16"><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></symbol>
  <symbol id="arrow-l" viewBox="0 0 16 16"><path d="M14.5 8h-12M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></symbol>
  <symbol id="arrow-dl" viewBox="0 0 16 16"><path d="M8 1.5v10M3.5 7.5 8 12l4.5-4.5M2 14.5h12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></symbol>
  <symbol id="chev" viewBox="0 0 12 12"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3c3.5 4.4 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.6 6-11z" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><path d="M6 3h12v13l-3 3H9l-3-3zM10 19v2.5h4V19M9 8h6M9 11h4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.5 4 5.5v6c0 4.8 3.4 8.4 8 10 4.6-1.6 8-5.2 8-10v-6zM8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-factory" viewBox="0 0 24 24"><path d="M2.5 21V10l5 3V10l5 3V10l5 3V3.5h4V21zM2.5 21h19M7 17h2M12 17h2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-flask" viewBox="0 0 24 24"><path d="M9 2.5h6M10 2.5v6L4 20.5h16l-6-12v-6M7 15h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3 2 20.5h20zM12 9.5v5M12 17v.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-box" viewBox="0 0 24 24"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-doc" viewBox="0 0 24 24"><path d="M5 2.5h10l4 4v15H5zM15 2.5v4h4M8.5 11h7M8.5 14.5h7M8.5 18h4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-chat" viewBox="0 0 24 24"><path d="M3 4h18v12H9l-6 4.5zM7.5 9h9M7.5 12h5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 5l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><path d="M10.5 3.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM15.5 15.5l5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16zM4 20l9-9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21.5s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M3.5 16v4.5h17V16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-water" viewBox="0 0 24 24"><path d="M3 9c2 0 2-1.5 4.5-1.5S9.5 9 12 9s2-1.5 4.5-1.5S19 9 21 9M3 14c2 0 2-1.5 4.5-1.5S9.5 14 12 14s2-1.5 4.5-1.5S19 14 21 14M3 19c2 0 2-1.5 4.5-1.5S9.5 19 12 19s2-1.5 4.5-1.5S19 19 21 19" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4-3-6-4-10-1.5 2-2 3.5-2 5-1-1-1.5-2-1.5-3.5C8 8.5 5.5 11 5.5 15a6.5 6.5 0 0 0 6.5 6.5z" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M3 3h18v18H3zM7.5 12l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></symbol>
  <symbol id="i-truck" viewBox="0 0 24 24"><path d="M2.5 5h12v11h-12zM14.5 9H19l2.5 3.5V16h-7M6.5 19a2 2 0 1 0 0-.1M17.5 19a2 2 0 1 0 0-.1" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><path d="M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM3.5 21c1-4 4.4-6 8.5-6s7.5 2 8.5 6" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-cog" viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="art-bag" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M34 10h52v70L74 96H46L34 80z"/><path d="M40 16h40v60L70 88H50L40 76z"/><path d="M46 22h28v50l-8 10H54l-8-10z"/><path d="M52 96v14h7V96M61 96v14h7V96"/><path d="M52 40h16M52 48h16M52 56h10"/></g></symbol>
  <symbol id="art-squares" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><rect x="10" y="10" width="100" height="100"/><rect x="22" y="22" width="76" height="76"/><rect x="34" y="34" width="52" height="52"/><rect x="46" y="46" width="28" height="28"/><path d="M52 60l6 6 10-12"/></g></symbol>
  <symbol id="art-lines" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M20 10v100M32 10v100M44 10c0 40 6 60 0 100M56 10c4 40 10 60 0 100M68 10c8 40 14 60 0 100M80 10c12 40 18 60 0 100M92 10c16 40 22 60 4 100"/></g></symbol>
  <symbol id="art-drop" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M60 8c20 26 36 46 36 66a36 36 0 0 1-72 0C24 54 40 34 60 8z"/><path d="M60 26c14 18 26 34 26 48a26 26 0 0 1-52 0c0-14 12-30 26-48z"/><path d="M60 44c8 10 16 20 16 30a16 16 0 0 1-32 0c0-10 8-20 16-30z"/></g></symbol>
  <symbol id="art-flask" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M44 10h32M50 10v34L18 104h84L70 44V10"/><path d="M56 10v36L30 98h60L64 46V10"/><path d="M34 80h52"/><circle cx="54" cy="88" r="3"/><circle cx="68" cy="82" r="2"/></g></symbol>
  <symbol id="art-grid" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M10 30h100M10 60h100M10 90h100M30 10v100M60 10v100M90 10v100"/><rect x="60" y="30" width="30" height="30"/><path d="M66 45l6 6 12-14"/></g></symbol>
  <symbol id="art-leaf" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M16 104C16 52 48 16 104 16c0 56-36 88-88 88z"/><path d="M28 92C28 58 52 30 92 28c-2 40-28 64-64 64z"/><path d="M16 104 72 48"/></g></symbol>
  <symbol id="art-people" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="42" cy="38" r="14"/><circle cx="80" cy="44" r="11"/><path d="M14 100c2-22 14-34 28-34s26 12 28 34M60 100c2-18 10-28 20-28s18 10 20 28"/></g></symbol>
  <symbol id="chev2" viewBox="0 0 12 12"><path d="M2.5 2.5 6 6l3.5-3.5M2.5 6.5 6 10l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol>
  <symbol id="art-rings" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="38"/><circle cx="60" cy="60" r="26"/><circle cx="60" cy="60" r="14"/><circle cx="60" cy="60" r="4"/></g></symbol>
  <symbol id="art-chevrons" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M14 14l34 46-34 46M28 14l34 46-34 46M42 14l34 46-34 46M56 14l34 46-34 46M70 14l34 46-34 46"/><path d="M14 14v92M104 14v92" stroke-dasharray="2 6"/></g></symbol>
  <symbol id="art-stack" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M60 14l46 18-46 18-46-18z"/><path d="M14 46l46 18 46-18M14 60l46 18 46-18M14 74l46 18 46-18"/><path d="M14 32v42M106 32v42"/></g></symbol>
  <symbol id="art-burst" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M60 8v32M60 80v32M8 60h32M80 60h32M23 23l23 23M74 74l23 23M97 23 74 46M46 74 23 97M40 13l10 30M70 77l10 30M13 80l30-10M77 50l30-10M80 13 70 43M50 77l-10 30M107 80 77 70M43 50 13 40"/></g></symbol>
  <symbol id="art-target" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><rect x="12" y="12" width="96" height="96"/><circle cx="60" cy="60" r="40"/><circle cx="60" cy="60" r="28"/><circle cx="60" cy="60" r="16"/><path d="M12 30h10M98 30h10M12 90h10M98 90h10M30 12v10M90 12v10M30 98v10M90 98v10"/></g></symbol>
  <symbol id="art-orbit" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><ellipse cx="60" cy="60" rx="50" ry="20"/><ellipse cx="60" cy="60" rx="50" ry="20" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="50" ry="20" transform="rotate(120 60 60)"/><circle cx="60" cy="60" r="6"/></g></symbol>
  <symbol id="art-infinity" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><path d="M60 60c-10-14-20-22-32-22a22 22 0 0 0 0 44c12 0 22-8 32-22s20-22 32-22a22 22 0 0 1 0 44c-12 0-22-8-32-22z"/><path d="M60 60c-8-9-16-14-30-14a14 14 0 0 0 0 28c14 0 22-5 30-14s16-14 30-14a14 14 0 0 1 0 28c-14 0-22-5-30-14z"/></g></symbol>
  <symbol id="art-coil" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.25"><ellipse cx="60" cy="24" rx="44" ry="10"/><ellipse cx="60" cy="42" rx="44" ry="10"/><ellipse cx="60" cy="60" rx="44" ry="10"/><ellipse cx="60" cy="78" rx="44" ry="10"/><ellipse cx="60" cy="96" rx="44" ry="10"/></g></symbol>
  </defs></svg>`;

  /* ---------- Navigation model ---------- */
  const NAV = [
    { label: 'About', href: 'about.html', intro: 'Part of LAUGFS Holdings, built to strengthen Sri Lanka’s healthcare independence.',
      cols: [['Who we are', [['Company overview', 'about.html#overview'], ['Vision, mission & values', 'about.html#vision'], ['Our history', 'about.html#history']]],
             ['People', [['Leadership team', 'about.html#leadership'], ['Why LAUGFS Life Sciences', 'about.html#why'], ['Careers', 'careers.html']]],
             ['Responsibility', [['Sustainability & ESG', 'sustainability.html'], ['News & insights', 'news.html']]]] },
    { label: 'Manufacturing', href: 'manufacturing.html', intro: 'Precision, sterility and scale at our Koggala facility.',
      cols: [['Facility', [['Koggala facility', 'manufacturing.html#facility'], ['Manufacturing process', 'manufacturing.html#process'], ['Facility tour', 'manufacturing.html#tour']]],
             ['Technology', [['Form-Fill-Seal (FFS)', 'manufacturing.html#ffs'], ['Eurocap Multiport', 'manufacturing.html#eurocap'], ['Automation systems', 'manufacturing.html#automation']]],
             ['Capability', [['Capacity', 'manufacturing.html#capacity'], ['Quality testing labs', 'manufacturing.html#labs'], ['Research & development', 'manufacturing.html#rnd']]]] },
    { label: 'Products', href: 'products.html', intro: 'Large volume parenteral solutions in non-PVC polypropylene bags.',
      cols: [['Portfolio', [['All products', 'products.html'], ['Saline', 'products.html#cat=Saline'], ['Dextrose', 'products.html#cat=Dextrose']]],
             ['Categories', [['Electrolytes', 'products.html#cat=Electrolytes'], ['Ringer Lactate', 'products.html#cat=Ringer%20Lactate'], ['Critical care', 'products.html#cat=Critical%20care']]],
             ['Information', [['Package inserts', 'downloads.html#product'], ['Medical information', 'healthcare-professionals.html#request'], ['Supply enquiry', 'contact.html']]]] },
    { label: 'Quality', href: 'quality.html', intro: 'WHO-GMP and NMRA requirements, applied at every step.',
      cols: [['Quality assurance', [['Our commitment', 'quality.html#commitment'], ['Quality management system', 'quality.html#qms'], ['Quality control laboratory', 'quality.html#qc']]],
             ['Compliance', [['Certifications', 'quality.html#certs'], ['Regulatory affairs', 'quality.html#regulatory'], ['Standards we follow', 'quality.html#standards']]],
             ['Safety', [['Drug safety & pharmacovigilance', 'drug-safety.html'], ['Report a complaint', 'report-complaint.html'], ['Download centre', 'downloads.html']]]] },
    { label: 'Healthcare Professionals', href: 'healthcare-professionals.html', intro: 'Information and support for the clinicians who depend on our products.',
      cols: [['Support', [['Medical information centre', 'healthcare-professionals.html#medinfo'], ['Medical information request', 'healthcare-professionals.html#request']]],
             ['Resources', [['Clinical resources', 'healthcare-professionals.html#resources'], ['Product literature', 'downloads.html#product'], ['FAQs', 'healthcare-professionals.html#faq']]],
             ['Report', [['Report a side effect', 'drug-safety.html#report'], ['Report a product complaint', 'report-complaint.html']]]] },
    { label: 'News', href: 'news.html' },
    { label: 'Careers', href: 'careers.html' }
  ];
  const page = document.body.dataset.page || '';
  const here = location.pathname.split('/').pop() || 'index.html';

  const btn = (label, href, cls = 'btn--primary', icon = 'arrow') =>
    `<a class="btn ${cls}" href="${href}"><span class="btn__label">${label}</span><span class="btn__icon"><svg><use href="#${icon}"/></svg><svg><use href="#${icon}"/></svg></span></a>`;
  window.LS = { btn, esc };

  const brand = `<a class="hd__brand" href="index.html" aria-label="LAUGFS Life Sciences home"><svg aria-hidden="true"><use href="#mark"/></svg><span class="wordmark"><b>LAUGFS</b><span>Life Sciences</span></span></a>`;
  const noBand = (k) => document.body.hasAttribute('data-no-' + k);

  const header = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="hd">
    ${brand}
    <nav class="hd__nav" aria-label="Main">${NAV.map((n, i) => `<div class="nav-item"><a href="${n.href}" ${n.href === here ? 'aria-current="page"' : ''} ${n.cols ? `data-mega="${i}" aria-expanded="false"` : ''}>${n.label}${n.cols ? '<svg class="chev" aria-hidden="true"><use href="#chev2"/></svg>' : ''}</a></div>`).join('')}</nav>
    <div class="hd__cta">${btn('Contact', 'contact.html', 'btn--primary btn--sm')}</div>
    <button class="burger" aria-label="Open menu" aria-expanded="false"><svg width="22" height="22"><use href="#i-menu"/></svg></button>
    ${NAV.map((n, i) => n.cols ? `<div class="mega" data-panel="${i}"><div class="mega__in">
      <div class="mega__intro"><span class="eyebrow">${n.label}</span><p class="t-small" style="color:var(--c-ink)">${n.intro}</p>${btn('Overview', n.href, 'btn--secondary btn--sm')}</div>
      ${n.cols.map(([h, links]) => `<div class="mega__col"><h4>${h}</h4>${links.map(([l, u]) => `<a href="${u}">${l}<svg width="14" height="14"><use href="#arrow"/></svg></a>`).join('')}</div>`).join('')}
    </div></div>` : '').join('')}
  </header>
  <div class="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent>
    <div class="mobile-nav__top">${brand.replace('hd__brand', 'hd__brand" style="border:0;padding:0')}<button class="btn-icon" data-close aria-label="Close menu"><svg width="20" height="20"><use href="#i-x"/></svg></button></div>
    ${NAV.map(n => n.cols ? `<details><summary>${n.label}<svg width="14" height="14"><use href="#chev"/></svg></summary><a href="${n.href}">Overview</a>${n.cols.flatMap(c => c[1]).map(([l, u]) => `<a href="${u}">${l}</a>`).join('')}</details>` : `<details><summary onclick="location.href='${n.href}'">${n.label}</summary></details>`).join('')}
    <div class="m-links"><span class="t-label">Report &amp; support</span><a class="link" href="drug-safety.html">Report a side effect</a><a class="link" href="report-complaint.html">Report a product complaint</a><a class="link" href="downloads.html">Download centre</a>${btn('Contact us', 'contact.html', 'btn--primary btn--wide')}</div>
  </div>`;

  /* closing sequence shared by every page (benchmark: certified → careers → contact → footer) */
  const chips = ['WHO-cGMP', 'NMRA COMPLIANT', 'BRITISH PHARMACOPOEIA', 'ICH Q-GUIDELINES', 'ISO · TBC', 'NON-PVC · DEHP-FREE'];
  const cert = `
  <section class="ctr" aria-labelledby="cert-h">
    <div class="wrap"><h2 class="h-l reveal" id="cert-h">Made to international standards</h2><p class="reveal">WHO Good Manufacturing Practice, NMRA requirements and British Pharmacopoeia specifications.</p></div>
    <div class="mq" aria-hidden="true"><div class="mq__track">${[...chips, ...chips, ...chips, ...chips].map(c => `<span class="mq__chip">${c}</span>`).join('')}</div></div>
  </section>`;
  const careers = `
  <section class="ctr grey" aria-labelledby="car-h">
    <div class="wrap"><span class="eyebrow">Careers</span><h2 class="h-l" id="car-h">Build your career with us</h2><p>Join the team making Sri Lanka’s IV fluids in Koggala.</p>${btn('Available positions', 'careers.html#vacancies')}</div>
  </section>`;
  const contact = `
  <section class="cb" id="enquiry" aria-labelledby="cb-h">
    <div class="cb__panel"><span class="eyebrow">Contact us</span><h2 id="cb-h">Ready to talk supply? Talk to LAUGFS Life Sciences.</h2>
      <div class="cb__mark" aria-hidden="true"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="176" fill="none" stroke="currentColor" stroke-width="26"/><svg x="64" y="30" width="272" height="340" viewBox="55 8 447 567"><path fill="currentColor" d="M290 55a42 42 0 0 1 84 0v161a42 42 0 0 0 42 42h39a41 41 0 0 1 0 82H330a40 40 0 0 1-40-40z"/><path fill="currentColor" transform="rotate(180 278.5 291.5)" d="M290 55a42 42 0 0 1 84 0v161a42 42 0 0 0 42 42h39a41 41 0 0 1 0 82H330a40 40 0 0 1-40-40z"/></svg></svg></div></div>
    <div class="cb__form"><form data-demo novalidate aria-label="Supply enquiry">
      <p class="lead">Hospitals, pharmacies, distributors and tenders. Get in touch and we’ll come back to you shortly.</p>
      <div data-hide-on-ok style="display:grid;gap:14px">
        <label class="fl"><input class="input" name="name" placeholder=" " required autocomplete="name" data-err="Enter your name."><span>Name</span></label>
        <label class="fl"><input class="input" name="org" placeholder=" " autocomplete="organization"><span>Hospital or organisation</span></label>
        <label class="fl"><input class="input" type="email" name="email" placeholder=" " required autocomplete="email" data-err="Enter an email address, e.g. name@hospital.lk"><span>Email address</span></label>
        <label class="fl"><input class="input" type="tel" name="phone" placeholder=" " autocomplete="tel"><span>Phone number</span></label>
        <label class="fl"><textarea class="textarea" name="msg" placeholder=" " required data-err="Tell us what you need."></textarea><span>Your message</span></label>
        <button class="btn btn--primary btn--wide" type="submit"><span class="btn__label">Submit</span><span class="btn__icon"><svg><use href="#arrow"/></svg><svg><use href="#arrow"/></svg></span></button>
      </div>
      <div class="notice notice--success" data-ok hidden tabindex="-1"><div><b>Thank you. Your enquiry has been received.</b>Prototype only: nothing was sent.</div></div>
    </form></div>
  </section>`;

  const quick = `
  <nav class="quick" aria-label="Quick access">
    <a href="drug-safety.html#report"><span class="quick__icon"><svg width="24" height="24"><use href="#i-alert"/></svg></span><span class="t-h4">Report a side effect</span></a>
    <a href="report-complaint.html"><span class="quick__icon"><svg width="24" height="24"><use href="#i-box"/></svg></span><span class="t-h4">Report a product complaint</span></a>
    <a href="healthcare-professionals.html#request"><span class="quick__icon"><svg width="24" height="24"><use href="#i-chat"/></svg></span><span class="t-h4">Medical information request</span></a>
    <a href="downloads.html"><span class="quick__icon"><svg width="24" height="24"><use href="#i-doc"/></svg></span><span class="t-h4">Download centre</span></a>
  </nav>`;

  const col = (t, links) => `<div class="ft__col"><span class="ft__tab">${t}</span><ul>${links.map(([l, u]) => `<li><a href="${u}">${l}</a></li>`).join('')}</ul></div>`;
  const footer = `
  <footer class="ft">
    <div class="ft__in">
      <div class="ft__brand"><a href="index.html"><svg width="24" height="31"><use href="#mark"/></svg><span class="wordmark"><b>LAUGFS</b><span>Life Sciences</span></span></a>
        <span class="endorse">A LAUGFS Holdings company</span>
        <span>© ${new Date().getFullYear()} LAUGFS Life Sciences (Pvt) Ltd. BOI EPZ, Koggala, Sri Lanka.</span>
        <span>This website does not give medical advice. In an emergency, contact your doctor or nearest hospital.</span></div>
      <div class="ft__legal"><a href="#">Privacy policy</a><a href="#">Cookie policy</a><a href="#">Terms &amp; conditions</a><a href="drug-safety.html">Pharmacovigilance policy</a></div>
      <div class="ft__cols">
        ${col('Company', [['About us', 'about.html'], ['Manufacturing', 'manufacturing.html'], ['Quality', 'quality.html'], ['Sustainability', 'sustainability.html'], ['News', 'news.html'], ['Careers', 'careers.html']])}
        ${col('Products', [['All products', 'products.html'], ['Saline', 'products.html#cat=Saline'], ['Dextrose', 'products.html#cat=Dextrose'], ['Package inserts', 'downloads.html#product']])}
        ${col('Professionals', [['Medical information', 'healthcare-professionals.html'], ['Scientific resources', 'healthcare-professionals.html#resources'], ['Regulatory documents', 'downloads.html#regulatory'], ['Certifications', 'quality.html#certs'], ['FAQs', 'healthcare-professionals.html#faq']])}
        ${col('Safety', [['Report a side effect', 'drug-safety.html#report'], ['Report a complaint', 'report-complaint.html'], ['Safety updates', 'drug-safety.html#safety-info']])}
        ${col('Connect', [['Contact', 'contact.html'], ['Supply enquiry', 'contact.html'], ['LinkedIn', '#']])}
      </div>
    </div>
  </footer>
  <span class="review-tag">Review build · TBC = awaiting confirmation · forms not sent</span>
  <nav class="report-bar" aria-label="Report a problem"><a href="drug-safety.html#report"><svg width="18" height="18"><use href="#i-alert"/></svg>Side effect</a><a href="report-complaint.html"><svg width="18" height="18"><use href="#i-box"/></svg>Complaint</a></nav>`;

  document.body.insertAdjacentHTML('afterbegin', sprite + header);
  const main = $('#main');
  main.insertAdjacentHTML('beforeend', (noBand('cert') ? '' : cert) + (noBand('careers') ? '' : careers) + (noBand('contact') ? '' : contact) + (noBand('quick') ? '' : quick));
  document.body.insertAdjacentHTML('beforeend', footer);

  /* ---------- Mega menu ---------- */
  const panels = $$('.mega');
  let closeT;
  const closeAll = () => { panels.forEach(p => p.classList.remove('is-open')); $$('[data-mega]').forEach(a => a.setAttribute('aria-expanded', 'false')); };
  $$('[data-mega]').forEach(a => {
    const p = $(`.mega[data-panel="${a.dataset.mega}"]`);
    const open = () => { clearTimeout(closeT); closeAll(); p.classList.add('is-open'); a.setAttribute('aria-expanded', 'true'); };
    a.addEventListener('mouseenter', open);
    a.addEventListener('focus', open);
    a.parentElement.addEventListener('mouseleave', () => { closeT = setTimeout(closeAll, 180); });
    p.addEventListener('mouseenter', () => clearTimeout(closeT));
    p.addEventListener('mouseleave', () => { closeT = setTimeout(closeAll, 180); });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); closeMobile(); } });

  /* ---------- Mobile menu ---------- */
  const mob = $('.mobile-nav'), burger = $('.burger');
  const closeMobile = () => { mob.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; window.LS.lenis && window.LS.lenis.start(); };
  burger.addEventListener('click', () => { window.LS.lenis && window.LS.lenis.stop(); mob.classList.add('is-open'); burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; $('[data-close]', mob).focus(); });
  $('[data-close]', mob).addEventListener('click', closeMobile);

  /* ---------- Smooth scrolling (Lenis, self-hosted; respects prefers-reduced-motion by default) ---------- */
  if (window.Lenis) {
    const lenis = new window.Lenis({ autoRaf: true, lerp: 0.09, smoothWheel: true });
    window.LS.lenis = lenis;
  }
  /* scroll to a number or an element; the sticky-header gap comes from CSS scroll-padding-top */
  window.LS.scrollTo = (target) => {
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const y = typeof target === 'number' ? target : Math.max(0, target.getBoundingClientRect().top + window.scrollY - pad);
    window.LS.lenis ? window.LS.lenis.scrollTo(y) : window.scrollTo({ top: y, behavior: 'smooth' });
  };
  /* same-page anchors: smooth, offset measured at click time so sticky bars never cover the target */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]'); if (!a || e.defaultPrevented) return;
    const url = new URL(a.href, location.href); if (url.pathname !== location.pathname || !url.hash || url.hash.includes('=')) return;
    const t = document.getElementById(decodeURIComponent(url.hash.slice(1))); if (!t) return;
    e.preventDefault(); history.pushState(null, '', url.hash); window.LS.scrollTo(t);
  });
  $$('.rl,.tabs,.subnav__in,.table-scroll').forEach(el => el.setAttribute('data-lenis-prevent-horizontal', ''));

  /* ---------- In-page navigation: highlight the section in view ---------- */
  const sub = $('.subnav');
  if (sub && 'IntersectionObserver' in window) {
    const links = $$('a[href^="#"]', sub), map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const seen = new Set();
    const so = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id));
      const first = links.find(a => seen.has(a.getAttribute('href').slice(1)));
      links.forEach(a => { const on = a === first; a.classList.toggle('is-active', on); on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); });
      if (first) { const r = first.parentElement; r.scrollLeft = first.offsetLeft - 24; }
    }, { rootMargin: '-140px 0px -55% 0px' });
    map.forEach((a, id) => { const t = document.getElementById(id); if (t) so.observe(t); });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('is-in'));

  /* ---------- Rail controls ---------- */
  $$('[data-rail]').forEach(ctrl => {
    const rail = document.getElementById(ctrl.dataset.rail);
    $$('button', ctrl).forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: (b.dataset.dir === 'next' ? 1 : -1) * rail.clientWidth * .5, behavior: 'smooth' })));
  });

  /* ---------- Tabs ---------- */
  $$('.tabs[data-tabs]').forEach(t => {
    const tabs = $$('[role=tab]', t);
    const show = tab => { tabs.forEach(x => { const on = x === tab; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; }); };
    tabs.forEach((x, i) => {
      x.addEventListener('click', () => show(x));
      x.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); show(n); } });
    });
  });

  /* ---------- Segmented + choice controls ---------- */
  $$('.segmented').forEach(s => s.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', s).forEach(x => x.setAttribute('aria-pressed', x === b));
    s.dataset.value = b.dataset.v; s.dispatchEvent(new Event('change', { bubbles: true }));
  }));
  $$('[data-choices]').forEach(g => g.addEventListener('change', () => $$('.choice', g).forEach(c => c.classList.toggle('is-selected', $('input', c).checked))));

  /* ---------- Simple form handling (prototype) ---------- */
  $$('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(f)) return;
    const ok = f.querySelector('[data-ok]'); if (ok) { ok.hidden = false; ok.focus(); }
    f.querySelectorAll('[data-hide-on-ok]').forEach(x => x.hidden = true);
  }));

  function validate(scope) {
    let first = null;
    $$('[required]', scope).forEach(el => {
      if (el.closest('[hidden]')) return;
      const field = el.closest('.field') || el.closest('.check') || el.parentElement;
      let msg = field.querySelector('.field__error');
      const bad = el.type === 'radio' ? !document.querySelector(`input[type=radio][name="${el.name}"]:checked`) : el.type === 'checkbox' ? !el.checked : el.type === 'email' ? !/^\S+@\S+\.\S+$/.test(el.value) : !String(el.value).trim();
      el.classList.toggle('is-error', bad);
      el.setAttribute('aria-invalid', bad);
      if (bad) {
        if (!msg) { msg = document.createElement('span'); msg.className = 'field__error'; field.appendChild(msg); }
        msg.innerHTML = `<svg width="14" height="14"><use href="#i-alert"/></svg>${esc(el.dataset.err || 'Please complete this field.')}`;
        first = first || el;
      } else if (msg) msg.remove();
    });
    $$('.segmented[data-required]', scope).forEach(s => {
      if (s.closest('[hidden]')) return;
      const field = s.closest('.field'); let msg = field.querySelector('.field__error');
      if (!s.dataset.value) { if (!msg) { msg = document.createElement('span'); msg.className = 'field__error'; field.appendChild(msg); } msg.innerHTML = '<svg width="14" height="14"><use href="#i-alert"/></svg>Please choose Yes or No.'; first = first || s.querySelector('button'); }
      else if (msg) msg.remove();
    });
    if (first) first.focus();
    return !first;
  }
  window.LS.validate = validate;
  $$('a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
})();

/* ---------- Product data (placeholder entries are flagged confirmed:false) ---------- */
window.PRODUCTS = [
  { id: 'sodium-chloride-0-9', name: 'Sodium Chloride Intravenous Infusion BP 0.9% w/v', short: 'Sodium Chloride 0.9% w/v', cat: 'Saline', packs: [100, 250, 500], confirmed: true,
    desc: 'Sterile sodium chloride solution for fluid and electrolyte replacement.',
    comp: [['Active ingredient', 'Sodium Chloride BP 0.9 g per 100 ml'], ['Sodium (Na⁺)', '154 mmol/L'], ['Chloride (Cl⁻)', '154 mmol/L'], ['Theoretical osmolarity', '308 mOsm/L'], ['Vehicle', 'Water for Injections']],
    ind: 'Fluid and electrolyte replacement, including the restoration of sodium chloride depletion and extracellular fluid volume. Full indications, dosage and contraindications as per the approved package insert.' },
  { id: 'glucose-5', name: 'Glucose Intravenous Infusion BP 5% w/v', short: 'Glucose 5% w/v', cat: 'Dextrose', packs: [500], confirmed: true,
    desc: 'Sterile dextrose solution providing fluid and a source of energy.',
    comp: [['Active ingredient', 'Glucose (anhydrous) 5 g per 100 ml, as glucose monohydrate'], ['Energy', 'Approx. 200 kcal/L'], ['Theoretical osmolarity', 'Approx. 278 mOsm/L'], ['Vehicle', 'Water for Injections']],
    ind: 'Source of carbohydrate calories and fluid replenishment. Full indications, dosage and contraindications as per the approved package insert.' },
  { id: 'glucose-10', short: 'Glucose 10% w/v', cat: 'Dextrose', packs: [500] },
  { id: 'sodium-chloride-glucose', short: 'Sodium Chloride 0.9% & Glucose 5%', cat: 'Dextrose', packs: [500] },
  { id: 'sodium-chloride-0-45', short: 'Sodium Chloride 0.45% w/v', cat: 'Saline', packs: [500] },
  { id: 'sodium-chloride-3', short: 'Sodium Chloride 3% w/v', cat: 'Saline', packs: [500] },
  { id: 'compound-sodium-lactate', short: 'Compound Sodium Lactate (Ringer Lactate)', cat: 'Ringer Lactate', packs: [500] },
  { id: 'ringers-solution', short: 'Ringer’s Solution', cat: 'Ringer Lactate', packs: [500] },
  { id: 'kcl-in-nacl', short: 'Potassium Chloride 0.3% in Sodium Chloride 0.9%', cat: 'Electrolytes', packs: [500] },
  { id: 'glucose-saline-0-45', short: 'Glucose 5% & Sodium Chloride 0.45%', cat: 'Electrolytes', packs: [500] },
  { id: 'mannitol-20', short: 'Mannitol 20% w/v', cat: 'Critical care', packs: [250, 500] },
  { id: 'metronidazole-0-5', short: 'Metronidazole 0.5% w/v', cat: 'Critical care', packs: [100] }
].map(p => ({ confirmed: false, name: p.short, desc: 'Pipeline product. Details to be confirmed.', ...p }));
