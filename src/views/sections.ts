import { arrowSvg, logoSvg } from './assets';

interface ProjectCard {
  idx: number;
  brand: 'rawda' | 'weather' | 'class91' | 'laqta' | 'sicko';
  cat: 'apps' | 'edu' | 'commerce';
  svg: string;
  image: string;
  alt: string;
  aria: string;
  tag1: string;
  tag2: string;
  isDemo?: boolean;
  title: string;
  desc: string;
  href: string;
}

// أضف روابط وبيانات مشاريعك هنا (الاسم، الوصف، الصورة، والرابط المباشر)
const PROJECTS: ProjectCard[] = [
  {
    idx: 0,
    brand: 'rawda',
    cat: 'apps',
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.3-4.4 2.3.8-5L4.8 8.2l5-.7L12 3z"/><path d="M4 20h16"/></svg>',
    image: '/assets/projects/rawda.png',
    alt: 'تطبيق روضة القرآن الكريم',
    aria: 'معاينة صورة: تطبيق «روضة القرآن الكريم»',
    tag1: 'تطبيق إسلامي شامل',
    tag2: 'قرآن · تفاسير · قراءات',
    title: 'تطبيق «روضة القرآن الكريم»',
    desc: 'منصّة إسلامية متكاملة تُعنى بخدمة كتاب الله وسنّة نبيّه؛ تجمع بين قراءة القرآن الكريم، والتفاسير الميسّرة، والأحاديث النبوية الشريفة، والأدعية والأذكار اليومية، إضافةً إلى قسم خاص بالقراءات العشر في واجهة عربية هادئة.',
    href: 'https://quran-application-sage.vercel.app',
  },
  {
    idx: 1,
    brand: 'weather',
    cat: 'apps',
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>',
    image: '/assets/projects/weather.png',
    alt: 'تطبيق الطقس حولك',
    aria: 'معاينة صورة: تطبيق «الطقس حولك»',
    tag1: 'تطبيق طقس متقدم',
    tag2: 'رادار · تنبؤات 14 يومًا',
    title: 'تطبيق «الطقس حولك»',
    desc: 'تطبيق ويب متقدم لمتابعة أحوال الطقس بدقة عالية؛ يتيح البحث الفوري عن المدن أو تحديد الموقع الحالي، ويعرض قراءات الطقس اللحظية، والرادار التفاعلي، ومنحنى درجات الحرارة بالساعة، وتوقعات 14 يومًا.',
    href: 'https://weather-app-dusky-theta-90.vercel.app',
  },
  {
    idx: 2,
    brand: 'class91',
    cat: 'edu',
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    image: '/assets/projects/class91.png',
    alt: 'منصة التواصل والتفوق الدراسي لفصل ٩/١ ث',
    aria: 'معاينة صورة: منصة فصل «٩/١ ث»',
    tag1: 'منصة فصل دراسي',
    tag2: 'محادثات · غياب · درجات',
    title: 'منصة فصل «٩/١ ث»',
    desc: 'تطبيق تفاعلي للتواصل والتفوق الدراسي لطلاب فصل ٩/١ بمدرسة الحامول الثانوية بنين؛ يوفّر غرفة محادثات فورية لزملاء الفصل، مع متابعة الحضور والغياب والدرجات وإنجازات الطلاب في نظام موثّق.',
    href: 'https://our-class-blond.vercel.app',
  },
  {
    idx: 3,
    brand: 'laqta',
    cat: 'commerce',
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/></svg>',
    image: '/assets/projects/laqta.png',
    alt: 'تطبيق لقطة استوديو',
    aria: 'معاينة صورة: تطبيق «لقطة استوديو»',
    tag1: 'مسجل شاشة واستوديو',
    tag2: 'فيديو · صور · تحويل صيغ',
    title: 'تطبيق «لقطة استوديو»',
    desc: 'استوديو ويب متكامل لتسجيل الشاشة والتقاط الصور بدقة تصل إلى 1080p؛ يتيح تسجيل الشاشة أو نافذة محددة مع صوت الميكروفون والنظام والكاميرا، إلى جانب محرر فيديو ومحرر صور ومحول صيغ ومكتبة لإدارة التسجيلات.',
    href: 'https://video-three-gold.vercel.app/',
  },
  {
    idx: 4,
    brand: 'sicko',
    cat: 'commerce',
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    image: '/assets/projects/sicko.png',
    alt: 'متجر سيكو ستوديو للأزياء - نسخة تجريبية',
    aria: 'معاينة صورة: متجر «سيكو ستوديو» للأزياء (نسخة تجريبية)',
    tag1: 'متجر إلكتروني · 3D',
    tag2: 'نسخة تجريبية',
    isDemo: true,
    title: 'متجر «سيكو ستوديو» للأزياء (نسخة تجريبية)',
    desc: 'متجر إلكتروني عصري لأزياء الستريت وير يجمع بين شماعة ملابس تفاعلية وعارض منتجات ثلاثي الأبعاد (3D)، وسلة تسوق، مع لوحة تحكم كاملة لإدارة المخزون والتصميمات والطلبات. <em>(ملاحظة: هذه نسخة تجريبية للمتجر)</em>.',
    href: 'https://shop1-eta-six.vercel.app/',
  },
];

