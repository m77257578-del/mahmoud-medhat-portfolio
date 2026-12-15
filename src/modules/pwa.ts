// بتشغل بانر تثبيت التطبيق على الموبايل أو الكمبيوتر وتتابع حالة الإنترنت
export function initPwa(): void {
  // وقت التطوير بنلغي تسجيل Service Worker القديم عشان مايكيشش ملفات قديمة ويعطل التحديث
  if (import.meta.env.DEV && 'serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => regs.forEach((reg) => void reg.unregister()))
      .catch(() => {});
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) => keys.filter((k) => k.includes('workbox-precache')).forEach((k) => void caches.delete(k)))
        .catch(() => {});
    }
  }

  const banner = document.getElementById('pwaBanner');
  const installBtn = document.getElementById('pwaInstallBtn');
  const dismissBtn = document.getElementById('pwaDismissBtn');
  const modal = document.getElementById('installGuideModal');
  const modalClose = document.getElementById('pwaModalClose');
  const modalDone = document.getElementById('pwaModalDone');
  const offlineToast = document.getElementById('offlineToast');

  const syncOnline = () => {
    const offline = !navigator.onLine;
    if (offlineToast) offlineToast.hidden = !offline;
    document.body.classList.toggle('is-offline', offline);
  };
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();

  if (!banner) return;

  let promptEv: any = null;
  let dismissed = false;

  const isStandalone = () =>
    Boolean(window.matchMedia?.('(display-mode: standalone)').matches) ||
    Boolean((window.navigator as any).standalone);

  const isIOS = () =>
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const showBanner = () => {
    if (dismissed || isStandalone()) return;
    banner.hidden = false;
    requestAnimationFrame(() => banner.classList.add('show'));
  };

  const hideBanner = () => {
    banner.classList.remove('show');
    banner.hidden = true;
  };

  const markInstalled = (save: boolean) => {
    hideBanner();
    if (modal) modal.hidden = true;
    if (save) {
      try {
        localStorage.setItem('pwa_installed', 'true');
      } catch {}
    }
  };

  let installed = isStandalone();
  try {
    if (localStorage.getItem('pwa_installed') === 'true') installed = true;
  } catch {}

  if (installed) {
    hideBanner();
  } else if (isIOS()) {
    window.setTimeout(showBanner, 1800);
  }

  const openGuide = () => {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeGuide = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    promptEv = e;
    showBanner();
  });

  window.addEventListener('appinstalled', () => {
    promptEv = null;
    markInstalled(true);
  });

  installBtn?.addEventListener('click', async () => {
    if (promptEv) {
      try {
        await promptEv.prompt();
        const choice = await promptEv.userChoice;
        if (choice.outcome === 'accepted') markInstalled(true);
      } catch {
        openGuide();
      } finally {
        promptEv = null;
      }
    } else {
      openGuide();
    }
  });

  dismissBtn?.addEventListener('click', () => {
    dismissed = true;
    hideBanner();
  });
  modalClose?.addEventListener('click', closeGuide);
  modalDone?.addEventListener('click', () => {
    closeGuide();
    markInstalled(true);
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeGuide();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeGuide();
  });
}
