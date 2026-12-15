let typeTimer: number | null = null;

// بتشغل تأثير الكتابة والمسح المتحرك في جملة الهيرو (phrases: قائمة الجمل باللغة الحالية)
export function startTyping(phrases: string[]): void {
  const target = document.querySelector<HTMLElement>('.kicker-typed');
  if (!target || !phrases.length) return;
  if (typeTimer) {
    clearTimeout(typeTimer);
    typeTimer = null;
  }
  let pIdx = 0;
  let cIdx = 0;
  let deleting = false;
  target.textContent = '';

  function tick() {
    if (!target) return;
    const chars = Array.from(phrases[pIdx]);
    if (!deleting) {
      cIdx++;
      target.textContent = chars.slice(0, cIdx).join('');
      if (cIdx >= chars.length) {
        deleting = true;
        typeTimer = window.setTimeout(tick, 1900);
        return;
      }
      typeTimer = window.setTimeout(tick, 45 + Math.random() * 30);
    } else {
      cIdx--;
      target.textContent = chars.slice(0, cIdx).join('');
      if (cIdx <= 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        typeTimer = window.setTimeout(tick, 320);
        return;
      }
      typeTimer = window.setTimeout(tick, 24);
    }
  }
  typeTimer = window.setTimeout(tick, 350);
}

export interface CarouselCtrl {
  update: () => void;
  reset: () => void;
}

// بتشغل أزرار تصفية المشاريع حسب التصنيف وتحدث العداد (carousel: أداة التحكم في الشريط)
export function initFilters(carousel: CarouselCtrl): void {
  const bar = document.getElementById('workFilters');
  const grid = document.querySelector<HTMLElement>('#work .projects-grid');
  if (!bar || !grid) return;
  const buttons = Array.from(bar.querySelectorAll<HTMLButtonElement>('.wf-btn'));
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('.p-card'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      cards.forEach((card) => {
        const match = filter === 'all' || (card.getAttribute('data-cat') || '') === filter;
        card.hidden = !match;
        if (match) {
          card.classList.add('in');
          card.classList.remove('wf-pop');
          // بنعيد حساب التخطيط عشان أنيميشن الظهور يشتغل من الأول بعد الفلترة
          void card.offsetWidth;
          card.classList.add('wf-pop');
        }
      });
      carousel.reset();
      carousel.update();
    });
  });
}

// بتشغل شريط المشاريع الأفقي بالسحب والأسهم وترجع دوال التحديث والإرجاع للبداية
export function initCarousel(): CarouselCtrl {
  const track = document.getElementById('projectsTrack') as HTMLElement | null;
  const prevBtn = document.getElementById('workPrevBtn') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('workNextBtn') as HTMLButtonElement | null;
  const curEl = document.getElementById('workCurrentIdx');
  const totalEl = document.getElementById('workTotalCount');
  if (!track) return { update: () => {}, reset: () => {} };

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  let dragged = false;
  let activeIdx = 0;
  let ticking = false;

  const visibleCards = () =>
    Array.from(track.querySelectorAll<HTMLElement>('.p-card')).filter((c) => !c.hidden);

  const update = () => {
    ticking = false;
    const cards = visibleCards();
    if (totalEl) totalEl.textContent = String(cards.length || 1);
    if (!cards.length) {
      activeIdx = 0;
      if (curEl) curEl.textContent = '0';
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      return;
    }
    const trackRect = track.getBoundingClientRect();
    const isRtl = document.documentElement.dir === 'rtl';
    const anchorX = isRtl ? trackRect.right - 20 : trackRect.left + 20;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, idx) => {
      const r = card.getBoundingClientRect();
      const edge = isRtl ? r.right : r.left;
      const dist = Math.abs(edge - anchorX);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    activeIdx = closest;
    if (curEl) curEl.textContent = String(closest + 1);
    if (prevBtn) prevBtn.disabled = closest <= 0;
    if (nextBtn) nextBtn.disabled = closest >= cards.length - 1;
  };

  const step = (dir: number) => {
    const cards = visibleCards();
    if (!cards.length) return;
    const target = Math.max(0, Math.min(activeIdx + dir, cards.length - 1));
    const card = cards[target];
    if (!card) return;
    const trackRect = track.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const isRtl = document.documentElement.dir === 'rtl';
    const dx = isRtl ? cardRect.right - trackRect.right + 6 : cardRect.left - trackRect.left - 6;
    track.scrollBy({ left: dx, behavior: 'smooth' });
  };

  const reset = () => track.scrollTo({ left: 0, behavior: 'smooth' });

  prevBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    step(-1);
  });
  nextBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    step(1);
  });

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    isDown = true;
    dragged = false;
    startX = e.clientX;
    scrollStart = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) dragged = true;
      track.scrollLeft = scrollStart - dx;
    },
    { passive: true }
  );

  const stopDrag = () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('is-dragging');
    // مهلة بسيطة عشان لو المستخدم سحب الشريط مايفتحش الكارت بالغلط أول ما يسيب الماوس
    window.setTimeout(() => {
      dragged = false;
    }, 80);
  };
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);

  track.addEventListener(
    'click',
    (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  track.addEventListener('keydown', (e) => {
    const isRtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(isRtl ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(isRtl ? 1 : -1);
    }
  });

  track.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();

  return { update, reset };
}

// بتشغل التنقل، شريط التقدم، منيو الموبايل، وأنيميشن الظهور مع السكرول
export function initNav(): void {
  const header = document.getElementById('header');
  const toTop = document.getElementById('toTop');
  const ring = document.getElementById('toTopRing') as SVGCircleElement | null;
  const progress = document.getElementById('scrollProgress');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#navLinks a'));
  let ticking = false;

  const updateScroll = () => {
    ticking = false;
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 40);
    toTop?.classList.toggle('show', y > 320);
    if (y < 100) {
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#intro'));
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, y / maxScroll));
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    if (ring) ring.style.strokeDashoffset = String((1 - ratio) * 100);
  };

  // بنستخدم requestAnimationFrame عشان تحديث السكرول يكون سلس ومايتقلش الصفحة
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScroll();

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        }
      });
    },
    { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
  );
  links.forEach((a) => {
    const id = a.getAttribute('href')?.replace('#', '') || '';
    const sec = id ? document.getElementById(id) : null;
    if (sec) spy.observe(sec);
  });

  toTop?.addEventListener('click', () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  const closeMenu = () => {
    if (!navLinks || !burger) return;
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  };

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('click', (e) => {
      const target = e.target as Node;
      if (navLinks.classList.contains('open') && !navLinks.contains(target) && !burger.contains(target)) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
    });
  }

  const startReveal = () => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add('in');
      else obs.observe(el);
    });
  };

  if (document.body.classList.contains('site-intro-active') && !document.body.classList.contains('site-entered')) {
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      startReveal();
    };
    window.addEventListener('site:entered', run, { once: true });
    window.setTimeout(run, 3800);
  } else {
    startReveal();
  }

  // بنكرر عناصر الشريط المتحرك مرة واحدة عشان اللفة تفضل مستمرة من غير فراغ
  const ticker = document.getElementById('tickerTrack');
  if (ticker && !ticker.dataset.duped) {
    ticker.innerHTML += ticker.innerHTML;
    ticker.dataset.duped = '1';
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
