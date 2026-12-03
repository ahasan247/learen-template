document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav'), toggle = document.querySelector('.menu-toggle');
  const closeNav = () => {nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');};
  toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeNav();document.querySelectorAll('.nav details[open]').forEach(d=>d.open=false);}});
  document.addEventListener('click',e=>{if(!e.target.closest('.header-row')){closeNav();document.querySelectorAll('.nav details[open]').forEach(d=>d.open=false);}});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
  document.querySelectorAll('.nav details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.nav details').forEach(other=>{if(other!==d)other.open=false;});}));
  document.querySelectorAll('[data-slider]').forEach(slider=>{const slides=[...slider.querySelectorAll('.slide')], status=slider.querySelector('[data-status]');let current=0;const show=n=>{current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==current);if(status)status.textContent=(current+1)+' / '+slides.length;};slider.querySelector('[data-prev]')?.addEventListener('click',()=>show(current-1));slider.querySelector('[data-next]')?.addEventListener('click',()=>show(current+1));if(slides.length)show(0);});
  document.querySelectorAll('[data-static-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const output=form.querySelector('output');if(output)output.textContent='Preview only — no information was sent.';}));
  const dialog=document.querySelector('#preview-dialog'), dialogBody=dialog?.querySelector('.dialog-body');
  const showDialog=(title,img)=>{if(!dialog||!dialogBody)return;dialogBody.replaceChildren();const h=document.createElement('h2');h.textContent=title;dialogBody.append(h);if(img){const el=document.createElement('img');el.src=img.src;el.alt=img.alt;dialogBody.append(el);}else{const p=document.createElement('p');p.textContent='This is a static preview. Add an approved video or application integration to enable playback.';dialogBody.append(p);}dialog.showModal();};
  document.querySelectorAll('[data-gallery]').forEach(b=>b.addEventListener('click',()=>showDialog(b.getAttribute('aria-label'),b.querySelector('img'))));
  document.querySelectorAll('[data-video]').forEach(b=>b.addEventListener('click',()=>showDialog('Watch video')));
  document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>showDialog('Preview information')));
  dialog?.querySelector('.close')?.addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  const filters=document.querySelector('[data-filters]'), cards=[...document.querySelectorAll('[data-course]')];if(filters&&cards.length){let category='All';const search=filters.querySelector('input');const apply=()=>{const q=search.value.trim().toLowerCase();let count=0;cards.forEach(c=>{const match=(category==='All'||c.dataset.course===category)&&c.textContent.toLowerCase().includes(q);c.hidden=!match;if(match)count++;});const msg=document.querySelector('#empty-results');if(msg)msg.hidden=count!==0;};filters.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;filters.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply();}));search.addEventListener('input',apply);const initial=new URLSearchParams(location.search).get('category');const match=[...filters.querySelectorAll('[data-category]')].find(b=>b.dataset.category===initial);match?.click();}
});

