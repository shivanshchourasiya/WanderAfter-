// Curated destination photography. Each key is tied to a named place/theme in the page.
const PHOTO = {
  // Featured destinations
  amalfi: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=2000&q=85',
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1800&q=85',
  kyoto: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1800&q=85',
  alps: 'https://images.unsplash.com/photo-1532093716743-7d850e8bd053?auto=format&fit=crop&w=1800&q=85',
  cappa: 'https://cdn-imgix.headout.com/media/images/6cc2cb51b1105c4791b0f41a62b762a7-cappadocia13.jpg?auto=format&fit=crop&w=1800&q=85',
  santo: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=2000&q=85',
  // Trending destinations
  lofoten: 'https://images.unsplash.com/photo-1681025242583-fc65d5ebafd8?auto=format&fit=crop&w=1800&q=85',
  dolo: 'https://images.unsplash.com/photo-1736015553876-c683805feb84?auto=format&fit=crop&w=1800&q=85',
  sahara: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1800&q=85',
  raja: 'https://www.remotelands.com/travelogues/app/uploads/2019/06/Raja-Ampat-01-1890x945.jpg',
  patagonia: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1800&q=85',
  // Editorial / experience imagery
  forest: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85',
  sunset: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1800&q=85'
};

function scene(k) {
  return `url("${PHOTO[k] || PHOTO.forest}")`;
}

document.querySelectorAll('[data-s]').forEach(e => {
  const key = e.dataset.s;
  if (PHOTO[key]) e.style.backgroundImage = scene(key);
});

// Experiences viewer
const xv = document.getElementById('xv');
const xs = [...document.querySelectorAll('.xi')];
xs.forEach((x, i) => {
  const d = document.createElement('div');
  d.className = 'sc';
  d.style.backgroundImage = scene(x.dataset.s);
  d.style.opacity = i ? 0 : 1;
  xv.appendChild(d);
  x.addEventListener('mouseenter', () => sel(i));
  x.addEventListener('click', () => sel(i));
});

function sel(i) {
  xs.forEach((x, j) => x.classList.toggle('on', i === j));
  [...xv.children].forEach((d, j) => {
    d.style.opacity = i === j ? 1 : 0;
  });
}

// Trending rail
const rail = document.getElementById('rail');
const step = () => rail.querySelector('.card').offsetWidth + 22;
pv.onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
nx.onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });

// Newsletter
go.onclick = () => {
  ok.textContent = /\S+@\S+\.\S+/.test(em.value)
    ? 'Thank you — your first letter is on its way.'
    : 'Please enter a valid email address.';
};

// Nav state
addEventListener('scroll', () => nav.classList.toggle('sc2', scrollY > 80), { passive: true });

