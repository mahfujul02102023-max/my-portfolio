{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- publications (Scholar list of 18 Dec 2026, checked on Crossref) ---------- */
const PUBS = [
  {t:"Pretreatment Strategy for Blending OFMSW–Agricultural Residue for Fermentable Sugar Recovery: Synergies, Limitations, and Feasibility Perspective",
   au:"<b>Islam, M.M.</b>, Kumar, K., Cheng, M.-H., McDonald, A.G., Ding, L., Lin, Y., &amp; Tu, M.",
   v:"Bioresources and Bioproducts", d:"2(2), 9", y:2026, c:1, doi:"10.3390/bioresourbioprod2020009", type:"journal", th:"bio"},
  {t:"AI-Enabled Digitalization and Environmental Practices in Municipal Waste Management: Pathways to Climate Sustainability in Pakistan",
   au:"Iqbal, M.A., Sabir, A.M., Kumar, K., &amp; <b>Islam, M.M.</b>",
   v:"Environmental Management", d:"76(8), 264", y:2026, c:1, doi:"10.1007/s00267-026-02573-3", type:"journal", th:"pol"},
  {t:"Clean Air Act Compliance Issues with Implications for Renewable Energy Policy: A Comparative Study",
   au:"<b>Islam, M.M.</b>, Thompson, J., Kumar, K., Panhwar, I., &amp; Iqbal, M.A.",
   v:"Journal of International Environmental Application and Science", d:"21(1), 40–51", y:2026, c:0, doi:"", type:"journal", th:"pol"},
  {t:"Synergistic Biomass Blending: Acid-Assisted Hydrothermal Pretreatment of OFMSW and Corn Stover to Enhance Cellulosic Sugar Recovery",
   au:"<b>Islam, M.M.</b>, Cheng, M.-H., McDonald, A.G., Wu, S., Ding, L., &amp; Tu, M.",
   v:"ASABE Annual International Meeting", d:"oral presentation", y:2026, c:0, doi:"", type:"conf", th:"bio"},
  {t:"Pretreatment Strategies for Enhanced Fermentable Sugar Recovery from Composite Lignocellulosic Feedstocks",
   au:"<b>Islam, M.M.</b>, Kumar, K., Ding, L., &amp; Cheng, M.-H.",
   v:"AIChE Annual Meeting", d:"conference presentation", y:2025, c:0, doi:"", type:"conf", th:"bio"},
  {t:"Study on Physio-Mechanical Properties of Rice Husk Ash Polyester Resin Composite",
   au:"<b>Islam, M.M.</b>, Kabir, H., Gafur, M.A., Bhuiyan, M.M.R., Kabir, M.A., Qadir, M.R., &amp; Ahmed, F.",
   v:"International Letters of Chemistry, Physics and Astronomy", d:"53, 95–105", y:2015, c:23, doi:"10.56431/p-gcn6xn", type:"journal", th:"mat"},
  {t:"Photoluminescence in Analysis of Surface and Interfaces of Semiconductor Nanostructures",
   au:"<b>Islam, M.M.</b>",
   v:"International Letters of Chemistry, Physics and Astronomy", d:"57, 102–113", y:2015, c:3, doi:"10.56431/p-54259i", type:"journal", th:"mat"},
  {t:"Physical, Mechanical and Thermal Properties of Sand Reinforced Polyester Resin Composite",
   au:"<b>Islam, M.M.</b>, Kabir, M.A., Kabir, H., Ahmed, F., &amp; Gafur, M.A.",
   v:"International Letters of Chemistry, Physics and Astronomy", d:"56, 99–103", y:2015, c:2, doi:"10.56431/p-4orq1t", type:"journal", th:"mat"},
];
const THEMES = {bio:["Biomass pretreatment and sugar recovery","var(--accent)"], pol:["Environmental policy and waste management","#2a2a2a"], mat:["Composite materials and physics","#9a9a9a"]};

function pubStats(){
  const cites = PUBS.map(p=>p.c).sort((a,b)=>b-a);
  const total = cites.reduce((a,b)=>a+b,0);
  const h = cites.filter((c,i)=>c>=i+1).length;
  const first = PUBS.filter(p=>p.au.startsWith('<b>Islam')).length;
  $('#stats').innerHTML = [
    [PUBS.length,'research outputs',''],
    [PUBS.filter(p=>p.type==='journal').length,'journal articles',''],
    [total,'citations on Google Scholar',''],
    [first,'as first or sole author',''],
  ].map(([n,l,c])=>`<div class="stat ${c} reveal"><b data-count="${n}">0</b><span>${l}</span></div>`).join('');
  // citations per paper
  const max = Math.max(...PUBS.map(p=>p.c));
  const cited = PUBS.filter(p=>p.c>0).sort((a,b)=>b.c-a.c);
  $('#citebars').innerHTML = cited.map(p=>`<div class="cbar"><span class="lbl">${esc(p.t)}</span><div class="tr"><div class="fi" data-w="${(p.c/max*100).toFixed(1)}%"></div></div><b>${p.c}</b></div>`).join('')
    + `<p class="small" style="margin:6px 0 0">h-index ${h} and i10-index ${cites.filter(c=>c>=10).length}, worked out from these counts. The other ${PUBS.length-cited.length} outputs are from 2025–2026 and have no citations yet.</p>`;
  // per year
  const yrs = {}; PUBS.forEach(p=>yrs[p.y]=(yrs[p.y]||0)+1);
  const ym = Math.max(...Object.values(yrs));
  $('#years').innerHTML = Object.keys(yrs).sort().map(y=>`<div class="yr"><b>${yrs[y]}</b><div class="col" data-h="${yrs[y]/ym*100}%"></div><span>${y}</span></div>`).join('');
  // themes
  const tc = {}; PUBS.forEach(p=>tc[p.th]=(tc[p.th]||0)+1);
  $('#themes').innerHTML = Object.keys(THEMES).map((k,i)=>`<i style="width:${tc[k]/PUBS.length*100}%;background:${THEMES[k][1]};transition-delay:${i*.25}s"></i>`).join('');
  $('#themekey').innerHTML = Object.keys(THEMES).map(k=>`<span><i style="background:${THEMES[k][1]}"></i>${THEMES[k][0]} (${tc[k]})</span>`).join('');
}
function renderPubs(f='all'){
  const list = PUBS.filter(p=>f==='all'||p.type===f).sort((a,b)=>b.y-a.y||b.c-a.c);
  $('#publist').innerHTML = list.map(p=>`<li class="pub reveal">
    <div class="y">${p.y}</div>
    <div><h4>${esc(p.t)}</h4><div class="au">${p.au}</div>
    <div class="vn"><em>${esc(p.v)}</em>, ${esc(p.d)}</div>
    <div class="meta"><span class="tagp">${p.type==='journal'?'Journal article':'Conference'}</span><span class="tagp">${THEMES[p.th][0]}</span>${p.doi?`<a class="tagp doi" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">DOI ${esc(p.doi)}</a>`:''}</div></div>
    <div class="cites"><b>${p.c}</b><span>cited</span></div></li>`).join('');
  observeReveal($$('#publist .reveal'));
}

/* ---------- work-life photo slots: drop files into assets/photos with these names ---------- */
/* Photo story. To add a photo: put it in assets/photos/ and add a line to the right chapter. */
const DIM = {"paris-arc-de-triomphe.jpg":[1080,810],"aiche-boston-2025.jpg":[960,1280],"asabe-oral-talk.jpg":[889,994],"campus-road.jpg":[1200,675],"diu-campus.jpg":[960,720],"diu-colleagues.jpg":[960,720],"diu-office.jpg":[960,720],"family.jpg":[1000,750],"harvard-statue.jpg":[675,1200],"inl-desk-idaho-falls.jpg":[675,1200],"inl-sampling.jpg":[675,1200],"july-4-2026.jpg":[1050,1400],"mit-dome.jpg":[990,1200],"natural-resources-building.jpg":[1200,725],"potluck.jpg":[900,1200],"sylhet-friends.jpg":[1224,918],"ucb-colleagues.jpg":[1200,900],"ucb-students.jpg":[1081,742],"uidaho-idaho-falls-lab.jpg":[1400,933]};
const STORY = [
  {ch:"Bangladesh", t:"Where I learned and taught", shots:[
    {f:"family.jpg", b:"Where it all began", s:"My family, the people who started my story."},
    {f:"diu-colleagues.jpg", b:"Daffodil International University", s:"With a former colleague and younger friends from the university on a busy event day."},
    {f:"diu-office.jpg", b:"My office at DIU", s:"Eat, sleep, science, repeat. The desk where I planned my physics lectures."},
    {f:"diu-campus.jpg", b:"The green DIU campus", s:"The view over the campus field from my office floor."},
    {f:"ucb-colleagues.jpg", b:"Universal College Bangladesh", s:"With my former colleagues at Universal College Bangladesh."},
    {f:"ucb-students.jpg", b:"With my students", s:"A wonderful day with my students at Universal College Bangladesh."},
    {f:"sylhet-friends.jpg", b:"A trip to Sylhet", s:"With my best friends. Today three of us live in the USA and one in Canada."},
  ]},
  {ch:"France", t:"Research internship in Paris, 2013", shots:[
    {f:"paris-arc-de-triomphe.jpg", b:"Paris", s:"At the Arc de Triomphe."},
  ]},
  {ch:"United States", t:"The PhD years in Idaho", shots:[
    {f:"natural-resources-building.jpg", b:"My second home", s:"The College of Natural Resources at the University of Idaho, where my PhD journey began."},
    {f:"campus-road.jpg", b:"The road to campus", s:"I walk this road almost every day, and I fall for it a little more each time."},
    {f:"uidaho-idaho-falls-lab.jpg", b:"On the cover", s:"This lab photo became the cover image of the University of Idaho Idaho Falls Facebook page."},
    {f:"inl-sampling.jpg", b:"Collecting samples for INL", s:"Sorting campus waste into samples for my work with Idaho National Laboratory."},
    {f:"inl-desk-idaho-falls.jpg", b:"My desk in Idaho Falls", s:"Where I work with Idaho National Laboratory."},
    {f:"potluck.jpg", b:"Potluck with my professors and colleagues", s:"Good food and good company with my research community."},
    {f:"aiche-boston-2025.jpg", b:"AIChE Annual Meeting, Boston 2025", s:"I presented my poster here. It was the most memorable day of my life."},
    {f:"harvard-statue.jpg", b:"Harvard University", s:"A short visit to Harvard, beside the John Harvard statue."},
    {f:"mit-dome.jpg", b:"MIT", s:"A short visit to MIT and its Great Dome."},
    {f:"asabe-oral-talk.jpg", b:"Oral presentation at ASABE 2026", s:"Presenting my biomass blending research at the ASABE Annual International Meeting."},
    {f:"july-4-2026.jpg", b:"Independence Day 2026", s:"Celebrating the Fourth of July with the community."},
  ]},
];
function renderShots(){
  let n = 0;
  $('#gallery').innerHTML = STORY.map(c=>`<div class="chapter"><span class="chn">${String(++n).padStart(2,'0')}</span><div><b>${esc(c.ch)}</b><span>${esc(c.t)}</span></div></div>
    <div class="masonry">${c.shots.map(s=>`<figure class="shot" tabindex="0" role="button"><img alt="${esc(s.b)}" loading="lazy" src="assets/photos/${esc(s.f)}"${DIM[s.f]?` width="${DIM[s.f][0]}" height="${DIM[s.f][1]}"`:''}>
    <figcaption class="cap"><b>${esc(s.b)}</b><span>${esc(s.s)}</span></figcaption></figure>`).join('')}</div>`).join('');
  $$('#gallery img').forEach(img=>{
    const shot = img.closest('.shot');
    const done = ()=>shot.classList.add('has');
    if(img.complete && img.naturalWidth) done(); else img.onload = done;
    img.onerror = ()=>{ shot.style.display = 'none'; };
  });
  const lb = $('#lb'), lbi = $('#lbimg'), lbc = $('#lbcap');
  const open = fig=>{
    const im = fig.querySelector('img');
    lbi.src = im.src; lbi.alt = im.alt; lbc.innerHTML = fig.querySelector('.cap').innerHTML;
    lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbclose').focus();
  };
  const close = ()=>{ lb.hidden = true; lbi.removeAttribute('src'); document.body.style.overflow = ''; };
  $$('#gallery .shot').forEach(f=>{
    f.addEventListener('click', ()=>open(f));
    f.addEventListener('keydown', e=>{ if(e.key==='Enter') open(f); });
  });
  $('#lbclose').addEventListener('click', close);
  lb.addEventListener('click', e=>{ if(e.target===lb) close(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !lb.hidden) close(); });
}

/* ---------- reading shelf ---------- */
const PAL = {
  tagore:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  humayun:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  sarat:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  jibanananda:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  sofa:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  sunil:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  nazrul:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  other:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]],
  english:[["#2b2b2b","#0d0d0d"],["#4a4a4a","#1a1a1a"],["#1c1c1c","#000000"],["#5c5c5c","#262626"]]
};
const hash = s => [...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
function motif(n){
  const m = n%5;
  if(m===0) return '<circle cx="80" cy="42" r="34" fill="none" stroke="#fff"/><circle cx="80" cy="42" r="22" fill="none" stroke="#fff"/>';
  if(m===1) return Array.from({length:9},(_,i)=>`<line x1="0" y1="${62+i*9}" x2="100" y2="${50+i*9}" stroke="#fff" stroke-width=".8"/>`).join('');
  if(m===2) return [0,10,20].map(d=>`<path d="M0 ${116+d} Q25 ${100+d} 50 ${116+d} T100 ${116+d}" fill="none" stroke="#fff"/>`).join('');
  if(m===3) return '<rect x="58" y="12" width="32" height="32" fill="none" stroke="#fff" transform="rotate(12 74 28)"/><circle cx="20" cy="132" r="6" fill="#fff" opacity=".6"/>';
  return '<circle cx="50" cy="88" r="40" fill="#fff" opacity=".08"/><circle cx="50" cy="88" r="2" fill="#fff"/>';
}
const SHELF_FILTERS = [
  ["all","All"],["bn","Bangla"],["en","Sherlock Holmes"],["humayun","Humayun Ahmed"],["himu","Himu series"],["misir","Misir Ali series"],["tagore","Rabindranath Tagore"],["sarat","Sarat Chandra"],
  ["jibanananda","Jibanananda Das"],["sofa","Ahmed Sofa"],["sunil","Sunil Gangopadhyay"],["nazrul","Kazi Nazrul Islam"],["other","More Bangla classics"]
];
let shelfF='all', shelfQ='', shelfN=36;
function shelfList(){
  const q = shelfQ.toLowerCase();
  return (window.BOOKS||[]).filter(b=>(shelfF==='all'||b.lang===shelfF||b.k===shelfF||b.s===shelfF) &&
    (!q || [b.t,b.bn,b.a,b.abn].join(' ').toLowerCase().includes(q)));
}
function renderShelf(){
  const all = shelfList(), list = all.slice(0,shelfN);
  $('#bookcount').textContent = (window.BOOKS||[]).length;
  $('#books').innerHTML = list.map(b=>{
    const h = hash(b.t+b.a), pal = PAL[b.k][h%PAL[b.k].length];
    const title = b.lang==='bn' ? b.bn : b.t, author = b.lang==='bn' ? b.abn : b.a;
    if(b.img) return `<div class="book"><div class="cover photo"><img src="${b.img}" alt="Cover of ${esc(b.t)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('noimg');this.remove()"><div class="tt" lang="en">${esc(b.t)}</div></div>
      <div class="under"><b>${esc(b.t)}</b>${esc(b.a)}</div></div>`;
    return `<div class="book"><div class="cover ${b.lang}" style="background:${pal[0]}">
      <svg class="m" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">${motif(h)}</svg>
      ${b.s?`<div class="ser" lang="bn">${b.s==='himu'?'হিমু':'মিসির আলি'}</div>`:''}<div class="tt" lang="${b.lang}">${esc(title)}</div><div class="au" lang="${b.lang}">${esc(author)}</div></div>
      <div class="under"><b>${esc(b.t)}</b>${esc(b.a)}${b.s?(b.s==='himu'?' · Himu':' · Misir Ali'):''}</div></div>`;
  }).join('') || '<p>No book matches that search.</p>';
  const more = $('#moreBooks');
  more.hidden = all.length <= shelfN; more.style.display = more.hidden ? "none" : "";
  more.textContent = `Show more (${all.length-list.length} left)`;
  observeReveal($$('#books .book'), 'visible', 0.05);
}

/* ---------- observers ---------- */
const ro = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  const el = e.target;
  el.classList.add('visible','in');
  $$('[data-count]',el).forEach(countUp);
  $$('.fi',el).forEach(f=>f.style.width=f.dataset.w);
  $$('.col',el).forEach(c=>c.style.height=c.dataset.h);
  if(el.id==='themes') el.classList.add('go');
  if(el.dataset.width) el.style.width=el.dataset.width;
  ro.unobserve(el);
}),{threshold:.12});
function observeReveal(els){ els.forEach(el=>ro.observe(el)); }
function countUp(el){
  const n=+el.dataset.count; if(still){el.textContent=n;return}
  const t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

function start(){
  pubStats(); renderPubs(); renderShots(); if($('#books')) renderShelf();
  observeReveal($$('.reveal, .skill-bar-fill, #themes, .panel, .chapter'));

  // nav
  $('#burger').addEventListener('click',()=>$('#links').classList.toggle('open'));
  $$('#links a').forEach(a=>a.addEventListener('click',()=>$('#links').classList.remove('open')));
  const navObs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting) $$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));
  }),{rootMargin:'-45% 0px -50% 0px'});
  $$('main section[id]').forEach(s=>navObs.observe(s));

  // course toggles (education)
  $$('.course-toggle-btn').forEach(b=>b.addEventListener('click',()=>{
    b.classList.toggle('open'); b.nextElementSibling.classList.toggle('open');
  }));
  $$('.course-semester-header').forEach(h=>{
    h.setAttribute('role','button'); h.tabIndex=0;
    const tog=()=>h.parentElement.classList.toggle('open');
    h.addEventListener('click',tog); h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}});
  });

  // publication filter
  $$('#pubfilt .chip').forEach(c=>c.addEventListener('click',()=>{
    $$('#pubfilt .chip').forEach(x=>x.classList.toggle('on',x===c)); renderPubs(c.dataset.f);
  }));

  // research story: which step is in view
  const stage=$('#stage');
  if(stage){
  const stepObs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ stage.dataset.step=e.target.dataset.step; $$('.step').forEach(s=>s.classList.toggle('on',s===e.target)); }
  }),{rootMargin:'-40% 0px -45% 0px'});
  $$('.step').forEach(s=>stepObs.observe(s));
  }

  // tools overlay
  const ov=$('#overlay'), fr=$('#ovframe');
  $$('[data-tool]').forEach(b=>b.addEventListener('click',()=>{
    fr.src=b.dataset.tool; $('#ovtitle').textContent=b.dataset.name; $('#ovfull').href=b.dataset.tool;
    ov.classList.add('open'); document.body.style.overflow='hidden'; $('#ovclose').focus();
  }));
  const closeOv=()=>{ov.classList.remove('open');fr.src='about:blank';document.body.style.overflow=''};
  $('#ovclose').addEventListener('click',closeOv);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('open'))closeOv()});

  // reading shelf controls
  if($('#books')){
  $('#shelffilt').innerHTML = SHELF_FILTERS.map(([k,l],i)=>`<button class="chip${i?'':' on'}" data-k="${k}">${l}</button>`).join('');
  $$('#shelffilt .chip').forEach(c=>c.addEventListener('click',()=>{
    $$('#shelffilt .chip').forEach(x=>x.classList.toggle('on',x===c)); shelfF=c.dataset.k; shelfN=36; renderShelf();
  }));
  $('#booksearch')&&$('#booksearch').addEventListener('input',e=>{shelfQ=e.target.value.trim();shelfN=36;renderShelf()});
  $('#moreBooks')&&$('#moreBooks').addEventListener('click',()=>{shelfN+=36;renderShelf()});
  }

  // the one scroll-linked effect: a thin reading-progress line
  const bar=$('#progress'), nav=$('#nav');
  let ticking=false;
  const onScroll=()=>{
    ticking=false;
    const y=scrollY, H=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform=`scaleX(${H>0?Math.min(1,y/H):0})`;
    nav.classList.toggle('solid',y>8);
  };
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();

  // Markdown export hands over the whole shelf and publication list
  addEventListener('claude:export',e=>{
    e.detail.setRows('#books',(window.BOOKS||[]).map(b=>({Title:b.t,'Bangla title':b.bn||'',Author:b.a})));
    e.detail.setRows('#publist',PUBS.map(p=>({Year:p.y,Title:p.t,Venue:p.v+', '+p.d,Citations:p.c,DOI:p.doi?'https://doi.org/'+p.doi:''})));
  });
}
start();
}

// Show more for long lists (faculty-page style)
document.querySelectorAll('[data-more]').forEach(box=>{
  const n=+box.dataset.more, kids=[...box.children];
  if(kids.length<=n) return;
  kids.slice(n).forEach(k=>k.classList.add('is-extra'));
  const btn=document.createElement('button');
  btn.className='btn more-btn'; btn.type='button';
  const label=()=>box.classList.contains('show-all')?'Show less':`Show more (${kids.length-n})`;
  btn.textContent=label();
  btn.addEventListener('click',()=>{box.classList.toggle('show-all');btn.textContent=label();});
  box.after(btn);
});
