const CARD_SEL = '.p-card, .s-card, .editor, .form-card, .c-item';

// بتدي الكروت حركة خفيفة وقت الضغط وتلغيها لو المستخدم بيسكرول
export function initCards(): void {
  let popTimer = 0;
  let startX = 0;
  let startY = 0;
  let activeCard: HTMLElement | null = null;

  const clearPop = (card: HTMLElement | null, delay: number) => {
    if (!card) return;
    clearTimeout(popTimer);
    popTimer = window.setTimeout(() => card.classList.remove('card-pop'), delay);
  };

  document.addEventListener('pointerdown', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const card = target.closest<HTMLElement>(CARD_SEL);
    if (!card) return;
    // بنتجاهل كروت المشاريع عشان السحب الأفقي مايتلخبطش مع الضغط، وبنتجاهل حقول الكتابة
    if (card.closest('.projects-carousel')) return;
    if (card.classList.contains('form-card') && target.closest('input, select, textarea, button, a')) return;
    startX = e.clientX;
    startY = e.clientY;
    if (activeCard && activeCard !== card) activeCard.classList.remove('card-pop');
    activeCard = card;
    clearTimeout(popTimer);
    card.classList.add('card-pop');
  });

  document.addEventListener(
    'pointermove',
    (e) => {
      if (!activeCard) return;
      // لو الصباع اتحرك مسافة كبيرة يبقى المستخدم بيسكرول مش بيضغط
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
        activeCard.classList.remove('card-pop');
        activeCard = null;
      }
    },
    { passive: true }
  );

  document.addEventListener('pointerup', () => {
    if (!activeCard) return;
    clearPop(activeCard, 280);
    activeCard = null;
  });

  document.addEventListener('pointercancel', () => {
    if (!activeCard) return;
    clearPop(activeCard, 100);
    activeCard = null;
  });
}
