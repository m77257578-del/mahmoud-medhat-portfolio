// بترجع الأزرار العائمة (زرار الصعود لأعلى وإشعار التثبيت وحالة الأوفلاين)
export function widgetsHtml(): string {
  return `<!-- الأزرار العائمة وإشعارات التثبيت -->
<button type="button" class="to-top" id="toTop" aria-label="العودة للأعلى" title="العودة للأعلى">
  <svg class="to-top-ring" viewBox="0 0 56 56" aria-hidden="true">
    <defs>
      <linearGradient id="toTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ff6b35"/>
        <stop offset="100%" stop-color="#ff4d6d"/>
      </linearGradient>
    </defs>
    <circle class="to-top-track" cx="28" cy="28" r="25.5"/>
    <circle class="to-top-progress" id="toTopRing" cx="28" cy="28" r="25.5" pathLength="100"/>
  </svg>
  <svg class="to-top-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>
</button>
<div class="pwa-banner" id="pwaBanner" hidden role="region" aria-label="تثبيت التطبيق">
  <div class="pwa-b-icon" aria-hidden="true">
    <img src="/pwa-192x192.png" alt="">
  </div>
  <div class="pwa-b-text">
    <strong id="pwaTitle">ثبّت التطبيق على جهازك</strong>
    <span id="pwaSub">تصفح سريع ويعمل بدون إنترنت</span>
  </div>
  <button type="button" class="pwa-b-install" id="pwaInstallBtn">تثبيت</button>
  <button type="button" class="pwa-b-close" id="pwaDismissBtn" aria-label="إغلاق">×</button>
</div>
<div class="offline-toast" id="offlineToast" hidden role="status" aria-live="polite">
  <i aria-hidden="true"></i>
  <span id="offlineText">وضع عدم الاتصال — التصفح يعمل من الذاكرة المحلية</span>
</div>`;
}

