/* ============================================================
   Unyarat · Chiffon & Bakery — interactions
   ============================================================ */
(() => {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- year ---------- */
  const YEAR = new Date().getFullYear();

  /* ============================================================
     i18n — English / Thai
     ============================================================ */
  const I18N = {
    en: {
      'nav.home':'Home','nav.story':'Story','nav.signature':'Signature',
      'nav.coffee':'Coffee','nav.gallery':'Gallery','nav.words':'Words','nav.visit':'Visit',
      'hero.eyebrow':'Khao Yoi · Phetchaburi',
      'hero.t1':'Soft as','hero.t2':'sunlight,','hero.t3':'sweet as home.',
      'hero.sub':'A quiet little bakery where coconut chiffon rises slow, and every cake is folded by hand.',
      'hero.cta1':'Taste the Signature','hero.cta2':'Find Us',
      'hero.rating':'5.0 · loved by every guest',
      'm.chiffon':'Coconut Chiffon','m.fresh':'Baked Fresh Daily',
      'm.custom':'Custom Celebration Cakes','m.hand':'Folded by Hand',
      'story.open':'Open','story.hours':'8:00 — 19:45 · daily',
      'story.eyebrow':'Our little story','story.h2':'Made the slow, gentle way.',
      'story.p1':'Tucked along Phet Kasem Road, Unyarat is the kind of place that smells of warm coconut and quiet mornings. Light pours through tall glass windows onto soft linen tables — the perfect company for a slice of chiffon.',
      'story.p2':"We bake in small batches so each cake stays airy, tender, and honest. Whether it's a frog, a football, or a hand-piped name, every order leaves the kitchen made with care.",
      'story.stat1':'guest rating','story.stat2':'baked in-house','story.stat3':'open daily',
      'sig.eyebrow':'The one everyone returns for','sig.h2':'Coconut Chiffon',
      'sig.lead':'Clouds of egg-white sponge, folded with fresh young coconut. Rare, generous, and impossibly light — <em>“คุ้มแบบนี้ rare item.”</em>',
      'sig.c1t':'Airy by nature','sig.c1p':'Whipped, never heavy. A sponge that melts the moment it meets you.',
      'sig.c2t':'Coconut, generously','sig.c2p':'Packed with fresh shredded coconut — the detail guests rave about.',
      'sig.c3t':'Worth every baht','sig.c3p':'Honest pricing, hand-baked daily. A rare little treasure.',
      'cof.eyebrow':'Pair it with a cup','cof.h2':'Coffee, freshly brewed',
      'cof.lead':'Every slice goes better with something warm. Pull up a chair by the window and stay a little longer.',
      'cof.i1t':'Americano','cof.i1p':'Clean, bold, unhurried.',
      'cof.i2t':'Latte','cof.i2p':'Smooth espresso, silky milk.',
      'cof.i3t':'Cappuccino','cof.i3p':'Rich shot under soft foam.',
      'cof.i4t':'Coffee','cof.i4p':'The everyday house pour.',
      'cof.price':'All cups · <strong>45 ฿</strong>',
      'gal.eyebrow':'From our kitchen','gal.h2':'A cake for every story','gal.tap':'Tap a cake to look a little closer.',
      'g1n':'Little Frog','g1s':'Custom birthday',
      'g2n':'Purple Knit','g2s':'Anniversary',
      'g3n':'Fan Favourite','g3s':'Figure cake',
      'g4n':'Pastel Dream','g4s':'Character cake',
      'g5n':'Match Day','g5s':"Kids' theme",
      'g6n':'Roses & Piglet','g6s':'Birthday duo',
      'g7n':'Black Forest','g7s':'Gift box',
      'g8n':'Carnival','g8s':'Celebration',
      'w.eyebrow':'Kind words','w.h2':'Loved, one slice at a time',
      'w.q1':'“The best coconut chiffon ever!”',
      'w.q2':'“The desserts were delicious — especially the coconut and chocolate ones!”',
      'w.q3':'“The coconut inside the chiffon cake tasted really good.”',
      'v.eyebrow':'Come say hello','v.h2':'Visit Unyarat',
      'v.addrLabel':'Address','v.addr':'176 Phet Kasem Rd, Bang Khem,<br/>Khao Yoi District, Phetchaburi 76140',
      'v.callLabel':'Call & order','v.openLabel':'Open daily','v.hours':'8:00 AM — 7:45 PM',
      'v.cta1':'Open in Maps','v.cta2':'Call now',
      'f.tag':'Soft as sunlight, sweet as home.',
      'f.copy':'© {year} Unyarat Chiffon & Bakery · Khao Yoi, Phetchaburi'
    },
    th: {
      'nav.home':'หน้าแรก','nav.story':'เรื่องราว','nav.signature':'เมนูเด่น',
      'nav.coffee':'กาแฟ','nav.gallery':'ผลงาน','nav.words':'รีวิว','nav.visit':'มาหาเรา',
      'hero.eyebrow':'เขาย้อย · เพชรบุรี',
      'hero.t1':'นุ่มละมุน','hero.t2':'ดั่งแสงแดด','hero.t3':'หวานเหมือนบ้าน',
      'hero.sub':'ร้านเบเกอรีเล็ก ๆ ที่เงียบสงบ ที่ชิฟฟอนมะพร้าวค่อย ๆ ฟูขึ้น และเค้กทุกชิ้นทำด้วยมือ',
      'hero.cta1':'ชิมเมนูเด่น','hero.cta2':'เส้นทางมาร้าน',
      'hero.rating':'5.0 · ลูกค้าทุกคนหลงรัก',
      'm.chiffon':'ชิฟฟอนมะพร้าว','m.fresh':'อบสดใหม่ทุกวัน',
      'm.custom':'เค้กสั่งทำพิเศษ','m.hand':'ทำด้วยมือทุกขั้นตอน',
      'story.open':'เปิดอยู่','story.hours':'8:00 — 19:45 · ทุกวัน',
      'story.eyebrow':'เรื่องราวเล็ก ๆ ของเรา','story.h2':'ทำอย่างใจเย็นและพิถีพิถัน',
      'story.p1':'ตั้งอยู่ริมถนนเพชรเกษม อัญรัตน์คือร้านที่อบอวลด้วยกลิ่นมะพร้าวอุ่น ๆ และเช้าอันเงียบสงบ แสงแดดสาดส่องผ่านกระจกบานสูงลงบนโต๊ะผ้าลินินนุ่ม ๆ เข้ากันดีกับชิฟฟอนสักชิ้น',
      'story.p2':'เราอบทีละน้อยเพื่อให้เค้กทุกชิ้นเบา นุ่ม และจริงใจ ไม่ว่าจะเป็นรูปกบ ลูกฟุตบอล หรือชื่อที่บีบด้วยมือ ทุกออเดอร์ออกจากครัวด้วยความใส่ใจ',
      'story.stat1':'คะแนนจากลูกค้า','story.stat2':'อบเองในร้าน','story.stat3':'เปิดทุกวัน',
      'sig.eyebrow':'เมนูที่ทุกคนกลับมาหา','sig.h2':'ชิฟฟอนมะพร้าว',
      'sig.lead':'เนื้อสปันจ์ไข่ขาวฟูนุ่มดั่งปุยเมฆ ผสมเนื้อมะพร้าวอ่อนสดใหม่ หายาก ให้เยอะ และเบาอย่างไม่น่าเชื่อ — <em>“คุ้มแบบนี้ rare item”</em>',
      'sig.c1t':'เบาเป็นธรรมชาติ','sig.c1p':'ตีจนฟู ไม่หนักท้อง เนื้อเค้กละลายในปากทันที',
      'sig.c2t':'มะพร้าวเต็มคำ','sig.c2p':'อัดแน่นด้วยมะพร้าวขูดสดใหม่ — จุดที่ลูกค้าชื่นชม',
      'sig.c3t':'คุ้มทุกบาท','sig.c3p':'ราคาจริงใจ อบสดทุกวัน ของดีหายาก',
      'cof.eyebrow':'จับคู่กับกาแฟสักแก้ว','cof.h2':'กาแฟ สดใหม่ทุกแก้ว',
      'cof.lead':'เค้กทุกชิ้นอร่อยขึ้นเมื่อมีเครื่องดื่มอุ่น ๆ นั่งริมหน้าต่างแล้วอยู่ต่อสักครู่',
      'cof.i1t':'อเมริกาโน่','cof.i1p':'สะอาด เข้ม ไม่เร่งรีบ',
      'cof.i2t':'ลาเต้','cof.i2p':'เอสเพรสโซนุ่ม นมเนียน',
      'cof.i3t':'คาปูชิโน่','cof.i3p':'ช็อตเข้มใต้ฟองนมนุ่ม',
      'cof.i4t':'กาแฟ','cof.i4p':'กาแฟประจำร้านทุกวัน',
      'cof.price':'ทุกแก้ว · <strong>45 ฿</strong>',
      'gal.eyebrow':'จากครัวของเรา','gal.h2':'เค้กสำหรับทุกเรื่องราว','gal.tap':'แตะที่เค้กเพื่อดูใกล้ ๆ',
      'g1n':'กบน้อย','g1s':'เค้กวันเกิดสั่งทำ',
      'g2n':'ถักสีม่วง','g2s':'ครบรอบ',
      'g3n':'ขวัญใจแฟน ๆ','g3s':'เค้กฟิกเกอร์',
      'g4n':'พาสเทลในฝัน','g4s':'เค้กคาแรกเตอร์',
      'g5n':'วันแข่งบอล','g5s':'ธีมเด็ก ๆ',
      'g6n':'กุหลาบกับลูกหมู','g6s':'เค้กวันเกิดคู่',
      'g7n':'แบล็คฟอเรสต์','g7s':'กล่องของขวัญ',
      'g8n':'งานรื่นเริง','g8s':'เฉลิมฉลอง',
      'w.eyebrow':'คำชมจากลูกค้า','w.h2':'อร่อยทีละชิ้น ประทับใจทุกคำ',
      'w.q1':'“ชิฟฟอนมะพร้าวที่อร่อยที่สุด!”',
      'w.q2':'“ของหวานอร่อยมาก โดยเฉพาะรสมะพร้าวกับช็อกโกแลต!”',
      'w.q3':'“เนื้อมะพร้าวในชิฟฟอนเค้กอร่อยจริง ๆ”',
      'v.eyebrow':'แวะมาทักทายกัน','v.h2':'มาเยือนอัญรัตน์',
      'v.addrLabel':'ที่อยู่','v.addr':'176 ถนนเพชรเกษม ต.บางเค็ม<br/>อ.เขาย้อย จ.เพชรบุรี 76140',
      'v.callLabel':'โทร & สั่งเค้ก','v.openLabel':'เปิดทุกวัน','v.hours':'8:00 — 19:45 น.',
      'v.cta1':'เปิดในแผนที่','v.cta2':'โทรเลย',
      'f.tag':'นุ่มดั่งแสงแดด หวานเหมือนบ้าน',
      'f.copy':'© {year} อัญรัตน์ ชิฟฟอน & เบเกอรี · เขาย้อย เพชรบุรี'
    }
  };

  const applyLang = (lang) => {
    const dict = I18N[lang] || I18N.en;
    $$('[data-i18n]').forEach(el => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v.replace('{year}', YEAR);
    });
    $$('[data-i18n-html]').forEach(el => {
      const v = dict[el.dataset.i18nHtml];
      if (v != null) el.innerHTML = v.replace('{year}', YEAR);
    });
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-th', lang === 'th');
    const tg = $('#langToggle');
    if (tg) {
      tg.dataset.active = lang;
      tg.setAttribute('aria-pressed', lang === 'th');
    }
    try { localStorage.setItem('unyarat-lang', lang); } catch (e) {}
  };

  let curLang = 'en';
  try { curLang = localStorage.getItem('unyarat-lang') || 'en'; } catch (e) {}
  applyLang(curLang);

  const langToggle = $('#langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      curLang = (document.documentElement.lang === 'th') ? 'en' : 'th';
      applyLang(curLang);
    });
  }

  /* ---------- nav: scrolled state + mobile toggle ---------- */
  const nav = $('#nav');
  const navLinks = $('#navLinks');
  const navToggle = $('#navToggle');

  const onScrollNav = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScrollNav();

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', open);
  });
  $$('#navLinks a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    })
  );

  /* ---------- scroll progress bar ---------- */
  const progress = $('#scrollProgress');
  const onScrollProgress = () => {
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progress.style.width = (p * 100) + '%';
  };

  /* ---------- parallax (hero bg, section bg, gallery imgs) ---------- */
  const parallaxEls = $$('[data-parallax]');
  const parallaxImgs = $$('[data-parallax-img]');

  const runParallax = () => {
    const vh = window.innerHeight;
    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax);
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
    });
    parallaxImgs.forEach(fig => {
      const img = fig.firstElementChild;
      if (!img) return;
      const amt = parseFloat(fig.dataset.parallaxImg);
      const rect = fig.getBoundingClientRect();
      const prog = (rect.top + rect.height / 2 - vh / 2) / vh; // -1..1
      img.style.transform = `translate3d(0,${(prog * amt).toFixed(1)}px,0) scale(1.12)`;
    });
  };

  /* ---------- master scroll handler (rAF throttled) ---------- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScrollNav();
      onScrollProgress();
      if (!reduce) runParallax();
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', runParallax);
  runParallax();

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$('.reveal, .reveal-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const d = parseInt(e.target.dataset.delay || 0, 10);
      e.target.style.transitionDelay = (d * 90) + 'ms';
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- count-up stats ---------- */
  const counters = $$('[data-count]');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || 0, 10);
      const suffix = el.dataset.suffix || '';
      const dur = 1400;
      let start = null;
      const step = (t) => {
        if (!start) start = t;
        const prog = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - prog, 3);
        el.textContent = (target * eased).toFixed(dec) + suffix;
        if (prog < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(dec) + suffix;
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => cio.observe(c));

  /* ---------- 3D tilt cards ---------- */
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    $$('[data-tilt]').forEach(card => {
      const max = 9;
      card.addEventListener('mousemove', (ev) => {
        const r = card.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width - 0.5;
        const py = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          `perspective(800px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
      });
    });
  }

  /* ---------- cursor glow ---------- */
  const glow = $('#cursorGlow');
  if (glow && window.matchMedia('(hover:hover)').matches) {
    let gx = innerWidth / 2, gy = innerHeight / 2, cx = gx, cy = gy;
    window.addEventListener('mousemove', (e) => { gx = e.clientX; gy = e.clientY; });
    const loop = () => {
      cx += (gx - cx) * 0.12; cy += (gy - cy) * 0.12;
      glow.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- lightbox ---------- */
  const figures = $$('#galleryGrid .g-item');
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  let idx = 0;
  const sources = figures.map(f => ({
    src: f.querySelector('img').src,
    alt: f.querySelector('img').alt
  }));
  const show = (i) => {
    idx = (i + sources.length) % sources.length;
    lbImg.src = sources[idx].src;
    lbImg.alt = sources[idx].alt;
  };
  figures.forEach((f, i) => f.addEventListener('click', () => {
    show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
  }));
  const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); };
  $('#lbClose').addEventListener('click', close);
  $('#lbPrev').addEventListener('click', () => show(idx - 1));
  $('#lbNext').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  /* ---------- falling petals (canvas) ---------- */
  if (!reduce) {
    const canvas = $('#petals');
    const ctx = canvas.getContext('2d');
    let w, h, petals;
    const palette = ['#e9d9c3', '#d9bfa0', '#c8d3bb', '#e7b89f', '#f1e6d6'];

    const resize = () => {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
    };
    const make = () => ({
      x: Math.random() * w,
      y: Math.random() * -h,
      r: 5 + Math.random() * 7,
      sway: Math.random() * 2 * Math.PI,
      swaySpeed: 0.01 + Math.random() * 0.02,
      vy: 0.4 + Math.random() * 0.9,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.02,
      color: palette[(Math.random() * palette.length) | 0],
      opacity: 0.35 + Math.random() * 0.4
    });
    const init = () => {
      resize();
      const count = innerWidth < 700 ? 16 : 30;
      petals = Array.from({ length: count }, make);
    };

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      // soft petal shape
      ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      petals.forEach(p => {
        p.sway += p.swaySpeed;
        p.x += Math.sin(p.sway) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 20) { Object.assign(p, make(), { y: -20, x: Math.random() * w }); }
        drawPetal(p);
      });
      raf = requestAnimationFrame(tick);
    };

    init();
    tick();
    window.addEventListener('resize', () => { cancelAnimationFrame(raf); init(); tick(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else tick();
    });
  }
})();
