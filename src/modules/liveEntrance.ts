import { getLang } from './i18n';

// بتفتح سكرول الصفحة وتبلغ باقي أجزاء الموقع إن شاشة الدخول خلصت
function markEntered(): void {
  document.documentElement.classList.remove('site-intro-active');
  document.body.classList.remove('site-intro-active');
  if (!document.body.classList.contains('site-entered')) {
    document.body.classList.add('site-entered');
    window.dispatchEvent(new CustomEvent('site:entered'));
  }
}

// بتشغل شاشة الدخول الترحيبية وتسمح بتخطيها بالضغط أو الكيبورد
export function initIntro(): void {
  const intro = document.getElementById('siteIntro');
  const nameEl = document.getElementById('siteIntroName');
  const subEl = document.getElementById('siteIntroSub');

  if (!intro) {
    markEntered();
    return;
  }

  const isEn = getLang() === 'en';
  if (nameEl) nameEl.textContent = isEn ? 'Mahmoud Medhat' : 'محمود مدحت';
  if (subEl) subEl.textContent = isEn ? 'Student & Web Developer' : 'طالب ومطور ويب';
  intro.setAttribute('aria-label', isEn ? 'Skip entrance screen' : 'تخطي شاشة الدخول');

  const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const dur = reduced ? 1650 : 2500;
  intro.style.setProperty('--intro-duration', `${dur - 150}ms`);

  document.documentElement.classList.add('site-intro-active');
  document.body.classList.add('site-intro-active');

  const mountedAt = performance.now();
  let started = false;
  let finished = false;
  let removed = false;
  let startTimer = 0;
  let autoTimer = 0;
  let removeTimer = 0;
  let startX = 0;
  let startY = 0;
  let down = false;

  const cleanup = () => {
    if (removed) return;
    removed = true;
    window.clearTimeout(removeTimer);
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('pageshow', onPageShow);
    intro.remove();
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(startTimer);
    window.clearTimeout(autoTimer);
    intro.classList.add('is-leaving');
    markEntered();
    intro.addEventListener(
      'transitionend',
      (e: TransitionEvent) => {
        if (e.target === intro && e.propertyName === 'opacity') cleanup();
      },
      { once: true }
    );
    removeTimer = window.setTimeout(cleanup, 700);
  };

  const play = () => {
    if (started || finished) return;
    started = true;
    window.clearTimeout(startTimer);
    void intro.offsetWidth;
    intro.classList.add('is-playing');
    autoTimer = window.setTimeout(finish, dur);
  };

  intro.addEventListener(
    'pointerdown',
    (e: PointerEvent) => {
      down = true;
      startX = e.clientX;
      startY = e.clientY;
    },
    { passive: true }
  );

  intro.addEventListener(
    'pointerup',
    (e: PointerEvent) => {
      if (!down) return;
      down = false;
      // بنمنع التخطي في أول 220 مللي ثانية عشان لو المستخدم داس بالغلط وقت فتح الصفحة
      if (performance.now() - mountedAt < 220) return;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) <= 24) finish();
    },
    { passive: true }
  );

  intro.addEventListener('pointercancel', () => {
    down = false;
  });

  intro.addEventListener('click', () => {
    if (performance.now() - mountedAt < 220) return;
    finish();
  });

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      finish();
    }
  };

  const onPageShow = (e: PageTransitionEvent) => {
    if (e.persisted && !finished) finish();
  };

  window.addEventListener('keydown', onKey);
  window.addEventListener('pageshow', onPageShow);

  requestAnimationFrame(() => requestAnimationFrame(play));
  startTimer = window.setTimeout(play, 80);
  window.setTimeout(finish, dur + 1200);
}
