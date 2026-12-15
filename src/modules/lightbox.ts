import { makePlayer, Player } from './videoPlayer';
import { getVideoMeta } from './secureMedia';

export interface PreviewBox {
  open: (idx: number, mode?: 'image' | 'video') => void;
  close: () => void;
  refresh: () => void;
}

// بتشغل نافذة معاينة الصور والفيديوهات والتنقل بين المشاريع
export function initLightbox(): PreviewBox {
  const lb = document.getElementById('imgPreviewModal');
  const lbImg = document.getElementById('lbImg') as HTMLImageElement | null;
  const lbTitle = document.getElementById('lbTitle');
  const lbCount = document.getElementById('lbCount');
  const lbVisit = document.getElementById('lbVisit') as HTMLAnchorElement | null;
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbStage = document.getElementById('lbStage');
  const modeSwitch = document.getElementById('lbModeSwitch');
  const modeImg = document.getElementById('lbModeImg');
  const modeVid = document.getElementById('lbModeVid');
  const player: Player = makePlayer();
  const track = document.getElementById('projectsTrack');
  const getCards = () => Array.from(document.querySelectorAll<HTMLElement>('#work .p-card'));

  let activeIdx = 0;
  let activeMode: 'image' | 'video' = 'image';

  // بتجهز المعاينة (صورة أو فيديو) حسب رقم المشروع (idx) والنوع (mode)
  function showPreview(idx: number, mode: 'image' | 'video'): void {
    const cards = getCards();
    if (!cards.length || !lbImg) return;
    activeIdx = (idx + cards.length) % cards.length;
    const card = cards[activeIdx];
    const img = card.querySelector<HTMLImageElement>('.p-media img');
    const titleEl = card.querySelector<HTMLElement>('.p-body > h3');
    const linkEl = card.querySelector<HTMLAnchorElement>('.p-link');
    const brand = card.getAttribute('data-brand') || '';
    if (lb && brand) lb.setAttribute('data-brand', brand);

    const meta = getVideoMeta(activeIdx);
    const imgSrc = img?.getAttribute('src') || '';
    const imgAlt = img?.getAttribute('alt') || '';
    activeMode = mode === 'video' && meta.hasVideo ? 'video' : 'image';

    if (modeSwitch) {
      modeSwitch.hidden = !meta.hasVideo;
      modeImg?.classList.toggle('active', activeMode === 'image');
      modeVid?.classList.toggle('active', activeMode === 'video');
    }

    if (activeMode === 'video') {
      lbImg.hidden = true;
      player.load(activeIdx, imgSrc, meta.duration);
    } else {
      player.stop();
      lbImg.hidden = false;
      lbImg.src = imgSrc;
      lbImg.alt = imgAlt;
    }

    if (lbTitle && titleEl) lbTitle.textContent = titleEl.textContent || '';
    if (lbCount) lbCount.textContent = `${activeIdx + 1} / ${cards.length}`;
    if (lbVisit && linkEl) {
      const href = linkEl.getAttribute('href') || '';
      lbVisit.href = href || '#';
      lbVisit.style.display = href.startsWith('http') ? '' : 'none';
    }
  }

  // بتتنقل بين المشاريع الظاهرة فقط عشان تحترم الفلتر الحالي (delta: 1 أو -1)
  function step(delta: number): void {
    const cards = getCards();
    if (!cards.length) return;
    const visible = cards.map((c, i) => ({ c, i })).filter(({ c }) => !c.hidden);
    if (visible.length > 1) {
      const pos = visible.findIndex(({ i }) => i === activeIdx);
      const next = pos === -1 ? 0 : (pos + delta + visible.length) % visible.length;
      showPreview(visible[next].i, activeMode);
    } else {
      showPreview(activeIdx + delta, activeMode);
    }
  }

  function open(idx: number, mode: 'image' | 'video' = 'image'): void {
    if (!lb) return;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    showPreview(idx, mode);
  }

  function close(): void {
    if (!lb) return;
    player.stop();
    lb.hidden = true;
    document.body.style.overflow = '';
  }

  track?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const openBtn = target.closest<HTMLElement>('[data-open-mode]');
    if (openBtn) {
      e.preventDefault();
      const card = openBtn.closest<HTMLElement>('.p-card');
      const cards = getCards();
      const idx = card ? cards.indexOf(card) : Number(openBtn.getAttribute('data-open-idx') || 0);
      open(Math.max(0, idx), (openBtn.getAttribute('data-open-mode') || 'image') as 'image' | 'video');
      return;
    }
    const mediaBtn = target.closest<HTMLElement>('.p-media-link');
    if (mediaBtn) {
      e.preventDefault();
      const card = mediaBtn.closest<HTMLElement>('.p-card');
      const cards = getCards();
      const idx = card ? cards.indexOf(card) : Number(mediaBtn.getAttribute('data-preview-idx') || 0);
      open(Math.max(0, idx), 'image');
    }
  });

  modeImg?.addEventListener('click', () => showPreview(activeIdx, 'image'));
  modeVid?.addEventListener('click', () => showPreview(activeIdx, 'video'));
  lbClose?.addEventListener('click', close);
  lbPrev?.addEventListener('click', (e) => {
    e.stopPropagation();
    step(-1);
  });
  lbNext?.addEventListener('click', (e) => {
    e.stopPropagation();
    step(1);
  });
  lb?.addEventListener('click', (e) => {
    if (e.target === lb || e.target === lbStage) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') {
      const wrap = player.getWrap();
      if (wrap && document.fullscreenElement === wrap && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else {
        close();
      }
      return;
    }
    const wrap = player.getWrap();
    const video = player.getVideo();
    if (activeMode === 'video' && wrap && !wrap.hidden) {
      if (e.code === 'Space' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        player.toggle();
        return;
      }
      if (e.key === 'j' || e.key === 'J') {
        if (video) video.currentTime = Math.max(0, video.currentTime - 5);
        return;
      }
      if (e.key === 'l' || e.key === 'L') {
        if (video) video.currentTime = Math.min(video.duration || video.currentTime + 5, video.currentTime + 5);
        return;
      }
    }
    const isLtr = document.documentElement.dir === 'ltr';
    if (e.key === 'ArrowRight') step(isLtr ? 1 : -1);
    else if (e.key === 'ArrowLeft') step(isLtr ? -1 : 1);
  });

  return {
    open,
    close,
    refresh: () => {
      if (lb && !lb.hidden) showPreview(activeIdx, activeMode);
    },
  };
}