/* Phase 2: progressive motion enhancement. */
function initLearenMotion() {
  'use strict';
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (media?.matches) return;
  const pending = new Set();
  const runningCounters = new Map();
  let observer = null, metrics = null, filterObserver = null, scrollFrame = 0, stopped = false;
  let bar = null;
  const reveal = (el, animate = true) => {
    pending.delete(el);
    el.classList.remove('lr-pending');
    if (animate && !stopped) el.classList.add('lr-reveal');
    observer?.unobserve(el);
  };
  const revealFocus = (event) => {
    let el = event.target.closest?.('.lr-pending');
    while (el) {
      reveal(el, false);
      el = el.parentElement?.closest('.lr-pending');
    }
  };
  const counter = (el) => {
    const original = el.textContent.trim();
    const match = /^(\d+(?:\.\d+)?)([kKmM%]?)(\+?)$/.exec(original);
    if (!match || stopped) return;
    const end = Number(match[1]), decimals = (match[1].split('.')[1] || '').length;
    if (!Number.isFinite(end) || end === 0) return;
    const started = performance.now();
    const state = { original, frame: 0 };
    runningCounters.set(el, state);
    const tick = (now) => {
      if (stopped) return;
      const p = Math.min(1, (now - started) / 1050);
      const value = end * (1 - Math.pow(1 - p, 3));
      el.textContent = p === 1 ? original : value.toFixed(decimals) + match[2] + match[3];
      if (p < 1) state.frame = requestAnimationFrame(tick);
      else runningCounters.delete(el);
    };
    state.frame = requestAnimationFrame(tick);
  };
  const scrollUpdate = () => {
    scrollFrame = 0;
    if (!bar || stopped) return;
    const max = root.scrollHeight - root.clientHeight;
    const fraction = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    bar.style.transform = 'scaleX(' + fraction + ')';
  };
  const queueScroll = () => {
    if (!scrollFrame && !stopped) scrollFrame = requestAnimationFrame(scrollUpdate);
  };
  const cleanup = () => {
    stopped = true;
    observer?.disconnect();
    metrics?.disconnect();
    filterObserver?.disconnect();
    for (const el of pending) el.classList.remove('lr-pending');
    pending.clear();
    document.querySelectorAll('.lr-reveal,.lr-progress-run').forEach(el => el.classList.remove('lr-reveal','lr-progress-run'));
    for (const [el,state] of runningCounters) {
      cancelAnimationFrame(state.frame);
      el.textContent = state.original;
    }
    runningCounters.clear();
    if (scrollFrame) cancelAnimationFrame(scrollFrame);
    window.removeEventListener('scroll',queueScroll);
    window.removeEventListener('resize',queueScroll);
    document.removeEventListener('focusin',revealFocus);
    root.classList.remove('lr-motion');
    bar?.remove();
  };
  try {
    root.classList.add('lr-motion');
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
      }, { threshold: 0, rootMargin: '0px 0px -8px 0px' });
      const targets = new Map();
      const add = (el, delay=0, effect='up') => {
        if (!el || el.closest('[hidden],.hero,.page-banner,.site-header,.slide')) return;
        if (el.getClientRects().length === 0 || targets.has(el)) return;
        targets.set(el,{delay:Math.min(delay,500),effect});
      };
      // Reveal headings and CTA separately, as in the source Elementor kit.
      document.querySelectorAll('.section-head').forEach(head=>{
        [...head.children].forEach((el,i)=>add(el,i*120,'down'));
      });
      // Reveal the photo as one unit; stagger the adjacent copy at widget level.
      document.querySelectorAll('.section .split').forEach(split=>{
        [...split.children].forEach((column,i)=>{
          if (column.matches('.organic,.media-play,.image-slot')) {
            add(column,100,i===0?'rotate-left':'rotate-right');
            return;
          }
          if (column.matches('.form-card')) {
            add(column,140,'zoom');
            return;
          }
          const children=[...column.children];
          if (!children.length) { add(column,i*100,'up'); return; }
          children.forEach((el,j)=>{
            if (el.matches('.stat-grid,.grid,.faq-list,.catalog')) return;
            const effect=el.matches('h1,h2')?'down':el.matches('.phone')?'right':el.matches('.contact-support-photo')?'zoom':'up';
            add(el,j*90,effect);
          });
        });
      });
      document.querySelectorAll('.section .grid,.section .catalog,.stat-grid').forEach(grid=>{
        [...grid.children].forEach((el,i)=>{
          const effect=el.matches('.category,.team-card,[data-gallery],.stat')?'zoom':'up';
          add(el,(i%6)*85,effect);
        });
      });
      document.querySelectorAll('.faq-list > details,.filter-row,.footer-grid > div').forEach((el,i)=>add(el,(i%5)*85));
      document.querySelectorAll('.section > .wrap > .form-card').forEach(el=>add(el,100,'zoom'));
      document.querySelectorAll('.under-grid,.copyright').forEach(el=>add(el,100));
      // No nested pending nodes: card contents are animated by CSS after their parent enters.
      for (const [el,settings] of targets) {
        if ([...targets.keys()].some(other=>other!==el && other.contains(el))) continue;
        el.dataset.lrEffect=settings.effect;
        el.style.setProperty('--lr-delay',settings.delay+'ms');
        const rect=el.getBoundingClientRect();
        if (rect.top >= window.innerHeight - 12) {
          observer.observe(el);
          pending.add(el);
          el.classList.add('lr-pending');
        } else if (rect.bottom>0) reveal(el);
      }
      document.addEventListener('focusin',revealFocus);
      // Filtering may expose cards that were hidden when motion was initialized.
      // Re-register only newly visible cards; never hide a result already on screen.
      if ('MutationObserver' in window && document.querySelector('[data-filters]')) {
        filterObserver = new MutationObserver(records=>{
          for (const {target:el} of records) {
            if (!el.matches('[data-course]') || el.hidden) continue;
            if (pending.has(el)) { reveal(el,false); continue; }
            if (!el.dataset.lrEffect) {
              el.dataset.lrEffect='up';
              el.style.setProperty('--lr-delay','0ms');
              if (el.getBoundingClientRect().top < window.innerHeight) reveal(el);
              else { observer.observe(el); pending.add(el); el.classList.add('lr-pending'); }
            }
          }
        });
        document.querySelectorAll('[data-course]').forEach(el=>filterObserver.observe(el,{attributes:true,attributeFilter:['hidden']}));
      }

      metrics = new IntersectionObserver(entries=>{
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          metrics.unobserve(entry.target);
          if (stopped) continue;
          if (entry.target.matches('.track > span')) entry.target.classList.add('lr-progress-run');
          else counter(entry.target);
        }
      },{ threshold:0.25 });
      document.querySelectorAll('.stat strong,.track > span').forEach(el=>metrics.observe(el));
    }
    if (document.querySelector('.site-header') && document.querySelector('.site-footer')) {
      bar = document.createElement('div');
      bar.className = 'lr-scroll-progress';
      bar.setAttribute('aria-hidden','true');
      document.body.append(bar);
      window.addEventListener('scroll',queueScroll,{passive:true});
      window.addEventListener('resize',queueScroll,{passive:true});
      queueScroll();
    }
    const handlePreference = (event) => { if (event.matches) cleanup(); };
    if (media?.addEventListener) media.addEventListener('change',handlePreference);
    else if (media?.addListener) media.addListener(handlePreference);
  } catch (error) {
    cleanup();
    console.warn('Learen motion disabled:',error);
  }
}
document.addEventListener('DOMContentLoaded', initLearenMotion, { once:true });