// بترجع النوافذ المنبثقة (دليل التثبيت، تفاصيل المشاريع، ومعاينة الصور والفيديو)
export function modalsHtml(): string {
  return `<!-- نوافذ المعاينة وتفاصيل المشاريع -->
<div class="pwa-modal" id="installGuideModal" hidden role="dialog" aria-modal="true" aria-labelledby="pwaModalTitle">
  <div class="pwa-modal-card">
    <h4 id="pwaModalTitle">تثبيت التطبيق على جهازك</h4>
    <ol id="pwaModalSteps">
      <li>افتح الموقع في المتصفح (Chrome أو Safari).</li>
      <li>اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</li>
    </ol>
    <div class="pwa-modal-actions">
      <button type="button" class="pwa-m-close" id="pwaModalClose">إغلاق</button>
      <button type="button" class="pwa-m-done" id="pwaModalDone">تم التثبيت</button>
    </div>
  </div>
</div>
<div class="pd-modal" id="projectDetailsModal" hidden role="dialog" aria-modal="true" aria-labelledby="pdTitle">
  <div class="pd-dialog">
    <div class="pd-header">
      <div class="pd-header-info">
        <div class="pd-badge-row">
          <span class="pd-badge" id="pdNumBadge">مشروع 1</span>
          <span class="pd-badge" id="pdDbBadge">قاعدة بيانات</span>
          <span class="pd-badge" id="pdTypeBadge">تصنيف</span>
        </div>
        <h3 class="pd-title" id="pdTitle">عنوان المشروع</h3>
      </div>
      <div class="pd-header-actions">
        <a class="lb-visit" id="pdVisitBtn" href="#" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          <span id="pdVisitText">زيارة الموقع</span>
        </a>
        <button type="button" class="lb-close" id="pdCloseBtn" aria-label="إغلاق تفاصيل المشروع">×</button>
      </div>
    </div>
    <div class="pd-body" id="pdBody"></div>
    <div class="pd-footer">
      <div class="pd-footer-links">
        <button type="button" class="pd-preview-btn pd-preview-img" id="pdOpenImgBtn">
          <span class="pd-preview-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          </span>
          <span id="pdOpenImgText">معاينة صورة</span>
        </button>
        <button type="button" class="pd-preview-btn pd-preview-vid" id="pdOpenVidBtn">
          <span class="pd-preview-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24"><polygon points="7 4 20 12 7 20 7 4"/></svg>
          </span>
          <span id="pdOpenVidText">معاينة فيديو</span>
        </button>
      </div>
      <button type="button" class="btn btn-ghost pd-done-btn" id="pdDoneBtn">إغلاق</button>
    </div>
  </div>
</div>
<div class="img-lightbox" id="imgPreviewModal" hidden role="dialog" aria-modal="true" aria-labelledby="lbTitle">
  <div class="lb-topbar">
    <div class="lb-meta">
      <span class="lb-count" id="lbCount">1 / 5</span>
      <h4 class="lb-title" id="lbTitle">معاينة المشروع</h4>
    </div>
    <div class="lb-actions">
      <div class="lb-mode-switch" id="lbModeSwitch" hidden>
        <button type="button" class="lb-mode-btn active" id="lbModeImg" data-mode="image">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          <span id="lbModeImgText">معاينة صورة</span>
        </button>
        <button type="button" class="lb-mode-btn" id="lbModeVid" data-mode="video">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          <span id="lbModeVidText">معاينة فيديو</span>
        </button>
      </div>
      <a class="lb-visit" id="lbVisit" href="#" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        <span id="lbVisitText">زيارة الموقع</span>
      </a>
      <button type="button" class="lb-close" id="lbClose" aria-label="إغلاق المعاينة">×</button>
    </div>
  </div>
  <div class="lb-stage" id="lbStage">
    <button type="button" class="lb-nav lb-prev" id="lbPrev" aria-label="الصورة السابقة">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
    </button>
    <img class="lb-img" id="lbImg" src="" alt="">
    <div class="vp-wrap is-paused" id="vpWrap" hidden>
      <video class="lb-video" id="lbVideo" playsinline preload="none"></video>
      <div class="vp-spinner" id="vpSpinner" aria-hidden="true"></div>
      <div class="vp-status" id="vpStatus" hidden></div>
      <button type="button" class="vp-center-play" id="vpCenterPlay" aria-label="تشغيل الفيديو">
        <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>
      </button>
      <div class="vp-controls" id="vpControls">
        <div class="vp-progress-wrap" id="vpProgressWrap" role="slider" aria-label="شريط تقدم الفيديو" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
          <div class="vp-progress-track">
            <div class="vp-progress-buf" id="vpBuf"></div>
            <div class="vp-progress-fill" id="vpFill"></div>
          </div>
          <div class="vp-thumb" id="vpThumb"></div>
          <div class="vp-time-tip" id="vpTip">00:00</div>
        </div>
        <div class="vp-bar-row">
          <div class="vp-left">
            <button type="button" class="vp-btn vp-play" id="vpPlayBtn" aria-label="تشغيل / إيقاف">
              <svg viewBox="0 0 24 24" id="vpPlayIcon" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>
            </button>
            <button type="button" class="vp-btn" id="vpBack5" aria-label="ترجيع 5 ثوانٍ" title="-5s">
              <span class="vp-skip-txt">-5s</span>
            </button>
            <button type="button" class="vp-btn" id="vpFwd5" aria-label="تقديم 5 ثوانٍ" title="+5s">
              <span class="vp-skip-txt">+5s</span>
            </button>
            <div class="vp-vol-box">
              <button type="button" class="vp-btn" id="vpMuteBtn" aria-label="كتم / تشغيل الصوت">
                <svg viewBox="0 0 24 24" id="vpMuteIcon" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              </button>
              <input type="range" class="vp-vol-slider" id="vpVol" min="0" max="1" step="0.02" value="1" aria-label="مستوى الصوت">
            </div>
            <div class="vp-time" id="vpTime">00:00 <span>/ 00:00</span></div>
          </div>
          <div class="vp-right">
            <button type="button" class="vp-speed" id="vpSpeedBtn" aria-label="سرعة التشغيل">1x</button>
            <button type="button" class="vp-btn" id="vpPipBtn" aria-label="صورة داخل صورة" hidden>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><rect x="12" y="11" width="8" height="6" rx="1" fill="currentColor" stroke="none"/></svg>
            </button>
            <button type="button" class="vp-btn" id="vpFsBtn" aria-label="ملء الشاشة">
              <svg viewBox="0 0 24 24" id="vpFsIcon" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
    <button type="button" class="lb-nav lb-next" id="lbNext" aria-label="الصورة التالية">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
  </div>
</div>`;
}