// بترسم كارت مشروع واحد جوه شريط المشاريع (p: بيانات المشروع)
function cardHtml(p: ProjectCard): string {
  return `<article class="p-card" data-proj-idx="${p.idx}" data-brand="${p.brand}" data-cat="${p.cat}">
  <div class="p-media">
    <button type="button" class="p-media-link" data-preview-idx="${p.idx}" aria-label="${p.aria}">
      <img src="${p.image}" alt="${p.alt}" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="1920" height="1020">
      <span class="p-zoom-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg><span>معاينة صورة</span></span>
    </button>
    <span class="p-brand-emblem" aria-hidden="true">${p.svg}</span>
  </div>
  <div class="p-body">
    <div class="p-identity">
      <span class="p-brand-mark" aria-hidden="true">${p.svg}</span>
      <div class="p-meta-line">
        <span class="p-meta-tag1">${p.tag1}</span>
        <span class="p-meta-sep" aria-hidden="true">·</span>
        <span class="p-meta-tag2${p.isDemo ? ' is-demo' : ''}">${p.tag2}</span>
      </div>
    </div>
    <h3 title="${p.title}">${p.title}</h3>
    <p>${p.desc}</p>
    <div class="p-actions">
      <div class="p-vid-action-row">
        <button type="button" class="p-vid-hero-btn p-btn-vid" data-open-idx="${p.idx}" data-open-mode="video" title="تشغيل فيديو المعاينة">
          <span class="p-vid-hero-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24"><polygon points="7 4 20 12 7 20 7 4"/></svg>
          </span>
          <span class="p-vid-hero-txt">تشغيل معاينة الفيديو</span>
        </button>
      </div>
      <div class="p-sub-actions">
        <button type="button" class="p-act-btn p-btn-details" data-details-idx="${p.idx}" title="تفاصيل المشروع">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          <span>التفاصيل</span>
        </button>
        <button type="button" class="p-act-btn p-btn-img" data-open-idx="${p.idx}" data-open-mode="image" title="معاينة صورة">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          <span>صورة</span>
        </button>
        <a href="${p.href}" target="_blank" rel="noopener noreferrer" class="p-link-btn p-link" title="زيارة الموقع">
          <span>زيارة</span>
          ${arrowSvg()}
        </a>
      </div>
    </div>
  </div>
</article>`;
}