/* Generated image batches: only request declared assets; retain the local fallback on failure. */
function initLearenImages() {
  const prepared = new Set(["hero-trainer.webp","welcome-learner.webp","testimonial-learners.webp","learning-progress.webp","course-python.webp","course-business.webp","course-lifestyle.webp","course-language.webp","course-design.webp","course-science.webp","portrait-linda-bacote.webp","portrait-jane-cooper.webp","portrait-martin-scorsese.webp","portrait-jessica-hische.webp","portrait-devon-lane.webp","portrait-degrass-tyson.webp","news-coding.webp","news-workshop.webp","news-data-science.webp","faq-support.webp","hero-alternate.webp","why-learning.webp","about-teacher.webp","services-learning.webp","services-beginner.webp","services-pleasure.webp","gallery-1.webp","gallery-2.webp","gallery-3.webp","gallery-4.webp","gallery-5.webp","gallery-6.webp","gallery-7.webp","gallery-8.webp","gallery-9.webp"]);
  const pending = new Map();
  const load = (img) => {
    const path = img.dataset.image;
    if (!path || img.dataset.ready === 'true' || !prepared.has(path.split('/').pop())) return;
    if (!/^(?:\.\.\/)?assets\/images\/[a-z0-9-]+\.webp$/.test(path)) return;
    const url = new URL(path, document.baseURI).href;
    if (!pending.has(url)) {
      pending.set(url, new Promise(resolve => {
        const probe = new Image();
        probe.onload = () => resolve(true);
        probe.onerror = () => resolve(false);
        probe.src = url;
      }));
    }
    pending.get(url).then(ok => {
      if (!ok || !img.isConnected) return;
      img.src = path;
      img.dataset.ready = 'true';
    });
  };
  const images = [...document.querySelectorAll('img[data-image]')];
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      load(entry.target);
    });
  }, { rootMargin: '300px 0px' }) : null;
  images.forEach(img => {
    if (img.dataset.ready === 'true' || !prepared.has((img.dataset.image || '').split('/').pop())) return;
    if (!observer || img.getAttribute('loading') !== 'lazy') load(img);
    else observer.observe(img);
  });
}
document.addEventListener('DOMContentLoaded', initLearenImages, { once: true });