// GSAP animations
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.config({ nullTargetWarn: false });

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.set('.mask>span', { yPercent: 110 });
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
  window.__heroTl = tl;

  tl.from('.hero .bg', { scale: 1.18, duration: 2.6, ease: 'power2.out' }, 0)
    .from('.hero .bg', { clipPath: 'inset(14% 10% 14% 10%)', duration: 1.6, ease: 'power4.inOut', clearProps: 'clipPath' }, 0)
    .from('#nav', { y: -60, autoAlpha: 0, duration: 1.1 }, 0.3)
    .from('#eb', { y: 20, autoAlpha: 0, duration: 0.9 }, 0.5)
    .to('#h1 .mask>span', { yPercent: 0, duration: 1.3, stagger: 0.15 }, 0.6)
    .from('#hs', { y: 30, autoAlpha: 0, duration: 1 }, 1.1)
    .from('#hc>*', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, 1.25)
    .from('#sr', { y: 60, autoAlpha: 0, duration: 1.2 }, 1.5)
    .from('.meta', { autoAlpha: 0, duration: 1 }, 1.8)
    .from('.scroll', { autoAlpha: 0, scaleY: 0, transformOrigin: '50% 0', duration: 1 }, 2);

  // Hero counter
  let n = 1;
  const names = ['Amalfi Coast, Italy', 'Bali, Indonesia', 'Swiss Alps, Switzerland', 'Kyoto, Japan'];
  const ks = ['amalfi', 'bali', 'alps', 'kyoto'];
  const rot = gsap.to({}, {
    duration: 6,
    repeat: -1,
    onRepeat: () => {
      n = (n % 4) + 1;
      const hb = document.querySelector('.hero .bg');
      gsap.to(hb, {
        autoAlpha: 0,
        duration: 0.6,
        onComplete() {
          hb.style.backgroundImage = scene(ks[n - 1]);
          cnt.textContent = '0' + n + ' / 04';
          document.querySelector('.meta span').textContent = names[n - 1];
          gsap.to(hb, { autoAlpha: 1, duration: 0.9 });
        }
      });
    }
  });

  // Pause hero loops (slides + dust) whenever the hero is off screen
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    onToggle: s => {
      rot.paused(!s.isActive);
      gsap.getTweensOf('.pt').forEach(t => t.paused(!s.isActive));
    }
  });

  gsap.to('.hero .bg', {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Batched reveals: one trigger per group instead of one per element
  ScrollTrigger.batch('h2.rv', {
    start: 'top 85%',
    once: true,
    onEnter: b => b.forEach(h => gsap.to(h.querySelectorAll('.mask>span'), {
      yPercent: 0,
      duration: 1.2,
      stagger: 0.12,
      ease: 'power4.out'
    }))
  });

  gsap.set('.tile', { clipPath: 'inset(12% 8% 12% 8%)', autoAlpha: 0, y: 60 });
  ScrollTrigger.batch('.tile', {
    start: 'top 88%',
    once: true,
    onEnter: b => gsap.to(b, {
      clipPath: 'inset(0% 0% 0% 0%)',
      autoAlpha: 1,
      y: 0,
      duration: 1.4,
      stagger: 0.15,
      ease: 'power3.out'
    })
  });

  gsap.set('p.rv,.art.rv', { autoAlpha: 0, y: 50 });
  ScrollTrigger.batch('p.rv,.art.rv', {
    start: 'top 90%',
    once: true,
    onEnter: b => gsap.to(b, {
      autoAlpha: 1,
      y: 0,
      duration: 1.1,
      stagger: 0.12,
      ease: 'power3.out'
    })
  });

  // Tiles reveal + parallax
  gsap.utils.toArray('.tile').forEach(t => {
    gsap.fromTo(t.querySelector('.sc'), { yPercent: -6 }, {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: { trigger: t, scrub: true }
    });
  });

  gsap.from('.xi', {
    y: 40,
    autoAlpha: 0,
    stagger: 0.12,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#xl', start: 'top 80%' }
  });

  gsap.from('.xv', {
    scale: 0.9,
    autoAlpha: 0,
    duration: 1.4,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.xv', start: 'top 85%' }
  });

  // Pinned cinematic story
  const st = gsap.timeline({
    scrollTrigger: { trigger: '#story', start: 'top top', end: '+=90%', pin: true, scrub: 0.8 }
  });
  st.fromTo('#story .bg', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0)
    .to('#sh .mask>span', { yPercent: 0, stagger: 0.25, ease: 'power3.out' }, 0)
    .from('#sp,#sb', { y: 30, autoAlpha: 0, stagger: 0.2 }, 0.5);

  gsap.from('.card', {
    x: 120,
    autoAlpha: 0,
    stagger: 0.12,
    duration: 1.1,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#rail', start: 'top 85%' }
  });

  gsap.from('.nl .wrap>*', {
    y: 40,
    autoAlpha: 0,
    stagger: 0.12,
    duration: 1,
    scrollTrigger: { trigger: '.nl', start: 'top 70%' }
  });

  // Magnetic CTAs
  if (matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.mag').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' });
      const y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.25);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      });
      b.addEventListener('mouseleave', () => {
        x(0);
        y(0);
      });
    });
  }

  // ---- extra motion ----
  gsap.to('#pg', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // Hero particles drifting like dust in sunlight
  const hero = document.querySelector('.hero');
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('i');
    p.className = 'pt';
    gsap.set(p, {
      left: gsap.utils.random(0, 100) + '%',
      top: gsap.utils.random(10, 90) + '%',
      scale: gsap.utils.random(0.5, 2.2),
      autoAlpha: 0
    });
    hero.appendChild(p);
    gsap.to(p, { autoAlpha: gsap.utils.random(0.3, 0.8), duration: 2, delay: gsap.utils.random(1, 3) });
    gsap.to(p, {
      y: gsap.utils.random(-120, -40),
      x: gsap.utils.random(-50, 50),
      duration: gsap.utils.random(5, 10),
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: gsap.utils.random(0, 3)
    });
  }

  // Mouse parallax on hero
  if (matchMedia('(hover:hover)').matches) {
    const bx = gsap.quickTo('.hero .bg', 'x', { duration: 1.2, ease: 'power3' });
    const by = gsap.quickTo('.hero .bg', 'y', { duration: 1.2, ease: 'power3' });
    hero.addEventListener('mousemove', e => {
      bx((e.clientX / innerWidth - 0.5) * -30);
      by((e.clientY / innerHeight - 0.5) * -20);
    });

    // Custom cursor
    const cx = gsap.quickTo('#cur', 'x', { duration: 0.35, ease: 'power3' });
    const cy = gsap.quickTo('#cur', 'y', { duration: 0.35, ease: 'power3' });
    addEventListener('mousemove', e => {
      cx(e.clientX);
      cy(e.clientY);
    });
    document.querySelectorAll('a,button,.xi,.tile,.card').forEach(el => {
      el.addEventListener('mouseenter', () => gsap.to('#cur', { scale: 3.2, duration: 0.4, ease: 'power3' }));
      el.addEventListener('mouseleave', () => gsap.to('#cur', { scale: 1, duration: 0.4, ease: 'power3' }));
    });

    // 3D tilt on destination tiles
    document.querySelectorAll('.tile').forEach(t => {
      const rx = gsap.quickTo(t, 'rotationX', { duration: 0.6, ease: 'power3' });
      const ry = gsap.quickTo(t, 'rotationY', { duration: 0.6, ease: 'power3' });
      gsap.set(t, { transformPerspective: 1000 });
      t.addEventListener('mousemove', e => {
        const r = t.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 6);
        rx(((e.clientY - r.top) / r.height - 0.5) * -6);
      });
      t.addEventListener('mouseleave', () => {
        rx(0);
        ry(0);
      });
    });
  }

  // Infinite marquee that speeds up with scroll velocity
  const mq = document.getElementById('mq');
  mq.innerHTML += mq.innerHTML;
  const mt = gsap.to(mq, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
  // One ticker callback with eased velocity, instead of new tweens on every scroll event
  const skw = gsap.quickSetter(mq, 'skewX', 'deg');
  let vel = 0;
  ScrollTrigger.create({ onUpdate: s => { vel = s.getVelocity(); } });
  ScrollTrigger.create({
    trigger: '.mq',
    start: 'top bottom',
    end: 'bottom top',
    onToggle: s => mt.paused(!s.isActive)
  });
  gsap.ticker.add(() => {
    if (!vel && mt.timeScale() == 1) return;
    vel *= 0.9;
    if (Math.abs(vel) < 1) vel = 0;
    mt.timeScale(1 + Math.min(Math.abs(vel) / 250, 6));
    skw(gsap.utils.clamp(-8, 8, vel / -300));
  });

  // Story paragraph lights up word by word with scroll
  const sp = document.getElementById('sp');
  sp.innerHTML = sp.textContent.split(' ').map(w => '<span class="w">' + w + '&nbsp;</span>').join('');
  st.fromTo('#sp .w', { opacity: 0.2 }, { opacity: 1, stagger: 0.12, ease: 'none' }, 0.55);

  // Journal images wipe open
  gsap.utils.toArray('.art .im').forEach(im => {
    gsap.from(im, {
      clipPath: 'inset(0 100% 0 0)',
      duration: 1.5,
      ease: 'power4.inOut',
      scrollTrigger: { trigger: im, start: 'top 88%' }
    });
    gsap.from(im.firstElementChild, {
      scale: 1.4,
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: im, start: 'top 88%' }
    });
  });

  // Trending cards: lift and rotate in, with image drift
  gsap.utils.toArray('.card').forEach(c => {
    gsap.fromTo(c.querySelector('.sc'), { scale: 1.25 }, {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: c, start: 'top 100%', end: 'top 30%', scrub: true }
    });
  });

  // Experiences list lines draw and rows nudge as they pass
  gsap.utils.toArray('.xi').forEach(x => {
    gsap.fromTo(x, { borderTopColor: 'rgba(255,255,255,0)' }, {
      borderTopColor: 'rgba(255,255,255,.35)',
      duration: 1,
      scrollTrigger: { trigger: x, start: 'top 90%' }
    });
  });

  // Footer logo letters
  const fl = document.querySelector('footer .logo');
  fl.innerHTML = [...fl.textContent].map(c => '<span class="w">' + c + '</span>').join('');
  gsap.from('footer .logo .w', {
    yPercent: 120,
    autoAlpha: 0,
    stagger: 0.08,
    duration: 1,
    ease: 'back.out(2)',
    scrollTrigger: { trigger: 'footer', start: 'top 85%' }
  });
  gsap.from('footer .fg>div:not(:first-child)', {
    y: 40,
    autoAlpha: 0,
    stagger: 0.1,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: 'footer', start: 'top 80%' }
  });

  return () => {
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
});

mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.set('.mask>span', { yPercent: 0 });
});

// ---- pseudo-functional features ----
const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const D = [
  ['Bali', 'Indonesia', ['beach', 'slow', 'culture'], [4, 5, 6, 7, 8, 9, 10], 8, 'bali', 95],
  ['Amalfi Coast', 'Italy', ['slow', 'culinary', 'beach'], [5, 6, 7, 8, 9, 10], 7, 'amalfi', 210],
  ['Kyoto', 'Japan', ['culture', 'culinary', 'slow'], [3, 4, 10, 11], 8, 'kyoto', 160],
  ['Swiss Alps', 'Switzerland', ['adventure', 'slow'], [1, 2, 6, 7, 8, 9], 6, 'alps', 280],
  ['Cappadocia', 'Turkey', ['adventure', 'culture'], [4, 5, 6, 9, 10], 5, 'cappa', 110],
  ['Santorini', 'Greece', ['beach', 'culinary'], [5, 6, 9, 10], 5, 'santo', 190],
  ['Lofoten', 'Norway', ['adventure', 'slow'], [2, 3, 6, 7, 8], 7, 'lofoten', 230],
  ['Dolomites', 'Italy', ['adventure', 'slow'], [6, 7, 8, 9], 5, 'dolo', 170],
  ['Merzouga', 'Morocco', ['adventure', 'culture'], [3, 4, 10, 11], 4, 'sahara', 100],
  ['Raja Ampat', 'Indonesia', ['beach', 'adventure'], [1, 2, 3, 4, 10, 11, 12], 9, 'raja', 150],
  ['Patagonia', 'Chile', ['adventure'], [1, 2, 3, 11, 12], 10, 'patagonia', 180]
];
const HS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg>';
let sty = 'all';
const saved = new Set();