// بترجع قسم المشاريع كامل بأزرار الفلترة والأسهم
export function workHtml(): string {
  return `<!-- قسم المشاريع -->
<section id="work">
  <div class="container">
    <div class="sec-head work-head reveal">
      <div>
        <span class="sec-tag">✦ أعمالي وتجاربي</span>
        <h2 class="sec-title">مشاريع وتجارب تطبيقية<br>في رحلتي لتعلّم الويب</h2>
        <p class="sec-sub">تطبيقات ومنصات بنيتها خلال رحلة تعلّمي وتطوير مواهبي في الواجهات الأمامية وتطبيقات الويب — كل مشروع يمثّل خطوة وتحدّيًا جديدًا.</p>
      </div>
      <div class="work-toolbar">
        <div class="work-filters" id="workFilters" role="tablist" aria-label="تصفية المشاريع">
          <button type="button" class="wf-btn active" data-filter="all" role="tab" aria-selected="true">الكل</button>
          <button type="button" class="wf-btn" data-filter="apps" role="tab" aria-selected="false">تطبيقات ذكية</button>
          <button type="button" class="wf-btn" data-filter="edu" role="tab" aria-selected="false">منصات تعليمية</button>
          <button type="button" class="wf-btn" data-filter="commerce" role="tab" aria-selected="false">متاجر ووسائط</button>
        </div>
        <div class="work-nav-arrows" aria-label="أزرار تحريك المشاريع">
          <button type="button" class="work-arrow-btn" id="workPrevBtn" aria-label="المشروع السابق" title="المشروع السابق">
            <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          <div class="work-carousel-counter" id="workCarouselCounter" aria-live="polite">
            <span id="workCurrentIdx">1</span> / <span id="workTotalCount">${PROJECTS.length}</span>
          </div>
          <button type="button" class="work-arrow-btn" id="workNextBtn" aria-label="المشروع التالي" title="المشروع التالي">
            <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
        </div>
      </div>
    </div>
    <div class="projects-carousel-wrap reveal">
      <div class="projects-grid projects-carousel" id="projectsTrack" tabindex="0" role="region" aria-label="شريط المشاريع التفاعلي">
        ${PROJECTS.map(cardHtml).join('')}${specialSourceCard()}
      </div>
      <div class="carousel-hint">
        <span class="ch-arrows" aria-hidden="true">‹ ›</span>
        <span class="ch-text" id="workDragHint">اسحب يمينًا ويسارًا أو استخدم الأسهم للتنقل بين المشاريع</span>
      </div>
    </div>
    <div class="work-more reveal">
      <a href="#contact" class="btn btn-ghost">شاركني رأيك أو استفسارك ${arrowSvg()}</a>
    </div>
  </div>
</section>`;
}

// عدّل خطوات رحلة التعلم هنا — بترجع قسم رحلتي في تعلم الويب
export function servicesHtml(): string {
  const steps = [
    {
      num: '01',
      cls: 's-card reveal',
      icon: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      title: 'أساسيات الويب: HTML و JavaScript',
      desc: 'الخطوة الأولى ببناء هيكل صفحات الويب بلغة HTML وإضافة التفاعل والمنطق البرمجي باستخدام JavaScript.',
    },
    {
      num: '02',
      cls: 's-card reveal d1',
      icon: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
      title: 'التصميم المتجاوب و Tailwind CSS',
      desc: 'إتقان تنسيق الواجهات السريعة باستخدام Tailwind CSS مع دعم الشاشات المختلفة والاتجاهين RTL/LTR.',
    },
    {
      num: '03',
      cls: 's-card reveal d2',
      icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-30 12 12)"/></svg>',
      title: 'الواجهات التفاعلية: React.js و TypeScript',
      desc: 'تنظيم الكود في مكونات قابلة لإعادة الاستخدام مع React.js ورفع أمان وجودة الكود عبر TypeScript.',
    },
    {
      num: '04',
      cls: 's-card reveal',
      icon: '<svg viewBox="0 0 24 24"><path d="M12 2l9 4.9v10.2L12 22l-9-4.9V6.9L12 2z"/><path d="M12 22V12"/><path d="M21 6.9L12 12 3 6.9"/></svg>',
      title: 'بناء التطبيقات المتكاملة بـ Next.js',
      desc: 'تطوير تطبيقات ويب متقدمة منظّمة التوجيه والأداء وتجربة المستخدم باستخدام إطار العمل Next.js.',
    },
    {
      num: '05',
      cls: 's-card reveal d1',
      icon: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      title: 'الربط البرمجي: REST APIs والتكامل',
      desc: 'جلب البيانات عبر REST APIs وربط التطبيقات بالخدمات الخارجية وتحديث الواجهات بسلاسة.',
    },
    {
      num: '06',
      cls: 's-card reveal d2',
      icon: '<svg viewBox="0 0 24 24"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>',
      title: 'إدارة الكود بـ Git و GitHub والنشر على Vercel',
      desc: 'حفظ الإصدارات والعمل المنظّم عبر Git و GitHub، ثم نشر التطبيقات وإطلاقها بسرعة على Vercel.',
    },
  ];
  return `<!-- قسم رحلة التعلم -->
<section class="services" id="services">
  <div class="container">
    <div class="sec-head reveal">
      <span class="sec-tag">✦ رحلة التعلّم</span>
      <h2 class="sec-title">رحلتي في تعلّم مجال الويب</h2>
      <p class="sec-sub">خطوات متدرّجة من أساسيات HTML و JavaScript حتى بناء التطبيقات المتكاملة ونشرها على Vercel.</p>
    </div>
    <div class="services-grid">
      ${steps
        .map(
          (s) => `<div class="${s.cls}">
        <span class="s-num">${s.num}</span>
        <div class="s-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>`;
}

