// معادلة تهدئة للحركة عشان العد يبدأ سريع ويهدى قرب الرقم النهائي (x: نسبة التقدم من 0 لـ 1)
function easeOut(x: number): number {
  return 1 - Math.pow(1 - x, 3);
}

// بتعد الأرقام في كروت الإحصائيات أول ما قسم الهيرو يظهر بعد شاشة الدخول
export function initStats(): void {
  const wrap = document.getElementById('heroStats');
  if (!wrap) return;
  const cards = Array.from(wrap.querySelectorAll<HTMLElement>('.h-stat-card'));
  const defaults = [5, 10, 99];
  let done = false;

  const runCount = () => {
    if (done) return;
    done = true;
    cards.forEach((card, i) => {
      const numEl = card.querySelector<HTMLElement>('.h-stat-num');
      if (!numEl) return;
      const target = Number(card.getAttribute('data-target') || 0) || (defaults[i] ?? 0);
      const dur = target >= 100 ? 1700 : 1400;
      const start = performance.now() + i * 120;
      numEl.textContent = '0';

      const tick = (now: number) => {
        if (now < start) {
          requestAnimationFrame(tick);
          return;
        }
        const p = Math.min(1, (now - start) / dur);
        numEl.textContent = p < 1 ? String(Math.min(target, Math.floor(easeOut(p) * target))) : String(target);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  const watchVisible = () => {
    const go = () => setTimeout(runCount, 150);
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            go();
            obs.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(wrap);
      setTimeout(go, 400);
    } else {
      go();
    }
  };

  if (document.body.classList.contains('site-intro-active') && !document.body.classList.contains('site-entered')) {
    let started = false;
    const onEnter = () => {
      if (started) return;
      started = true;
      watchVisible();
    };
    window.addEventListener('site:entered', onEnter, { once: true });
    window.setTimeout(onEnter, 3800);
  } else {
    watchVisible();
  }
}
