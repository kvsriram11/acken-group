/* Shared chrome + helpers for every page. */
(function () {
  const PAGES = [
    ['index.html', 'Home'],
    ['research.html', 'Research'],
    ['people.html', 'People'],
    ['publications.html', 'Publications'],
    ['books.html', 'Books'],
    ['research-night.html', 'Research Night'],
    ['join.html', 'Join the Group'],
  ];
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const nav = document.getElementById('nav');
  if (nav) {
    nav.innerHTML = `
      <div class="util"><div class="wrap">
        <a href="https://www.pdx.edu/">Portland State University</a>
        <span class="dept">Maseeh College of Engineering &amp; Computer Science · Electrical &amp; Computer Engineering</span></div></div>
      <div class="masthead"><div class="wrap">
        <a class="brand" href="index.html"><span class="brand-name">Information Security &amp; Digital IC Testing<br>Research Group</span>
          <span class="brand-sub">Directed by Dr. John M. Acken</span></a>
        <button class="menu-btn" aria-expanded="false" aria-controls="nav-links">
          <svg width="18" height="18" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Menu</button>
      </div></div>
      <nav class="navbar" aria-label="Main"><div class="wrap"><ul class="nav-links" id="nav-links">${PAGES.map(([h, l]) =>
        `<li><a href="${h}"${h === here ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul></div></nav>`;
    const btn = nav.querySelector('.menu-btn'), list = nav.querySelector('.nav-links');
    btn.addEventListener('click', () => {
      const open = list.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && list.classList.contains('open')) { list.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.focus(); } });
  }

  const foot = document.getElementById('footer');
  if (foot) {
    foot.className = 'footer';
    foot.innerHTML = `<div class="wrap"><div class="footer-grid">
      <div><h4>Information Security &amp; Digital IC Testing Research Group</h4>
        <p style="max-width:44ch">Department of Electrical &amp; Computer Engineering<br>Maseeh College of Engineering &amp; Computer Science<br>Portland State University</p>
        <p>Fourth Avenue Building, 1900 SW 4th Ave, Portland, OR 97201</p>
        <p><a href="mailto:john.acken@pdx.edu">john.acken@pdx.edu</a></p></div>
      <div><h4>This Site</h4><ul>${PAGES.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
      <div><h4>Links</h4><ul>
        <li><a href="https://www.pdx.edu/engineering/profile/john-m-acken">Dr. Acken’s faculty profile</a></li>
        <li><a href="https://www.pdx.edu/electrical-computer-engineering/">PSU Electrical &amp; Computer Engineering</a></li>
        <li><a href="https://pdxscholar.library.pdx.edu/ece_fac/">PDXScholar</a></li></ul></div></div>
      <div class="legal"><span>© ${new Date().getFullYear()} Portland State University</span><span>Last updated December 2026</span></div></div>`;
  }
})();

/* ---------- Shared data ---------- */
window.TOPICS = {
  hwsec:   { label: 'Hardware Security', short: 'Hardware Security' },
  test:    { label: 'IC & Memristor Testing', short: 'IC Testing' },
  mem:     { label: 'Memristive & Emerging Computing', short: 'Emerging Computing' },
  trust:   { label: 'Trust, Grid & Network Security', short: 'Trust & Grid' },
  cloud:   { label: 'Cloud & Edge Security', short: 'Cloud & Edge' },
  sensors: { label: 'Sensor Systems', short: 'Sensors' },
  vlsi:    { label: 'VLSI, CAD & Architecture', short: 'VLSI & CAD' },
};

window.BOOKS = [
  { id: 'ml', title: 'Introduction to Machine Learning with Security', sub: 'Theory and Practice Using Python in the Cloud',
    authors: 'Pramod Gupta, Naresh K. Sehgal, John M. Acken', pub: 'Springer · Synthesis Lectures on Engineering, Science, and Technology', year: 2024,
    doi: 'https://doi.org/10.1007/978-3-031-59170-9', color: ['#5F810E'],
    blurb: 'Machine-learning foundations taught alongside the security questions they raise, with hands-on Python in the cloud. Chapters run from algorithms and deep learning through hardware-based AI, trust, LLM risks and MLOps.',
    toc: ['Machine Learning Concepts', 'Machine Learning Algorithms', 'Deep Learning and Cloud Computing', 'Cloud Computing Concepts', 'Information Security and Cloud Computing', 'Trust and Security in a Cloud Environment', 'Hardware Based AI and ML', 'Hardware Based Security', 'Practical Aspects in Machine Learning', 'Analytics in the Cloud', 'Healthcare in the Cloud: A Few Case Studies', 'Evolution and Risks of LLMs', 'Machine Learning Operations'] },
  { id: 'ccss', title: 'Cloud Computing with Security and Scalability', sub: 'Concepts and Practices',
    authors: 'Naresh K. Sehgal, Pramod Chandra P. Bhatt, John M. Acken', pub: 'Springer', year: 2022,
    doi: 'https://doi.org/10.1007/978-3-031-07242-0', color: ['#1A1A1A'],
    blurb: 'An expanded edition that adds scalability to the security-first treatment of cloud computing: workload characterization, monitoring, migration, billing, analytics, and case studies from healthcare and complex industries.',
    toc: ['Introduction', 'Foundations of Cloud Computing and Information Security', 'Cloud Computing Pyramid', 'Features of Private and Public Cloud', 'Cloud Workload Characterization', 'Cloud Management and Monitoring', 'Cloud Computing and Information Security', 'Migrating to Cloud', 'Migrating a Complex Industry to Cloud', 'Cost and Billing Practices in Cloud', 'Additional Security Considerations for Cloud', 'Analytics in the Cloud', 'Cloud Computing Scalability', 'Healthcare in the Cloud: Case Studies', 'Future Trends in Cloud Computing', 'A Quick Test of Your Cloud Fundamentals Grasp', 'Hands-On Project to Use Cloud Service Provider'] },
  { id: 'ccs', title: 'Cloud Computing with Security', sub: 'Concepts and Practices · 2nd edition',
    authors: 'Naresh K. Sehgal, Pramod Chandra P. Bhatt, John M. Acken', pub: 'Springer', year: 2020,
    doi: 'https://doi.org/10.1007/978-3-030-24612-9', color: ['#4E6B0B'],
    blurb: 'Cloud operating models examined through the lens of security, with new material on threat vectors and trust models, edge computing and IoT, and case studies on migrating real workloads.',
    toc: ['Introduction', 'Foundations of Cloud Computing and Information Security', 'Cloud Computing Pyramid', 'Features of Private and Public Cloud', 'Cloud Workload Characterization', 'Cloud Management and Monitoring', 'Cloud Computing and Information Security', 'Migrating to Cloud', 'Migrating a Complex Industry to Cloud', 'Cost and Billing Practices in Cloud', 'Additional Security Considerations for Cloud', 'Analytics in the Cloud', 'Future Trends in Cloud Computing', 'A Quick Test of Your Cloud Fundamentals Grasp', 'Hands-On Project to Use Cloud Service Provider'] },
  { id: 'hem', title: 'A Perspective on Holistic Engineering Management', sub: 'Learning, Adapting and Creating Value',
    authors: 'Robert J. Aslett, John M. Acken, Siva K. Yerramilli', pub: 'World Scientific · Series in R&D Management', year: 2020,
    doi: 'https://doi.org/10.1142/12043', color: ['#3D3D3D'],
    blurb: 'Engineering management viewed whole: how engineers and their organizations learn, adapt and create value — drawing on decades of industry practice.',
    toc: null },
];

/* ---------- Helpers ---------- */
window.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

window.renderPub = function (p, opts = {}) {
  const authors = p.a.map(n => /Acken/.test(n) ? `<b>${esc(n)}</b>` : esc(n)).join(', ');
  const title = p.doi ? `<a class="pub-title" href="${p.doi}">${esc(p.t)}</a>` : `<span class="pub-title">${esc(p.t)}</span>`;
  return `<li class="pub"><div class="pub-year">${opts.hideYear ? '' : p.y}</div><div>${title}
    <div class="pub-authors">${authors}</div>${p.v ? `<div class="pub-venue">${esc(p.v)}</div>` : ''}
    <div class="pub-tags"><span class="tag t">${TOPICS[p.k].short}</span></div></div></li>`;
};

window.cover = function (b, size) {
  return `<div class="cover" style="background:${b.color[0]}" aria-hidden="true">
    <b>${esc(b.title)}</b><i>${esc(b.authors.split(',').map(s => s.trim().split(' ').pop()).join(' · '))}</i></div>`;
};

/* Upcoming Wednesdays (local time). Research Night runs every Wednesday. */
window.nextWednesdays = function (n) {
  const out = [], d = new Date(); d.setHours(0, 0, 0, 0);
  const add = (3 - d.getDay() + 7) % 7; d.setDate(d.getDate() + add);
  for (let i = 0; i < n; i++) { out.push(new Date(d)); d.setDate(d.getDate() + 7); }
  return out;
};
window.fmtDate = (d, o) => d.toLocaleDateString('en-US', o || { month: 'short', day: 'numeric' });
