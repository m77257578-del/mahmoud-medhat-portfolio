import { PROFILE_PHOTO, arrowSvg, logoSvg, socialLinks } from './assets';

// بترجع كود شاشة الدخول الترحيبية اللي بتظهر أول ما الموقع يفتح
export function introHtml(): string {
  return `<!-- شاشة الدخول الترحيبية -->
<div class="site-intro" id="siteIntro" role="button" tabindex="0" aria-label="تخطي شاشة الدخول">
  <div class="site-intro-core">
    <div class="site-intro-mark">${logoSvg('introLogo')}</div>
    <div class="site-intro-name" id="siteIntroName">محمود مدحت</div>
    <div class="site-intro-sub" id="siteIntroSub">طالب ومطور ويب</div>
    <div class="site-intro-bar" aria-hidden="true"><span></span></div>
  </div>
</div>`;
}

// بترجع الشريط العلوي (الهيدر) وقائمة التنقل وزرار اللغة
export function headerHtml(): string {
  return `<!-- الشريط العلوي والتنقل -->
<header id="header">
  <div class="nav">
    <a href="#intro" class="logo" aria-label="محمود مدحت - طالب ومطور ويب">
      ${logoSvg('lg1')}
      <span>محمود مدحت<small>طالب ومطور ويب</small></span>
    </a>
    <ul class="nav-links" id="navLinks">
      <li><a href="#intro" class="active">الرئيسية</a></li>
      <li><a href="#services">رحلتي</a></li>
      <li><a href="#skills">مهاراتي</a></li>
      <li><a href="#work">مشاريعي</a></li>
      <li><a href="#contact">تواصل معي</a></li>
    </ul>
    <div class="nav-actions">
      <button type="button" class="lang-btn" id="langBtn" data-lang="ar" aria-label="Switch to English" title="Switch to English">
        <span class="lang-track">
          <span class="lang-thumb" aria-hidden="true"></span>
          <span class="lang-opt" data-opt="ar">AR</span>
          <span class="lang-opt" data-opt="en">EN</span>
        </span>
      </button>
      <button type="button" class="burger" id="burger" aria-label="فتح القائمة" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
</header>`;
}

// ضع بياناتك الشخصية ونبذتك هنا — بترجع قسم البداية (الهيرو) بالصورة والإحصائيات
export function heroHtml(): string {
  return `<!-- قسم البداية (الهيرو) -->
<section class="hero" id="intro">
  <div class="hero-bg" aria-hidden="true">
    <div class="blob1"></div><div class="blob2"></div>
    <svg class="dots" viewBox="0 0 100 100" fill="none">
      <pattern id="dp" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#ff6b35" opacity=".7"/></pattern>
      <rect width="100" height="100" fill="url(#dp)"/>
    </svg>
    <svg class="ring" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="46" stroke="#ff6b35" stroke-width=".8" stroke-dasharray="4 6"/>
      <circle cx="50" cy="50" r="30" stroke="#ff4d6d" stroke-width=".8" stroke-dasharray="2 8"/>
    </svg>
  </div>
  <div class="container hero-grid">
    <div>
      <span class="hero-kicker anim ad1"><span class="dot"></span><span><span class="kicker-typed">مطور واجهات أمامية وتطبيقات ويب</span><span class="kicker-caret" aria-hidden="true"></span></span></span>
      <h1 class="anim ad2">أنا <span class="grad">محمود مدحت</span>، طالب بمدرسة الحامول الثانوية بنين ومنشئ تطبيقات ويب متطورة</h1>
      <p class="hero-bio anim ad2" id="heroBio">مطور واجهات أمامية وتطبيقات ويب</p>
      <div class="hero-actions anim ad3">
        <a href="#work" class="btn btn-primary">شاهد أعمالي ${arrowSvg()}</a>
        <a href="#contact" class="btn btn-ghost">تواصل معي</a>
      </div>
      ${socialLinks('hero-socials anim ad4')}
      <div class="hero-stats anim ad5" id="heroStats" role="region" aria-label="إحصائيات إنجاز المطور">
        <div class="h-stat-card" data-target="5">
          <div class="h-stat-num-wrap">
            <span class="h-stat-num" id="statProjects">0</span>
            <span class="h-stat-sym" aria-hidden="true">+</span>
          </div>
          <span class="h-stat-lbl" id="statProjectsLbl">مشاريع مكتملة</span>
        </div>
        <div class="h-stat-divider" aria-hidden="true"></div>
        <div class="h-stat-card" data-target="10">
          <div class="h-stat-num-wrap">
            <span class="h-stat-num" id="statTech">0</span>
            <span class="h-stat-sym" aria-hidden="true">+</span>
          </div>
          <span class="h-stat-lbl" id="statTechLbl">تقنيات حديثة</span>
        </div>
        <div class="h-stat-divider" aria-hidden="true"></div>
        <div class="h-stat-card" data-target="99">
          <div class="h-stat-num-wrap">
            <span class="h-stat-num" id="statResponsive">0</span>
            <span class="h-stat-sym" aria-hidden="true">%</span>
          </div>
          <span class="h-stat-lbl" id="statResponsiveLbl">سرعة وأداء</span>
        </div>
      </div>
    </div>
    <div class="hero-visual">
      <div class="pv-scene">
        <div class="pv-glow"></div>
        <div class="pv-ring"></div>
        <svg class="pv-dots" viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <pattern id="dp2" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#ff4d6d" opacity=".6"/></pattern>
          <rect width="100" height="100" fill="url(#dp2)"/>
        </svg>
        <div class="pv-figure">
          <div class="pv-circle">
            <div class="pv-mask">
              <img class="pv-photo" src="${PROFILE_PHOTO}" alt="محمود مدحت — مطور واجهات أمامية وتطبيقات ويب" decoding="async">
            </div>
          </div>
        </div>
        <div class="pv-shadow"></div>
        <div class="glyph g1"><span>&lt;/&gt;</span></div>
        <div class="glyph g2"><span>{ }</span></div>
        <div class="glyph g3"><span>#</span></div>
        <div class="glyph g4"><span>;</span></div>
        <div class="glyph g5"><span>JS</span></div>
      </div>
    </div>
  </div>
</section>`;
}

// بترجع شريط التقنيات المتحرك تحت الهيرو
export function tickerHtml(): string {
  const items = [
    'TypeScript',
    'JavaScript',
    'HTML5',
    'Next.js',
    'React.js',
    'Tailwind CSS',
    'Responsive & RTL/LTR',
    'REST APIs',
    'CSS3',
    'Git & GitHub',
    'Vercel',
  ];
  return `<!-- شريط التقنيات المتحرك -->
<div class="ticker" aria-hidden="true">
  <div class="ticker-track" id="tickerTrack">
    ${items.map((item) => `<span>${item} <i class="star">✦</i></span>`).join('')}
  </div>
</div>`;
}