gsap.set('#toast', { xPercent: -50 });
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  gsap.killTweensOf(t);
  gsap.fromTo(t, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4 });
  gsap.to(t, { autoAlpha: 0, y: 20, duration: 0.4, delay: 2.4 });
}

$('#fm').innerHTML = '<option value="0">Any month</option>' + MN.map((m, i) => '<option value="' + (i + 1) + '">' + m + '</option>').join('');

function sync() {
  document.querySelectorAll('.hrt').forEach(h => h.classList.toggle('on', saved.has(h.dataset.n)));
  $('#svn').textContent = saved.size;
  const list = $('#saved-list');
  if (!list) return;
  if (!saved.size) {
    list.innerHTML = '<div class="saved-empty">You haven’t saved any trips yet. Tap a heart on a destination to add one here.</div>';
    return;
  }
  list.innerHTML = [...saved].map(name => {
    const d = D.find(x => x[0] === name);
    if (!d) return '';
    return `<article class="saved-card"><img class="saved-photo" src="${PHOTO[d[5]] || PHOTO.forest}" alt="${d[0]}, ${d[1]}" loading="lazy" onerror="this.remove()"><div class="saved-cap"><div class="eyebrow">${d[1]}</div><h3>${d[0]}</h3><p>Best time: ${d[3].slice(0, 3).map(x => MN[x - 1]).join(', ')} · ${d[4]} days</p><button class="remove-saved" type="button" data-remove="${d[0]}">Remove from saved</button></div></article>`;
  }).join('');
}

function chip(box, btn, fn) {
  box.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
  fn(btn);
}

// Hearts + plan buttons (delegated)
document.querySelectorAll('.card').forEach(c => {
  const h = document.createElement('button');
  h.className = 'hrt';
  h.dataset.n = c.querySelector('h3').textContent;
  h.setAttribute('aria-label', 'Save ' + h.dataset.n);
  h.innerHTML = HS;
  c.querySelector('.im').appendChild(h);
});

