// Ganti nama, harga, dan foto produk di sini
const menu = {
  panas: [['Latte Tagara','Espresso dan susu lembut.','Rp25.000','latte'],['Kopi Tubruk','Pekat dan klasik.','Rp15.000','latte'],['Mocha','Kopi bertemu cokelat.','Rp28.000','cup']],
  dingin: [['Es Kopi Susu','Manis gula aren.','Rp22.000','iced'],['Cold Brew','Diseduh dingin 18 jam.','Rp26.000','iced'],['Espresso Tonic','Segar bersoda.','Rp27.000','iced']],
  kue: [['Croissant','Renyah dan bermentega.','Rp24.000','bake'],['Pastel de Nata','Custard panggang.','Rp18.000','bake'],['Kue Cokelat','Lembut dan padat.','Rp26.000','bake']]
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const pop = el => motion && gsap.from(el, {scale:.85, y:20, opacity:0, stagger:.08, ease:'back.out(2)'});

let timer;
function toast(text){ const t=$('#toast'); t.textContent=text; t.classList.add('show'); clearTimeout(timer); timer=setTimeout(()=>t.classList.remove('show'),2500); }

let count = 0;
function show(tab){
  $('.cards').innerHTML = menu[tab].map(([n,d,h,img]) => `<article class="card"><img src="assets/${img}.svg" alt="${n}"><h3>${n}</h3><p>${d}<br><b>${h}</b></p><button class="btn" data-add="${n}">Tambah</button></article>`).join('');
  pop($$('.card'));
}
show('panas');
$$('.tabs button').forEach(b => b.onclick = () => {
  $$('.tabs button').forEach(x => { x.classList.toggle('on', x===b); x.setAttribute('aria-pressed', x===b); });
  if(motion) gsap.to('.cards', { opacity:0, y:10, duration:0.2, onComplete:()=>{
    show(b.dataset.tab);
    gsap.to('.cards', { opacity:1, y:0, duration:0.3 });
  }}); else show(b.dataset.tab);
});
$('.cards').onclick = e => { const n=e.target.dataset.add; if(n) toast(`${n} ditambahkan (${++count} item)`); };

const moods = [['Cold Brew','Biar mata langsung melek.','iced'],['Kopi Tubruk','Pekat, teman kerja serius.','latte'],['Latte Tagara','Hangat dan lembut.','latte'],['Croissant','Isi perut dulu.','bake']];
const chips = $$('.chips button');
function pick(i){
  const [n,d,img]=moods[i];
  chips.forEach((c,j)=>{ c.classList.toggle('on',i===j); c.setAttribute('aria-pressed',i===j); });
  $('.match').innerHTML=`<img src="assets/${img}.svg" alt=""><h3>${n}</h3><p>${d}</p>`;
  pop($$('.match > *'));
}
chips.forEach((c,i)=>c.onclick=()=>pick(i));
$('#surprise').onclick=()=>pick(Math.floor(Math.random()*moods.length));

$('#shuffle').onclick=()=>{ const box=$('.photos'); box.append(box.firstElementChild); pop($$('figure')); };
$('form').onsubmit=e=>{ e.preventDefault(); toast('Contoh saja: email belum disimpan.'); e.target.reset(); };
$('.tape div').textContent = 'Kopi susu ● Cold brew ● Croissant ● Biji pilihan ● '.repeat(8);

const burger=$('#burger'), nav=$('#nav');
const setNav = open => { nav.classList.toggle('open',open); burger.setAttribute('aria-expanded',open); };
burger.onclick = () => setNav(!nav.classList.contains('open'));
nav.onclick = e => { if(e.target.matches('a')) setNav(false); };
addEventListener('keydown', e => { if(e.key==='Escape') setNav(false); });

if (motion) {
  gsap.from('.hero > div:first-child > *', {y:40, opacity:0, stagger:.12});
  gsap.to('.float', {y:-18, rotation:3, duration:2, repeat:-1, yoyo:true, ease:'sine.inOut'});
  $$('.btn, .chips button').forEach(b => {
    b.onmouseenter = () => gsap.to(b, {scale:1.05, duration:0.2});
    b.onmouseleave = () => gsap.to(b, {scale:1, duration:0.2});
  });
  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to('.hero .arch', {yPercent:20, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
    $$('section').forEach(sec => {
      gsap.from(sec.querySelectorAll('h2, .cards, .split > div, figure'), {
        y:40, opacity:0, duration:0.8, stagger:0.15,
        scrollTrigger:{trigger:sec, start:'top 85%', once:true}
      });
    });
  }
  // Tombol "magnet" mengikuti kursor
  $$('.hero .btn, header .btn').forEach(b => {
    b.onpointermove = e => {
      if (e.pointerType === 'touch') return;
      const r=b.getBoundingClientRect();
      gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25, y:(e.clientY-r.top-r.height/2)*.4});
    };
    b.onpointerleave = () => gsap.to(b,{x:0,y:0,ease:'elastic.out(1,.4)'});
  });
}
