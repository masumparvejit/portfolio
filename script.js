const SKILLS = [
  ['IT Infrastructure & Network', ['LAN/WAN','Wi-Fi','VPN','MikroTik','Cisco CCNA','UniFi (VLAN, STP)','Ubiquiti radio links','DNS & DHCP','Multi-site networking','PoE switching','Structured cabling']],
  ['Servers & Virtualization', ['Proxmox VE (HA clusters, auto-failover)','Linux (Ubuntu, RedHat)','Windows Server','TrueNAS','Samba','NAS & backup servers','Zimbra','Proxmox Mail Gateway','MS 365 Admin']],
  ['Security & Governance', ['FortiGate firewall (NSE4 trained)','Endpoint protection','Active Directory','Backup & disaster recovery','Certbot (SSL/TLS)','Ethical Hacking Fundamentals','ISMS','IT SOPs & compliance']],
  ['Facilities Systems', ['IP & analog CCTV/NVR','IP PBX (VoIP, Asterisk)','Biometric access control','Central UPS (40KVA & 3KVA)','Meeting-room AV']],
  ['IT Operations', ['L1/L2 helpdesk','Ticket management','Onboarding / offboarding','IT asset inventory','Vendor & ISP coordination','IT procurement','ERPNext support','Team leadership']],
  ['Web & Internal Tools', ['HTML5','Tailwind CSS','JavaScript','Real-time log dashboards']]
];

// TODO: add `img: 'images/your-screenshot.png'` to any project to show a screenshot in its modal
const PROJECTS = [
  { title:'Proxmox HA Cluster & Backup Platform', cat:'Infrastructure',
    desc:'High-availability virtualization for production workloads, with automated backups and disaster recovery.',
    points:['Proxmox VE HA clusters with auto-failover','Linux production environments for Frappe and ERPNext','Daily automated backups with offsite retention','Data center design for Tritech Building Services Ltd.'],
    tags:['Proxmox VE','Linux','Backup','ERPNext'] },
  { title:'Samba full_audit Real-Time Monitoring Dashboard', cat:'Internal Tools',
    desc:'A custom dashboard that tracks file activity across network shares in real time, so IT can see who changed what and when.',
    points:['Tracks copy, paste, cut, create, rename and delete actions','Maps IP addresses to users and departments','Built on Samba full_audit logs'],
    tags:['Samba','Linux','JavaScript','Logging'] },
  { title:'Toten 9U Server Rack & Multi-Floor Network Deployment', cat:'Networking',
    desc:'Structured cabling and rack architecture for Spicerra Central Kitchen and Vistanex Holdings Ltd.',
    points:['D-Link 24-port patch panels','BDCOM S2528-P PoE switch and Cudy FS1018PS1 PoE+ switch','Cudy WR3000 Wi-Fi 6 mesh routers across floors'],
    tags:['Structured Cabling','PoE','Wi-Fi 6','Rack'] },
  { title:'Corporate Office & Retail IT / CCTV Rollouts', cat:'Infrastructure',
    desc:'End-to-end IT, network and surveillance deployments for Tritech and its sister concerns.',
    points:['Tritech Building Services Ltd.: IP CCTV and multi-site store networking','Vistanex Holding Ltd.: full office IT setup with LAN, IP-PBX, CCTV and Dish line','R4S Solution Ltd.: full office IT setup with backup server','Spicerra Food Craft Ltd.: full-scale workplace IT setup (ongoing)','Fashion Step Ltd.: analog to digital CCTV and Ubiquiti office-to-store radio link','Billah Resources Ltd.: MikroTik router and CCTV'],
    tags:['Networking','CCTV','NVR','Deployment'] },
  { title:'Biometric Attendance & Access Control Dashboard', cat:'Internal Tools',
    desc:'A single-page HTML/Tailwind prototype for viewing employee attendance logs and monitoring access devices.',
    points:['Employee attendance log view','Access device status monitoring','Single file, no backend needed for the prototype'],
    tags:['HTML5','Tailwind CSS','JavaScript'] },
  { title:'Custom Bank Cheque Printing Utility', cat:'Internal Tools',
    desc:'A browser-based printer for 9 cm × 19 cm cheques, designed for accurate alignment on pre-printed stock.',
    points:['Drag-and-drop field alignment','Date spacing controls','Presets for 5 banks'],
    tags:['JavaScript','Print CSS','Browser-based'] }
];

const $ = (s, r=document) => r.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// Skills
$('#skillGrid').innerHTML = SKILLS.map(([t, items]) => `<div class="skill-row"><dt>${esc(t)}</dt><dd>${items.map(esc).join(', ')}</dd></div>`).join('');

// Projects + filter
const grid = $('#projectGrid');
function renderProjects(f='all') {
  grid.innerHTML = PROJECTS.map((p, i) => ({p, i})).filter(({p}) => f==='all' || p.cat===f).map(({p, i}) =>
    `<button class="proj-card" data-i="${i}" aria-haspopup="dialog">
      <span class="proj-vis">${p.img ? `<img src="${p.img}" alt="">` : `<b>${esc(p.tags[0])} / ${esc(p.cat)}</b>`}</span>
      <span class="p-6 flex flex-col flex-1">
        <span class="font-semibold text-lg">${esc(p.title)}</span>
        <span class="muted text-sm mt-2 flex-1 leading-relaxed">${esc(p.desc)}</span>
        <span class="mt-4 flex flex-wrap gap-2">${p.tags.map(t=>`<span class="pill">${esc(t)}</span>`).join('')}</span>
      </span>
    </button>`).join('');
}
renderProjects();
document.querySelectorAll('.filter-btn').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(x => x.setAttribute('aria-pressed', x===b));
  renderProjects(b.dataset.f);
}));