// عدّل مهاراتك والتقنيات هنا — بترجع قسم المهارات ومربع الكود
export function skillsHtml(): string {
  const groups = [
    {
      title: 'اللغات الأساسية',
      sub: 'كتابة كود آمن ومنظّم لبناء تطبيقات الويب',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      tags: ['TypeScript', 'JavaScript', 'HTML'],
    },
    {
      title: 'الواجهات الأمامية والتصميم',
      sub: 'بناء واجهات حديثة سريعة ومتجاوبة مع كل الشاشات',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
      tags: ['Next.js', 'React.js', 'Tailwind CSS', 'Responsive & RTL/LTR'],
    },
    {
      title: 'الربط البرمجي والـ APIs',
      sub: 'جلب البيانات والربط البرمجي السريع عبر واجهات الـ REST',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      tags: ['REST APIs', 'Fetch API', 'JSON'],
    },
    {
      title: 'أدوات العمل والنشر',
      sub: 'إدارة الأكواد والنسخ ونشر التطبيقات باحترافية',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>',
      tags: ['Git', 'GitHub', 'Vercel'],
    },
  ];
  return `<!-- قسم المهارات -->
<section id="skills">
  <div class="container">
    <div class="sec-head reveal">
      <span class="sec-tag">✦ أدواتي</span>
      <h2 class="sec-title">اللغات والتقنيات التي أعمل بها</h2>
      <p class="sec-sub">تقنياتي في تطوير الواجهات الأمامية وتطبيقات الويب — منظّمة ببساطة بين بنية الكود ومجالات التخصص.</p>
    </div>
    <div class="skills-grid">
      <div class="editor reveal">
        <div class="editor-bar">
          <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
          <span class="fname">mahmoud-stack.ts</span>
        </div>
        <div class="editor-body">
          <div class="code-line"><span class="ln">1</span><span class="code"><span class="tk-c">\x2f\x2f mahmoud-medhat — frontend &amp; web apps stack</span></span></div>
          <div class="code-line"><span class="ln">2</span><span class="code"><span class="tk-k">const</span> <span class="tk-v">mahmoud</span> <span class="tk-p">=</span> <span class="tk-p">{</span></span></div>
          <div class="code-line"><span class="ln">3</span><span class="code">  <span class="tk-v">languages</span><span class="tk-p">:</span> <span class="tk-p">[</span><span class="tk-s">"TypeScript"</span><span class="tk-p">,</span> <span class="tk-s">"JavaScript"</span><span class="tk-p">,</span> <span class="tk-s">"HTML"</span><span class="tk-p">]</span><span class="tk-p">,</span></span></div>
          <div class="code-line"><span class="ln">4</span><span class="code">  <span class="tk-v">frontendUI</span><span class="tk-p">:</span> <span class="tk-p">[</span><span class="tk-s">"Next.js"</span><span class="tk-p">,</span> <span class="tk-s">"React.js"</span><span class="tk-p">,</span> <span class="tk-s">"Tailwind CSS"</span><span class="tk-p">,</span> <span class="tk-s">"Responsive &amp; RTL/LTR"</span><span class="tk-p">]</span><span class="tk-p">,</span></span></div>
          <div class="code-line"><span class="ln">5</span><span class="code">  <span class="tk-v">webApis</span><span class="tk-p">:</span> <span class="tk-p">[</span><span class="tk-s">"REST APIs"</span><span class="tk-p">,</span> <span class="tk-s">"Fetch API"</span><span class="tk-p">,</span> <span class="tk-s">"JSON"</span><span class="tk-p">]</span><span class="tk-p">,</span></span></div>
          <div class="code-line"><span class="ln">6</span><span class="code">  <span class="tk-v">toolsAndDeploy</span><span class="tk-p">:</span> <span class="tk-p">[</span><span class="tk-s">"Git"</span><span class="tk-p">,</span> <span class="tk-s">"GitHub"</span><span class="tk-p">,</span> <span class="tk-s">"Vercel"</span><span class="tk-p">]</span><span class="tk-p">,</span></span></div>
          <div class="code-line"><span class="ln">7</span><span class="code"><span class="tk-p">};</span> <span class="cursor"></span></span></div>
        </div>
      </div>
      <div class="stack-cards reveal d1">
        ${groups
          .map(
            (g) => `<div class="stack-card">
          <div class="stack-card-head">
            <span class="stack-card-icon" aria-hidden="true">${g.icon}</span>
            <div>
              <h3 class="stack-card-title">${g.title}</h3>
              <p class="stack-card-sub">${g.sub}</p>
            </div>
          </div>
          <div class="stack-tags" dir="ltr">
            ${g.tags.map((tag) => `<span class="stack-tag">${tag}</span>`).join('')}
          </div>
        </div>`
          )
          .join('')}
      </div>
    </div>
  </div>
</section>`;
}