/* Phase 3: AI category icons. Preserve the original SVG until an asset loads. */
function initLearenCategoryIcons() {
  const source = document.querySelector('script[src$="assets/js/site.js"]');
  if (!source) return;
  const imageDirectory = new URL('../images/', source.src);
  const mapping = new Map([["science & research","category-science.webp"],["web development","category-web-development.webp"],["ux/ui design","category-ui-ux.webp"],["music composer","category-music.webp"],["language learning","category-language.webp"],["business & management","category-business.webp"],["creative art & design","category-art-design.webp"],["professional skills","category-professional-skills.webp"]]);
  const load = (card) => {
    const title = card.querySelector('h3')?.textContent.trim().toLowerCase();
    const name = mapping.get(title);
    const icon = card.querySelector('.icon');
    if (!name || !icon || icon.querySelector('.category-art')) return;
    const img = new Image();
    img.className = 'category-art';
    img.alt = '';
    img.width = 384;
    img.height = 384;
    img.decoding = 'async';
    img.onload = () => {
      if (!icon.isConnected || icon.querySelector('.category-art')) return;
      icon.append(img);
      icon.classList.add('category-art-ready');
    };
    img.src = new URL(name, imageDirectory).href;
  };
  const cards = document.querySelectorAll('.card.category');
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      load(entry.target);
    }
  }, {rootMargin: '250px 0px'}) : null;
  cards.forEach(card => observer ? observer.observe(card) : load(card));
}
document.addEventListener('DOMContentLoaded', initLearenCategoryIcons, {once:true});


/* Batch 06: decorative artwork, loaded only for matching sections. */
function initLearenDecorations() {
  const source = document.querySelector('script[src$="assets/js/site.js"]');
  if (!source) return;
  const imageDirectory = new URL('../images/', source.src);
  const groups = [
    ['.hero.doodles', 'waves', 'dots'],
    ['#categories.doodles', 'book', 'graduation-cap'],
    ['#testimonials.doodles', 'paper-plane', 'pencil'],
    ['.booking.doodles', 'lightbulb', 'book-stack']
  ];
  const cache = new Map();
  const prepare = (name) => {
    if (!cache.has(name)) cache.set(name, new Promise(resolve => {
      const image = new Image();
      const url = new URL('doodle-' + name + '.webp', imageDirectory).href;
      image.onload = () => resolve(url);
      image.onerror = () => resolve(null);
      image.src = url;
    }));
    return cache.get(name);
  };
  groups.forEach(([selector, first, second]) => {
    document.querySelectorAll(selector).forEach(section => {
      [[first,'before'],[second,'after']].forEach(([name,side]) => {
        prepare(name).then(url => {
          if (!url || !section.isConnected) return;
          section.style.setProperty('--lr-decor-' + side, 'url("' + url + '")');
          section.classList.add('lr-decor-' + side);
        });
      });
    });
  });
}
document.addEventListener('DOMContentLoaded', initLearenDecorations, { once: true });


/* Batch 07 — responsive edge artwork, with the existing footer SVG as fallback. */
function initLearenFooterArt() {
  const source = document.querySelector('script[src$="assets/js/site.js"]');
  if (!source) return;
  const directory = new URL('../images/', source.src);
  const groups = [
    {selector:'.site-footer', assets:[
      ['footer-book-stack.webp','lr-footer-stack',480],
      ['footer-graduate.webp','lr-footer-graduate',480],
      ['footer-academic.webp','lr-footer-academic',480]
    ]},
    {selector:'.page-banner',assets:[
      ['doodle-flight-path.webp','lr-banner-flight',320],
      ['doodle-sparkles.webp','lr-banner-sparkles',320]
    ]}
  ];
  const load = (section, assets) => {
    assets.forEach(([filename, className, size]) => {
      if (section.querySelector('.'+className)) return;
      const img = new Image();
      img.className = 'lr-edge-art ' + className;
      img.alt = '';
      img.setAttribute('aria-hidden','true');
      img.width = size;
      img.height = size;
      img.decoding = 'async';
      img.onload = () => {
        if (!section.isConnected || section.querySelector('.'+className)) return;
        section.append(img);
        if (className === 'lr-footer-stack') section.classList.add('lr-footer-art-ready');
      };
      img.src = new URL(filename,directory).href;
    });
  };
  groups.forEach(({selector,assets}) => {
    const sections = document.querySelectorAll(selector);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        load(entry.target,assets);
      });
    },{rootMargin:'300px 0px'}) : null;
    sections.forEach(section => observer ? observer.observe(section) : load(section,assets));
  });
}
document.addEventListener('DOMContentLoaded',initLearenFooterArt,{once:true});