document.addEventListener('click', e => {
  const h = e.target.closest('.hrt');
  if (h) {
    const n = h.dataset.n;
    saved.has(n) ? saved.delete(n) : saved.add(n);
    sync();
    toast(saved.has(n) ? n + ' saved to your trip list' : n + ' removed');
    gsap.fromTo(h, { scale: 1.35 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    gsap.fromTo('#svn', { scale: 1.8 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    return;
  }
  const p = e.target.closest('.pl');
  if (p) {
    $('#ed').value = p.dataset.i;
    est();
    $('#budget').scrollIntoView({ behavior: 'smooth' });
    toast('Estimating ' + D[p.dataset.i][0]);
  }
});

$('#sv').onclick = () => {
  $('#saved-trips').scrollIntoView({ behavior: 'smooth' });
  if (!saved.size) toast('Your saved trips will appear here');
};

$('#saved-list').addEventListener('click', e => {
  const b = e.target.closest('[data-remove]');
  if (!b) return;
  saved.delete(b.dataset.remove);
  sync();
  toast(b.dataset.remove + ' removed from saved trips');
});

// Featured destination tiles feed the destination finder.
document.querySelectorAll('.tile').forEach(tile => {
  tile.addEventListener('click', e => {
    e.preventDefault();
    const heading = tile.querySelector('h3');
    if (!heading) return;
    $('#fq').value = heading.textContent.trim();
    sty = 'all';
    [...$('#chips').children].forEach(b => b.classList.toggle('on', b.dataset.k === 'all'));
    $('#fm').value = '0';
    $('#fr').value = '';
    render();
    $('#plan').scrollIntoView({ behavior: 'smooth' });
  });
});

// Hero search drives the finder
$('.search .btn').onclick = () => {
  const q = $('.search input[placeholder]').value;
  const mo = $('.search input[type=month]').value;
  const s = $('.search select').value.toLowerCase().split(' ')[0];
  $('#fq').value = q;
  $('#fm').value = mo ? +mo.split('-')[1] : 0;
  sty = ({ slow: 'slow', adventure: 'adventure', culture: 'culture', beach: 'beach', culinary: 'culinary' })[s] || 'all';
  const b = [...$('#chips').children].find(x => x.dataset.k == sty);
  if (b) chip($('#chips'), b, () => {});
  render();
  $('#plan').scrollIntoView({ behavior: 'smooth' });
};

// Budget estimator
const tv = { v: 0 };
function est() {
  const d = D[+$('#ed').value];
  const days = +$('#edy').value;
  const n = +$('#et').value;
  const cf = +$('#ec2 .on').dataset.v;
  $('#edv').textContent = days;
  $('#etv').textContent = n;
  const stay = Math.round(d[6] * cf * days * n);
  const act = Math.round(stay * 0.25);
  const fl = Math.round(450 * n * (cf > 1 ? 1.5 : 1));
  const tot = stay + act + fl;
  $('#brk').innerHTML =
    '<li><span>Stays and food</span><span>$' + stay.toLocaleString() + '</span></li>' +
    '<li><span>Experiences</span><span>$' + act.toLocaleString() + '</span></li>' +
    '<li><span>Flights</span><span>$' + fl.toLocaleString() + '</span></li>';
  gsap.to(tv, {
    v: tot,
    duration: RM ? 0 : 0.8,
    ease: 'power3.out',
    onUpdate: () => {
      $('#tot').textContent = '$' + Math.round(tv.v).toLocaleString();
    }
  });
}

['#ed', '#edy', '#et'].forEach(s => { $(s).oninput = est; });
$('#bk').onclick = () => {
  const n = D[+$('#ed').value][0];
  saved.add(n);
  sync();
  toast('Trip to ' + n + ' saved');
};

// Stats count up
document.querySelectorAll('.sg b').forEach(b => {
  const n = +b.dataset.n;
  const o = { v: 0 };
  ScrollTrigger.create({
    trigger: b,
    start: 'top 90%',
    once: true,
    onEnter: () => gsap.to(o, {
      v: n,
      duration: RM ? 0 : 2.2,
      ease: 'power2.out',
      onUpdate: () => {
        b.textContent = Math.round(o.v).toLocaleString() + (n >= 2400 ? '+' : '');
      }
    })
  });
});

// Testimonials
const Q = [
  ['I came for the Amalfi coastline and stayed for the lemon groves. The slow itinerary changed how I travel.', 'Amara, Lisbon'],
  ['We planned a week in Kyoto in an evening. Every place felt hand picked, not scraped from a list.', 'Daniel and Priya, Toronto'],
  ['The Lofoten story pulled me north. Best two weeks I have had in years.', 'Mika, Berlin']
];
let qi = 0;
let qt;
$('#dots').innerHTML = Q.map((_, i) => '<button type="button" aria-label="Story ' + (i + 1) + '"></button>').join('');

function showQ(i, first) {
  qi = i;
  [...$('#dots').children].forEach((d, j) => d.classList.toggle('on', j == i));
  const put = () => {
    $('#qb').innerHTML = '<blockquote>' + Q[i][0] + '</blockquote><cite>' + Q[i][1] + '</cite>';
    if (!RM) gsap.from('#qb>*', { y: 30, autoAlpha: 0, stagger: 0.15, duration: 0.9, ease: 'power3.out' });
  };
  if (first || RM) put();
  else gsap.to('#qb>*', { y: -20, autoAlpha: 0, duration: 0.4, onComplete: put });
}

function loopQ() {
  if (qt) qt.kill();
  qt = gsap.to({}, { duration: 6.5, repeat: -1, onRepeat: () => showQ((qi + 1) % Q.length) });
}

$('#dots').onclick = e => {
  const i = [...$('#dots').children].indexOf(e.target);
  if (i > -1) {
    showQ(i);
    loopQ();
  }
};

// FAQ accordion
document.querySelectorAll('.fi .q').forEach(q => {
  q.onclick = () => {
    const it = q.parentElement;
    const open = it.classList.contains('on');
    document.querySelectorAll('.fi').forEach(f => {
      f.classList.remove('on');
      gsap.to(f.querySelector('.a'), { height: 0, duration: RM ? 0 : 0.5, ease: 'power3.inOut' });
    });
    if (!open) {
      it.classList.add('on');
      gsap.to(it.querySelector('.a'), { height: 'auto', duration: RM ? 0 : 0.5, ease: 'power3.inOut' });
    }
  };
});

if (!RM) {
  gsap.from('.fi', { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '#fl', start: 'top 85%' } });
  gsap.from('.ec>*', { x: -40, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.est', start: 'top 80%' } });
  gsap.from('.eo', { y: 60, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.est', start: 'top 80%' } });
  gsap.from('.sg>div', { y: 40, autoAlpha: 0, stagger: 0.12, duration: 0.9, scrollTrigger: { trigger: '.sg', start: 'top 88%' } });
}

// ---- every country: offline snapshot (hosted pages cannot call live APIs, so the list is embedded) ----
const RN = { E: 'Europe', A: 'Asia', M: 'Middle East', F: 'Africa', N: 'North & Central America', C: 'Caribbean', S: 'South America', O: 'Oceania' };
const RMO = { E: [5, 6, 7, 8, 9, 10], A: [10, 11, 12, 1, 2, 3, 4], M: [3, 4, 5, 10, 11], F: [6, 7, 8, 9, 10], N: [11, 12, 1, 2, 3, 4], C: [12, 1, 2, 3, 4, 5], S: [11, 12, 1, 2, 3], O: [11, 12, 1, 2, 3, 4] };
const SCN = { b: ['raja', 'bali', 'santo'], m: ['alps', 'dolo', 'patagonia'], c: ['kyoto', 'cappa', 'amalfi'], f: ['amalfi', 'cappa', 'sunset'], w: ['forest', 'lofoten'], d: ['sahara', 'cappa'] };
const TG = { b: 'beach', m: 'adventure', w: 'adventure', d: 'adventure', c: 'culture', f: 'culinary' };

['A', 'E', 'A', 'E', 'M', 'E', 'E', 'E', 'F', 'A', 'S'].forEach((r, i) => { D[i][7] = r; });

'Albania:E1:bc;Andorra:E3:m;Austria:E3:mc;Belarus:E1:c;Belgium:E3:cf;Bosnia and Herzegovina:E1:mc;Bulgaria:E1:bm;Croatia:E2:bc;Cyprus:E2:b;Czechia:E2:c;Denmark:E4:c;Estonia:E2:c;Finland:E3:w;France:E3:cf;Germany:E3:c;Greece:E2:b;Hungary:E2:c;Iceland:E4:w;Ireland:E3:c;Italy:E3:cf;Kosovo:E1:m;Latvia:E2:c;Liechtenstein:E4:m;Lithuania:E2:c;Luxembourg:E4:c;Malta:E2:bc;Moldova:E1:f;Monaco:E4:b;Montenegro:E2:bm;Netherlands:E3:c;North Macedonia:E1:mc;Norway:E4:w;Poland:E2:c;Portugal:E2:bf;Romania:E1:mc;Russia:E2:c;San Marino:E3:c;Serbia:E1:c;Slovakia:E2:m;Slovenia:E2:m;Spain:E2:bf;Sweden:E3:w;Switzerland:E4:m;Ukraine:E1:c;United Kingdom:E3:c;Vatican City:E3:c;Afghanistan:A1:m;Armenia:A1:c;Azerbaijan:A2:c;Bangladesh:A1:w;Bhutan:A3:m;Brunei:A3:w;Cambodia:A1:c;China:A2:c;Georgia:A1:mf;India:A1:cf;Indonesia:A1:b;Japan:A3:cf;Kazakhstan:A2:m;Kyrgyzstan:A1:m;Laos:A1:c;Malaysia:A2:bf;Maldives:A4:b;Mongolia:A2:d;Myanmar:A1:c;Nepal:A1:m;Pakistan:A1:m;Philippines:A1:b;Singapore:A3:f;South Korea:A3:cf;Sri Lanka:A1:bw;Taiwan:A2:f;Tajikistan:A1:m;Thailand:A1:bf;Timor-Leste:A1:b;Turkmenistan:A2:d;Uzbekistan:A1:c;Vietnam:A1:f;Bahrain:M3:c;Egypt:M1:cd;Iran:M1:c;Iraq:M1:c;Israel:M3:cb;Jordan:M2:cd;Kuwait:M3:c;Lebanon:M2:f;Oman:M3:d;Qatar:M4:c;Saudi Arabia:M3:d;Turkey:M2:cf;United Arab Emirates:M4:b;Algeria:F1:d;Angola:F1:b;Benin:F1:c;Botswana:F3:w;Burkina Faso:F1:c;Burundi:F1:w;Cabo Verde:F2:b;Cameroon:F1:w;Central African Republic:F1:w;Chad:F1:d;Comoros:F2:b;Congo:F1:w;DR Congo:F1:w;Djibouti:F2:d;Equatorial Guinea:F2:b;Eritrea:F1:c;Eswatini:F2:w;Ethiopia:F1:c;Gabon:F2:w;Gambia:F1:b;Ghana:F1:c;Guinea:F1:w;Guinea-Bissau:F1:b;Ivory Coast:F1:b;Kenya:F2:w;Lesotho:F1:m;Liberia:F1:b;Libya:F1:d;Madagascar:F2:w;Malawi:F1:w;Mali:F1:c;Mauritania:F1:d;Mauritius:F3:b;Morocco:F2:cf;Mozambique:F1:b;Namibia:F2:d;Niger:F1:d;Nigeria:F1:c;Rwanda:F2:w;Sao Tome and Principe:F2:b;Senegal:F1:c;Seychelles:F4:b;Sierra Leone:F1:b;South Africa:F2:w;South Sudan:F1:w;Sudan:F1:c;Tanzania:F2:w;Togo:F1:b;Tunisia:F1:cd;Uganda:F1:w;Zambia:F2:w;Zimbabwe:F2:w;Belize:N2:b;Canada:N3:m;Costa Rica:N2:w;El Salvador:N1:b;Guatemala:N1:c;Honduras:N1:b;Mexico:N2:cf;Nicaragua:N1:b;Panama:N2:b;United States:N3:m;Antigua and Barbuda:C4:b;Bahamas:C4:b;Barbados:C4:b;Cuba:C2:c;Dominica:C3:w;Dominican Republic:C2:b;Grenada:C3:b;Haiti:C1:c;Jamaica:C2:b;Saint Kitts and Nevis:C4:b;Saint Lucia:C3:b;Saint Vincent and the Grenadines:C3:b;Trinidad and Tobago:C2:f;Argentina:S2:mf;Bolivia:S1:d;Brazil:S2:bw;Chile:S2:m;Colombia:S1:cb;Ecuador:S1:w;Guyana:S2:w;Paraguay:S1:c;Peru:S1:mc;Suriname:S2:w;Uruguay:S2:b;Venezuela:S1:b;Australia:O3:bw;Fiji:O3:b;Kiribati:O3:b;Marshall Islands:O3:b;Micronesia:O3:b;New Zealand:O3:mw;Palau:O3:b;Papua New Guinea:O2:w;Samoa:O3:b;Solomon Islands:O2:b;Tonga:O3:b;Tuvalu:O3:b;Vanuatu:O3:b'
  .split(';')
  .forEach(s => {
    const [n, rt, f] = s.split(':');
    const R = rt[0];
    const T = +rt[1];
    const h = [...n].reduce((a, c) => a + c.charCodeAt(0), 0);
    const sc = SCN[f[0]];
    const tags = [...new Set([...f].map(x => TG[x]).concat(/[bm]/.test(f) ? ['slow'] : []))];
    let mo = RMO[R];
    if (R == 'E' && f.includes('b')) mo = [6, 7, 8, 9];
    if (R == 'E' && f.includes('w')) mo = [6, 7, 8];
    if (f.includes('d') && R != 'E') mo = [10, 11, 12, 1, 2, 3];
    D.push([n, RN[R], tags, mo, 5 + f.length + (T % 2), sc[h % sc.length], [60, 110, 190, 300][T - 1], R]);
  });

$('#ed').innerHTML = D.map((d, i) => '<option value="' + i + '">' + d[0] + '</option>').join('');
$('#fr').innerHTML = '<option value="">All regions</option>' + Object.entries(RN).map(([k, v]) => '<option value="' + k + '">' + v + '</option>').join('');
$('#fr').onchange = () => render();
$('#fq').oninput = () => render();
$('#fm').onchange = () => render();
$('#chips').onclick = e => {
  const b = e.target.closest('button');
  if (b) chip($('#chips'), b, x => {
    sty = x.dataset.k;
    render();
  });
};
$('#ec2').onclick = e => {
  const b = e.target.closest('button');
  if (b) chip($('#ec2'), b, () => est());
};

// Finder: renders in pages of 12 and only animates the cards it adds
let shown = 12;
let drawn = 0;
let cur = [];

const card = ([d, i]) => {
  return `<div class='fc'><div class='sc' style='background-image:${scene(d[5])}'></div><button class='hrt' data-n='${d[0]}' aria-label='Save ${d[0]}'>${HS}</button><div class='cap'><h3>${d[0]}</h3><small>${d[1]} · Best ${[...d[3]].sort((a, b) => a - b).slice(0, 3).map(x => MN[x - 1]).join(', ')} · ${d[4]} days</small><button class='btn ghost pl' data-i='${i}' type='button'>Plan this trip</button></div></div>`;
};

function render(reset = true) {
  const q = $('#fq').value.trim().toLowerCase();
  const m = +$('#fm').value;
  const rg = $('#fr').value;
  cur = D.map((d, i) => [d, i]).filter(([d]) => (
    (sty == 'all' || d[2].includes(sty)) &&
    (!m || d[3].includes(m)) &&
    (!rg || d[7] == rg) &&
    (!q || (d[0] + ' ' + d[1]).toLowerCase().includes(q))
  ));

  if (reset) {
    shown = 12;
    drawn = 0;
    $('#fres').innerHTML = '';
  } else {
    shown += 12;
  }

  const add = cur.slice(drawn, shown);
  drawn += add.length;
  $('#fres').insertAdjacentHTML('beforeend', add.map(card).join(''));
  $('#fcount').innerHTML = cur.length
    ? 'Showing ' + drawn + ' of ' + cur.length + ' destinations' + (drawn < cur.length ? '<button class="btn" id="more" type="button">Show more</button>' : '')
    : 'Nothing matches yet. Try another month, region or style.';

  sync();
  if (!RM && add.length) {
    gsap.fromTo([...$('#fres').children].slice(-add.length), { y: 40, autoAlpha: 0 }, {
      y: 0,
      autoAlpha: 1,
      stagger: 0.05,
      duration: 0.6,
      ease: 'power3.out',
      overwrite: true
    });
  }
}

$('#fcount').onclick = e => {
  if (e.target.id == 'more') render(false);
};

render();
est();
showQ(0, true);
loopQ();
ScrollTrigger.refresh();

// ---- premium layer: preloader, saved-trip motion, small refinements ----
(function () {
  const RM2 = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pre = document.getElementById('pre');
  const tl = window.__heroTl;
  let started = false;

  function start() {
    if (started) return;
    started = true;
    if (pre) pre.style.display = 'none';
    if (tl) RM2 ? tl.progress(1) : tl.play(0);
  }

  if (RM2 || !pre || !window.gsap) {
    start();
  } else {
    const pw = document.getElementById('pw');
    const bar = document.getElementById('pbar');
    const num = document.getElementById('pnum');
    'WANDER'.split('').forEach(c => {
      const s = document.createElement('span');
      s.textContent = c;
      pw.appendChild(s);
    });
    const o = { v: 0 };
    const pl = gsap.timeline({ onComplete: start });
    pl.to('#pw span', { y: 0, yPercent: 0, duration: 0.9, stagger: 0.07, ease: 'power4.out' }, 0)
      .to(o, {
        v: 100,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          bar.style.transform = 'scaleX(' + o.v / 100 + ')';
          num.textContent = Math.round(o.v);
        }
      }, 0.2)
      .to('#pw span', { yPercent: -110, duration: 0.6, stagger: 0.04, ease: 'power3.in' }, 1.8)
      .to('.pb,.pn', { autoAlpha: 0, duration: 0.3 }, 1.8)
      .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' }, 2.2)
      .add(() => {
        if (tl) tl.play(0);
      }, 2.45);
    gsap.set('#pw span', { yPercent: 110 });
    setTimeout(start, 6000);
    pl.eventCallback('onComplete', () => {
      started = true;
      pre.style.display = 'none';
    });
  }

  // Saved counter + saved cards
  if (window.gsap && typeof sync === 'function') {
    const _sync = sync;
    let prevN = new Set();
    let prevC = 0;
    sync = function () {
      _sync.apply(this, arguments);
      const list = document.getElementById('saved-list');
      const cnt = document.getElementById('svn');
      const now = new Set([...document.querySelectorAll('.saved-card h3')].map(h => h.textContent));
      if (!RM2) {
        const fresh = [...list.querySelectorAll('.saved-card')].filter(c => !prevN.has(c.querySelector('h3').textContent));
        if (fresh.length) {
          gsap.fromTo(fresh, { autoAlpha: 0, y: 40, clipPath: 'inset(10% 6% 10% 6%)' }, {
            autoAlpha: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
            overwrite: 'auto'
          });
        }
        const e = list.querySelector('.saved-empty');
        if (e && prevN.size) gsap.from(e, { autoAlpha: 0, y: 16, duration: 0.6, ease: 'power3.out' });
        const to = +cnt.textContent;
        const o = { v: prevC };
        if (to !== prevC) {
          cnt.textContent = prevC;
          gsap.to(o, {
            v: to,
            duration: 0.5,
            ease: 'power2.out',
            snap: { v: 1 },
            onUpdate: () => { cnt.textContent = Math.round(o.v); }
          });
        }
      }
      prevN = now;
      prevC = now.size;
    };
  }

  // Animate a saved card out before it is removed (original handler still does the removal)
  const sl = document.getElementById('saved-list');
  if (sl && window.gsap && !RM2) {
    sl.addEventListener('click', e => {
      const b = e.target.closest('[data-remove]');
      if (!b || b.dataset.go) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      gsap.to(b.closest('.saved-card'), {
        autoAlpha: 0,
        scale: 0.92,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          b.dataset.go = '1';
          b.click();
        }
      });
    }, true);
  }

  // Bring the saved section in when the Saved button is used
  const sv = document.getElementById('sv');
  if (sv && window.gsap && !RM2) {
    sv.addEventListener('click', () => gsap.fromTo('#saved-trips .head>*', { autoAlpha: 0.2, y: 20 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      delay: 0.5,
      stagger: 0.1,
      ease: 'power3.out',
      overwrite: 'auto'
    }));
  }

  // Newsletter feedback
  const go2 = document.getElementById('go');
  if (go2 && window.gsap && !RM2) {
    go2.addEventListener('click', () => gsap.fromTo('#ok', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }));
  }

  // Keep triggers accurate once images and fonts settle
  addEventListener('load', () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
})();

/* Featured destination: one reveal sequence, skipped for reduced motion */
(function () {
  const s = document.getElementById('featured');
  if (!s || !window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.set('#fTitle', { yPercent: 105 });
  gsap.set('#fMain', { clipPath: 'inset(10% 6% 10% 6%)' });
  gsap.set('.f-side p', { autoAlpha: 0, y: 28 });
  gsap.timeline({ scrollTrigger: { trigger: '#fMain', start: 'top 78%', once: true }, defaults: { ease: 'power3.out' } })
    .to('#fMain', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut' }, 0)
    .to('#fTitle', { yPercent: 0, duration: 1.4, ease: 'power4.out' }, 0.7)
    .to('.f-side p', { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 0.9);
  gsap.to('#fMain img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '#fMain', start: 'top bottom', end: 'bottom top', scrub: true } });
})();