// Modal
const modal = $('#modal'); let lastFocus;
function openModal(i) {
  const p = PROJECTS[i]; lastFocus = document.activeElement;
  $('#mCat').textContent = p.cat; $('#mTitle').textContent = p.title; $('#mDesc').textContent = p.desc;
  $('#mPoints').innerHTML = p.points.map(x=>`<li>${esc(x)}</li>`).join('');
  $('#mTags').innerHTML = p.tags.map(t=>`<span class="pill">${esc(t)}</span>`).join('');
  const img = $('#mImg'); if (p.img) { img.src = p.img; img.alt = p.title + ' screenshot'; img.classList.remove('hidden'); } else img.classList.add('hidden');
  modal.classList.remove('hidden'); modal.classList.add('flex'); document.body.style.overflow = 'hidden'; $('#mClose').focus();
}
function closeModal() { modal.classList.add('hidden'); modal.classList.remove('flex'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
grid.addEventListener('click', e => { const c = e.target.closest('[data-i]'); if (c) openModal(+c.dataset.i); });
$('#mClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal(); });

// Theme
$('#themeBtn').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

// Mobile menu
const mb = $('#menuBtn'), mm = $('#mobileMenu');
mb.addEventListener('click', () => { const open = mm.classList.toggle('hidden') === false; mb.setAttribute('aria-expanded', open); });
mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mm.classList.add('hidden'); mb.setAttribute('aria-expanded', false); }));

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact form
// TODO: for Formspree, set FORMSPREE_URL to https://formspree.io/f/yourFormId. Leave empty to use the mailto fallback.
const FORMSPREE_URL = '';
const MAIL_TO = 'masumparvej.bubt@gmail.com'; // TODO: your real email
const form = $('#contactForm'), status = $('#formStatus');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form)); const err = {};
  if (!d.name.trim()) err.name = 'Enter your name.';
  if (d.subject.trim().length < 3) err.subject = 'Enter a subject, at least 3 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) err.email = 'Enter a valid email address, like name@example.com.';
  if (d.message.trim().length < 10) err.message = 'Write at least 10 characters.';
  form.querySelectorAll('[data-e]').forEach(p => p.textContent = err[p.dataset.e] || '');
  status.textContent = ''; if (Object.keys(err).length) return;
  if (FORMSPREE_URL) {
    try {
      const r = await fetch(FORMSPREE_URL, { method:'POST', headers:{'Accept':'application/json'}, body:new FormData(form) });
      if (!r.ok) throw 0;
      status.className = 'text-sm gr'; status.textContent = 'Message sent. I will reply by email.'; form.reset();
    } catch { status.className = 'text-sm text-red-400'; status.textContent = 'Message not sent. Check your connection and try again.'; }
  } else {
    location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(d.subject + ' (from ' + d.name + ')')}&body=${encodeURIComponent(d.message + '\n\n' + d.name + ' (' + d.email + ')')}`;
    status.className = 'text-sm gr'; status.textContent = 'Opening your email app to send the message.';
  }
});

// Hero typing effect
(function () {
  const n = $('#typeName'), r = $('#typeRole'), caret = $('#caret');
  const NAME = 'Md Masum Parvej', ROLE_A = 'System', ROLE_B = 'Network Engineer';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    n.textContent = NAME; r.innerHTML = ROLE_A + '<span class="bar"></span>' + ROLE_B; return;
  }
  let i = 0;
  (function typeName() {
    n.textContent = NAME.slice(0, ++i);
    if (i < NAME.length) setTimeout(typeName, 95);
    else setTimeout(typeRole, 350);
  })();
  function typeRole() {
    const full = ROLE_A + '|' + ROLE_B; let j = 0;
    (function step() {
      j++; const t = full.slice(0, j);
      r.innerHTML = t.replace('|', '<span class="bar"></span>');
      if (j < full.length) setTimeout(step, 55);
    })();
  }
})();

// Custom cursor (dot + trailing ring), mouse devices only
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dot = $('#curDot'), ring = $('#curRing'); let x = 0, y = 0, rx = 0, ry = 0, on = false;
  addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    if (!on) { on = true; rx = x; ry = y; document.body.classList.add('has-cursor'); dot.style.opacity = ring.style.opacity = 1; }
    dot.style.transform = `translate(${x}px,${y}px)`;
    ring.classList.toggle('big', !!e.target.closest('a,button,[data-i]'));
  });
  document.addEventListener('mouseleave', () => { dot.style.opacity = ring.style.opacity = 0; });
  document.addEventListener('mouseenter', () => { if (on) dot.style.opacity = ring.style.opacity = 1; });
  (function loop() { rx += (x - rx) * .16; ry += (y - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
})();
$('#yr').textContent = new Date().getFullYear();