// ضع بيانات التواصل الخاصة بك هنا — بترجع قسم التواصل ونموذج إرسال الرسائل
export function contactHtml(): string {
  return `<!-- قسم التواصل -->
<section id="contact">
  <div class="container">
    <div class="sec-head reveal">
      <span class="sec-tag">✦ تواصل وتعارف</span>
      <h2 class="sec-title">يسعدني تواصلك وتبادل الخبرات</h2>
      <p class="sec-sub">سواء كان لديك رأي حول مشاريعي، نصيحة تقنية، أو رغبة في التعرّف والتعاون الطلابي — أرسل لي رسالتك وسأرد عليك بكل سرور.</p>
    </div>
    <div class="contact-grid">
      <div class="reveal">
        <div class="c-item">
          <span class="ic"><svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
          <div><b>البريد الإلكتروني</b><a href="mailto:m77257578@gmail.com"><span>m77257578@gmail.com</span></a></div>
        </div>
        <div class="c-item">
          <span class="ic"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
          <div><b>هاتف / واتساب</b><a href="tel:+201040630335"><span dir="ltr">0104 063 0335</span></a></div>
        </div>
        <div class="c-item">
          <span class="ic"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
          <div><b>الموقع</b><span>كفر الشيخ، مصر — طالب وشغوف بتطوير الويب</span></div>
        </div>
        <div class="c-item">
          <span class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
          <div><b>سرعة الرد</b><span>أرد على الرسائل خلال أقل من 24 ساعة</span></div>
        </div>
      </div>
      <div class="form-card reveal d1">
        <form id="contactForm" novalidate>
          <h3>أرسل لي رسالة</h3>
          <p>يسعدني سماع رأيك أو الرد على استفساراتك في أقرب وقت.</p>
          <div class="f-row">
            <div class="f-group">
              <label for="fName">الاسم <i>*</i></label>
              <input id="fName" type="text" placeholder="مثال: أحمد محمد" required>
            </div>
            <div class="f-group">
              <label for="fPhone">رقم الهاتف <i>*</i></label>
              <input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="مثال: 01012345678" required dir="ltr">
            </div>
          </div>
          <div class="f-group">
            <label for="fMsg">رسالتك <i>*</i></label>
            <textarea id="fMsg" rows="4" placeholder="اكتب رسالتك أو ملاحظاتك حول المشاريع ورحلة التعلّم…" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" id="contactSubmitBtn">إرسال الرسالة
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
          <p class="form-note">بإرسالك النموذج أنت توافق على سياسة الخصوصية الخاصة بي.</p>
        </form>
        <div class="form-success" id="formSuccess">
          <div class="ok"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
          <h4>تم استلام رسالتك بنجاح! ✓</h4>
          <p>تم تسجيل رسالتك بنجاح، وسأطّلع عليها وأتواصل معك في أقرب وقت ممكن.</p>
          <div class="form-success-actions">
            <button type="button" class="btn btn-ghost" id="formResetBtn">إرسال رسالة أخرى</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

// بترجع الفوتر وحقوق الموقع تحت خالص
export function footerHtml(): string {
  return `<!-- الفوتر -->
<footer>
  <div class="container">
    <div class="footer-grid">
      <a href="#top" class="logo">
        ${logoSvg('lg2')}
        <span>محمود مدحت<small>طالب ومطور ويب</small></span>
      </a>
      <nav class="footer-links">
        <a href="#intro">الرئيسية</a>
        <a href="#services">رحلتي</a>
        <a href="#skills">مهاراتي</a>
        <a href="#work">مشاريعي</a>
        <a href="#contact">تواصل معي</a>
      </nav>
    </div>
    <div class="copy">
      <span>© <span id="year">${new Date().getFullYear()}</span> محمود مدحت — جميع الحقوق محفوظة.</span>
    </div>
    <div class="footer-wordmark-wrap" dir="ltr">
      <span class="footer-wordmark" id="footerWordmark" data-text="MAHMOUD" tabindex="0" aria-label="MAHMOUD">MAHMOUD</span>
    </div>
  </div>
</footer>`;
}

// كارت «مفتوح المصدر» — نفس كارت نسخة Vercel، وروابطه على مستودع الموقع
export function specialSourceCard(): string {
  const idx = PROJECTS.length;
  const repoUrl = 'https://github.com/mahmoud-medhat279/mahmoud-medhat';
  const zipUrl = 'https://github.com/mahmoud-medhat279/mahmoud-medhat/archive/refs/heads/main.zip';
  const githubSvg =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z" fill="currentColor" stroke="none"/></svg>';
  const downloadSvg =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
  return `<article class="p-card p-card--special" data-proj-idx="${idx}" data-brand="opensource" data-cat="apps" data-special-source="1">
  <div class="p-media p-special-media">
    <button type="button" class="p-special-stage" data-details-idx="${idx}" aria-label="معاينة تفاصيل موقع محمود مدحت المفتوح المصدر">
      <div class="p-special-grid" aria-hidden="true"></div>
      <div class="p-special-orb" aria-hidden="true"></div>
      <span class="p-special-ribbon">✦ مفتوح المصدر · هديتك</span>
      <div class="p-special-terminal" dir="ltr">
        <div class="p-special-term-bar">
          <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
          <span class="p-special-repo">mahmoud-medhat279/mahmoud-medhat</span>
        </div>
        <div class="p-special-term-code">
          <div class="p-special-comment">// صُنع بشغف وإتقان ليكون بيتي الرقمي</div>
          <div><span class="tk-k">export const</span> <span class="tk-v">portfolio</span> <span class="tk-p">= {</span></div>
          <div>&nbsp;&nbsp;<span class="tk-v">craft</span><span class="tk-p">:</span> <span class="tk-s">"كود نظيف · سريع · ثنائي اللغة"</span><span class="tk-p">,</span></div>
          <div>&nbsp;&nbsp;<span class="tk-v">openSource</span><span class="tk-p">:</span> <span class="tk-n">true</span></div>
          <div><span class="tk-p">};</span></div>
        </div>
        <div class="p-special-pills">
          <span>TypeScript</span><span>Vite</span><span>PWA</span><span>RTL/LTR</span>
        </div>
      </div>
    </button>
    <span class="p-brand-emblem" aria-hidden="true">${githubSvg}</span>
  </div>
  <div class="p-body">
    <div class="p-identity">
      <span class="p-brand-mark" aria-hidden="true">${githubSvg}</span>
      <div class="p-meta-line">
        <span class="p-meta-tag1">موقعنا هذا · Open Source</span>
        <span class="p-meta-sep" aria-hidden="true">·</span>
        <span class="p-meta-tag2 is-opensource">TypeScript · Vite · PWA</span>
      </div>
    </div>
    <h3 title="منصّة «محمود مدحت» — الكود المصدري">منصّة «محمود مدحت» — الكود المصدري</h3>
    <p>هذا الموقع صُمّم بحب ليكون بيتي الرقمي ومساحتي لمشاركة شغفي وتجاربي معكم. كوده متاح بالكامل كهدية مفتوحة المصدر لكل شغوف يتعلّم؛ استكشفه أو حمّله وابدأ إبداعك!</p>
    <div class="p-actions">
      <div class="p-vid-action-row">
        <a href="${zipUrl}" download="mahmoud-medhat-main.zip" target="_blank" rel="noopener noreferrer" class="p-vid-hero-btn p-dl-hero-btn" title="تنزيل الكود المصدري للموقع بصيغة ZIP من GitHub">
          <span class="p-vid-hero-ic" aria-hidden="true">${downloadSvg}</span>
          <span class="p-dl-hero-txt">تحميل الكود المصدري (ZIP)</span>
        </a>
      </div>
      <div class="p-sub-actions p-sub-actions--two">
        <button type="button" class="p-act-btn p-btn-details" data-details-idx="${idx}" title="تفاصيل وبنية الموقع التقنية">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          <span>قصة الموقع</span>
        </button>
        <a href="${repoUrl}" target="_blank" rel="noopener noreferrer" class="p-link-btn p-link p-github-link" title="عرض الكود المصدري على GitHub">
          ${githubSvg}
          <span>GitHub</span>
          ${arrowSvg()}
        </a>
      </div>
    </div>
  </div>
</article>`;
}
