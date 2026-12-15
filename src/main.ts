import './style.css';
import { getLang, setLang, t } from './modules/i18n';
import { initCarousel, initFilters, initNav, startTyping } from './modules/navigation';
import { initContact, syncContactLang } from './modules/contact';
import { initPwa } from './modules/pwa';
import { initCards } from './modules/cardInteractions';
import { initStats } from './modules/heroStats';
import { renderApp } from './views/renderApp';
import { initIntro } from './modules/liveEntrance';
import { initDetails, showDetails } from './modules/projectDetails';
import { initLightbox, PreviewBox } from './modules/lightbox';
import { Language } from './types';

let lightbox: PreviewBox | null = null;

function setText(id: string, val: string): void {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setAria(id: string, val: string): void {
  const el = document.getElementById(id);
  if (el) el.setAttribute('aria-label', val);
}

// بتغيّر نص الزر مع الحفاظ على أيقونة الـ SVG جواه (el: الزر، label: النص الجديد)
function setBtnText(el: HTMLElement | null, label: string): void {
  if (!el) return;
  const svg = el.querySelector('svg');
  el.textContent = label + ' ';
  if (svg) el.appendChild(svg);
}

// بتطبق اللغة المختارة (عربي أو إنجليزي) على كل عناصر الصفحة والـ SEO
function applyLang(lang: Language): void {
  setLang(lang);
  const cur = getLang();
  const tr = t();

  document.documentElement.lang = cur;
  document.documentElement.dir = cur === 'en' ? 'ltr' : 'rtl';
  document.title = tr.title;

  document.querySelector('meta[name="description"]')?.setAttribute('content', tr.desc);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', tr.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', tr.desc);
  document.querySelector('meta[property="og:site_name"]')?.setAttribute('content', tr.title);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', tr.title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', tr.desc);

  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.setAttribute('data-lang', cur);
    langBtn.setAttribute('aria-label', tr.langAria);
    langBtn.setAttribute('title', tr.langAria);
  }
  setAria('burger', tr.burgerAria);

  document.querySelectorAll<HTMLElement>('.logo').forEach((logo, i) => {
    const sp = logo.querySelector('span');
    if (sp) sp.innerHTML = tr.logoName;
    if (i === 0) logo.setAttribute('aria-label', tr.logoAria);
  });

  document.querySelectorAll('#navLinks a').forEach((a, i) => {
    if (tr.nav[i]) a.textContent = tr.nav[i];
  });

  // بنستنى شاشة الدخول تخلص قبل ما نبدأ الكتابة المتحركة في الهيرو عشان الزائر يشوفها من أول حرف
  const typedEl = document.querySelector<HTMLElement>('.kicker-typed');
  if (document.body.classList.contains('site-intro-active') && !document.body.classList.contains('site-entered')) {
    if (typedEl) typedEl.textContent = '';
    window.addEventListener('site:entered', () => startTyping(t().heroKickerPhrases), { once: true });
  } else {
    startTyping(tr.heroKickerPhrases);
  }

  const h1 = document.querySelector<HTMLElement>('#intro h1');
  if (h1) h1.innerHTML = tr.heroTitle;
  setText('heroBio', tr.heroBio);
  setBtnText(document.querySelector<HTMLElement>('.hero-actions .btn-primary'), tr.heroPrimary);
  const heroGhost = document.querySelector<HTMLElement>('.hero-actions .btn-ghost');
  if (heroGhost) heroGhost.textContent = tr.heroGhost;
  const pvPhoto = document.querySelector<HTMLImageElement>('.pv-photo');
  if (pvPhoto) pvPhoto.alt = tr.photoAlt;

  setText('statProjectsLbl', tr.statProjectsLbl);
  setText('statTechLbl', tr.statTechLbl);
  setText('statResponsiveLbl', tr.statResponsiveLbl);

  const workHead = document.querySelector<HTMLElement>('#work .sec-head');
  if (workHead) {
    const tag = workHead.querySelector('.sec-tag');
    const title = workHead.querySelector('.sec-title');
    const sub = workHead.querySelector('.sec-sub');
    if (tag) tag.textContent = tr.workTag;
    if (title) title.innerHTML = tr.workTitle;
    if (sub) sub.textContent = tr.workSub;
  }

  document.querySelectorAll<HTMLButtonElement>('#workFilters .wf-btn').forEach((btn) => {
    const key = (btn.getAttribute('data-filter') || 'all') as keyof typeof tr.workFilters;
    if (tr.workFilters[key]) btn.textContent = tr.workFilters[key];
  });

  document.querySelectorAll<HTMLElement>('#work .p-card').forEach((card, i) => {
    const p = tr.projects[i];
    if (!p) return;
    const img = card.querySelector<HTMLImageElement>('.p-media img');
    if (img) img.alt = p.alt;
    card.querySelector('.p-media-link')?.setAttribute('aria-label', (tr.previewAriaPrefix || '') + p.title);
    const zoomLbl = card.querySelector<HTMLElement>('.p-zoom-hint span');
    if (zoomLbl && tr.previewHint) {
      zoomLbl.textContent = card.querySelector('.p-btn-img') ? tr.previewImgBtn || tr.previewHint : tr.previewHint;
    }
    const vidTxt = card.querySelector<HTMLElement>('.p-vid-hero-txt');
    if (vidTxt) vidTxt.textContent = cur === 'en' ? 'Watch Video Demo' : 'تشغيل معاينة الفيديو';
    const imgTxt = card.querySelector<HTMLElement>('.p-btn-img span');
    if (imgTxt) imgTxt.textContent = cur === 'en' ? 'Image' : 'صورة';
    const detTxt = card.querySelector<HTMLElement>('.p-btn-details span');
    if (detTxt) detTxt.textContent = cur === 'en' ? 'Details' : 'التفاصيل';
    const tag1 = card.querySelector<HTMLElement>('.p-meta-tag1');
    const tag2 = card.querySelector<HTMLElement>('.p-meta-tag2');
    if (tag1) tag1.textContent = p.tag1;
    if (tag2 && p.tag2) tag2.textContent = p.tag2;
    const h3 = card.querySelector<HTMLElement>('.p-body > h3');
    if (h3) h3.textContent = p.title;
    const desc = card.querySelector<HTMLElement>('.p-body > p');
    if (desc) desc.textContent = p.desc;
    setBtnText(card.querySelector<HTMLElement>('.p-link'), cur === 'en' ? 'Visit' : 'زيارة');
  });

  setText(
    'workDragHint',
    cur === 'en'
      ? 'Drag horizontally or use arrows to explore all projects'
      : 'اسحب يمينًا ويسارًا أو استخدم الأسهم للتنقل بين المشاريع'
  );

  setText('lbVisitText', tr.lbVisit);
  setText('lbModeImgText', tr.previewImgBtn);
  setText('lbModeVidText', tr.previewVideoHint);
  setText('pdVisitText', tr.pdVisitText);
  setText('pdDoneBtn', tr.pdDoneBtn);
  setText('pdOpenImgText', tr.previewImgBtn);
  setText('pdOpenVidText', tr.previewVideoHint);
  setText('pwaTitle', tr.pwaTitle);
  setText('pwaSub', tr.pwaSub);
  setText('pwaInstallBtn', tr.pwaInstallBtn);
  setText('pwaModalTitle', tr.pwaModalTitle);
  setText('pwaModalDone', tr.pwaModalDone);
  setText('pwaModalClose', tr.pwaModalClose);
  setText('offlineText', tr.offlineText);

  setAria('lbClose', tr.lbCloseAria);
  setAria('lbPrev', tr.lbPrevAria);
  setAria('lbNext', tr.lbNextAria);
  setAria('pdCloseBtn', tr.pdCloseAria);
  setAria('pwaBanner', tr.pwaRegionAria);
  setAria('pwaDismissBtn', tr.pwaDismissAria);

  lightbox?.refresh();
  const pdModal = document.getElementById('projectDetailsModal');
  if (pdModal && !pdModal.hidden) {
    const badge = document.getElementById('pdNumBadge')?.textContent || '1';
    const curIdx = parseInt(badge.replace(/\D/g, '') || '1', 10) - 1;
    showDetails(curIdx);
  }

  setBtnText(document.querySelector<HTMLElement>('.work-more .btn'), tr.workMore);

  const srvHead = document.querySelector<HTMLElement>('#services .sec-head');
  if (srvHead) {
    const tag = srvHead.querySelector('.sec-tag');
    const title = srvHead.querySelector('.sec-title');
    const sub = srvHead.querySelector('.sec-sub');
    if (tag) tag.textContent = tr.servicesTag;
    if (title) title.textContent = tr.servicesTitle;
    if (sub) sub.textContent = tr.servicesSub;
  }
  document.querySelectorAll<HTMLElement>('#services .s-card').forEach((card, i) => {
    const s = tr.services[i];
    if (!s) return;
    const h3 = card.querySelector('h3');
    const p = card.querySelector('p');
    if (h3) h3.textContent = s.title;
    if (p) p.textContent = s.desc;
  });

  const skillsHead = document.querySelector<HTMLElement>('#skills .sec-head');
  if (skillsHead) {
    const tag = skillsHead.querySelector('.sec-tag');
    const title = skillsHead.querySelector('.sec-title');
    const sub = skillsHead.querySelector('.sec-sub');
    if (tag) tag.textContent = tr.skillsTag;
    if (title) title.textContent = tr.skillsTitle;
    if (sub) sub.textContent = tr.skillsSub;
  }
  document.querySelectorAll<HTMLElement>('#skills .stack-card').forEach((card, i) => {
    const dom = tr.stackDomains[i];
    if (!dom) return;
    const title = card.querySelector('.stack-card-title');
    const sub = card.querySelector('.stack-card-sub');
    if (title) title.textContent = dom.title;
    if (sub) sub.textContent = dom.sub;
  });

  const contactHead = document.querySelector<HTMLElement>('#contact .sec-head');
  if (contactHead) {
    const tag = contactHead.querySelector('.sec-tag');
    const title = contactHead.querySelector('.sec-title');
    const sub = contactHead.querySelector('.sec-sub');
    if (tag) tag.textContent = tr.contactTag;
    if (title) title.textContent = tr.contactTitle;
    if (sub) sub.textContent = tr.contactSub;
  }
  document.querySelectorAll<HTMLElement>('#contact .c-item').forEach((item, i) => {
    const ci = tr.contactItems[i];
    if (!ci) return;
    const b = item.querySelector('b');
    const span = item.querySelector(':scope > div span');
    if (b) b.textContent = ci.label;
    if (span) span.textContent = ci.value;
  });

  document.querySelectorAll<HTMLElement>('.socials').forEach((group) => {
    group.querySelectorAll<HTMLElement>('a').forEach((a, i) => {
      if (tr.socialAria[i]) {
        a.setAttribute('aria-label', tr.socialAria[i]);
        a.setAttribute('title', tr.socialAria[i]);
      }
    });
  });

  const fc = document.querySelector<HTMLFormElement>('.form-card form');
  if (fc) {
    const h3 = fc.querySelector('h3');
    const p = fc.querySelector('p');
    const fNameLbl = fc.querySelector('label[for="fName"]');
    const fPhoneLbl = fc.querySelector('label[for="fPhone"]');
    const fMsgLbl = fc.querySelector('label[for="fMsg"]');
    const fNote = fc.querySelector<HTMLElement>('.form-note');
    if (h3) h3.textContent = tr.formTitle;
    if (p) p.textContent = tr.formSub;
    if (fNameLbl) fNameLbl.innerHTML = tr.fNameLabel;
    if (fPhoneLbl) fPhoneLbl.innerHTML = tr.fPhoneLabel;
    if (fMsgLbl) fMsgLbl.innerHTML = tr.fMsgLabel;
    const fNameIn = document.getElementById('fName') as HTMLInputElement | null;
    const fPhoneIn = document.getElementById('fPhone') as HTMLInputElement | null;
    const fMsgIn = document.getElementById('fMsg') as HTMLTextAreaElement | null;
    if (fNameIn) fNameIn.placeholder = tr.fNamePh;
    if (fPhoneIn) fPhoneIn.placeholder = tr.fPhonePh;
    if (fMsgIn) fMsgIn.placeholder = tr.fMsgPh;
    setBtnText(fc.querySelector<HTMLButtonElement>('button[type="submit"]'), tr.formSubmit);
    if (fNote) fNote.textContent = tr.formNote;
  }

  const fs = document.getElementById('formSuccess');
  if (fs) {
    const h4 = fs.querySelector('h4');
    const p = fs.querySelector('p');
    if (h4) h4.textContent = tr.successTitle;
    if (p) p.textContent = tr.successDesc;
  }
  syncContactLang();

  document.querySelectorAll<HTMLElement>('.footer-links a').forEach((a, i) => {
    if (tr.footerNav[i]) a.textContent = tr.footerNav[i];
  });
  const copySpan = document.querySelector<HTMLElement>('.copy > span');
  if (copySpan) copySpan.innerHTML = tr.copyLeft;

  const toTop = document.getElementById('toTop');
  if (toTop) {
    toTop.setAttribute('aria-label', tr.toTopAria);
    toTop.setAttribute('title', tr.toTopAria);
  }

  const stepsEl = document.getElementById('pwaModalSteps');
  if (stepsEl) {
    const isIOS =
      /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const steps = isIOS ? tr.pwaModalStepsIOS : tr.pwaModalStepsBrowser;
    stepsEl.innerHTML = steps.map((s) => '<li>' + s + '</li>').join('');
  }
}

// نقطة البداية: بترسم الموقع وتشغّل كل التفاعلات وتربط زرار تغيير اللغة
function boot(): void {
  renderApp();
  initIntro();
  initNav();
  const carousel = initCarousel();
  initFilters(carousel);
  lightbox = initLightbox();
  initDetails((idx, mode) => lightbox?.open(idx, mode));
  initContact();
  initPwa();
  initCards();
  initStats();

  applyLang(getLang());

  document.getElementById('langBtn')?.addEventListener('click', () => {
    applyLang(getLang() === 'ar' ? 'en' : 'ar');
  });

  const wordmark = document.getElementById('footerWordmark');
  if (wordmark) {
    let timer: number | null = null;
    const clear = () => {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
    };
    wordmark.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      clear();
      wordmark.classList.add('is-lit');
    });
    const unlitSoon = () => {
      clear();
      timer = window.setTimeout(() => {
        wordmark.classList.remove('is-lit');
        timer = null;
      }, 1600);
    };
    wordmark.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'mouse') unlitSoon();
    });
    wordmark.addEventListener('pointercancel', unlitSoon);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
