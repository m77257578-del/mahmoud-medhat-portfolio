import { Language, ProjectInfo } from '../types';
import { getLang, t } from './i18n';
import { getVideoMeta } from './secureMedia';

// أضف بيانات وتفاصيل مشاريعك هنا (عربي وإنجليزي بنفس ترتيب الكروت)
const DETAILS: Record<Language, ProjectInfo[]> = {
  ar: [
    {
      title: 'تطبيق «روضة القرآن الكريم»',
      type: 'تطبيق إسلامي (PWA)',
      hasDb: false,
      dbTitle: 'بدون قاعدة بيانات — تخزين محلي على الجهاز',
      dbDesc: 'التطبيق مش محتاج سيرفر أو قاعدة بيانات سحابية؛ بيحفظ السور والتفاسير ومكان القراءة في المتصفح (Cache و IndexedDB) عشان يشتغل معاك حتى من غير نت.',
      overview: 'منصة إسلامية لتصفح القرآن الكريم بالرسم العثماني مع التفاسير الميسرة والأحاديث وأذكار الصباح والمساء، وكمان قسم خاص بالقراءات العشر وتلاوات صوتية لمشاهير القراء.',
      techStack: [
        { name: 'TypeScript و Vite و PWA', desc: 'كتابة الكود بـ TypeScript مع Vite ودعم تثبيت التطبيق على الموبايل والكمبيوتر.' },
        { name: 'CSS Grid و RTL/LTR', desc: 'تنسيق مرن يشتغل بشكل مظبوط على الموبايل والشاشات الكبيرة.' },
        { name: 'Web Audio API', desc: 'تشغيل التلاوات الصوتية وحفظ آخر آية وقفت عندها.' },
        { name: 'IndexedDB و Cache API', desc: 'تخزين السور والتفاسير والمفضلة في المتصفح نفسه عشان الفتح السريع.' },
        { name: 'الخط العثماني والبحث', desc: 'ضبط حجم الخط والبحث السريع جوه الآيات والتفاسير بسهولة.' },
      ],
      features: [
        'قراءة القرآن الكريم بالرسم العثماني مع التحكم في تكبير وتصغير الخط.',
        'الاستماع لتلاوات مختلفة مع إمكانية التكرار للحفظ.',
        'تفسير الآيات بضغطة واحدة (التفسير الميسر وابن كثير والسعدي).',
        'قسم خاص بالقراءات العشر المتواترة.',
        'أذكار الصباح والمساء وأدعية ومسبحة إلكترونية.',
        'وضع ليلي ووضع هادئ لراحة العين وقت القراءة.',
      ],
      challenges: [
        {
          problem: 'حجم ملفات السور والتفاسير كان كبير وبيخلي أول فتحة للتطبيق تقيلة.',
          solution: 'قسمت البيانات لملفات JSON صغيرة تتحمل وقت الحاجة بس وتتحفظ في الـ Cache.',
        },
        {
          problem: 'الصوت كان بيقطع أحياناً لما النت يضعف أو الشاشة تتقفل.',
          solution: 'زودت التخزين المسبق للصوت وحفظت آخر ثانية وقف عندها المستخدم عشان يكمل من نفس المكان.',
        },
        {
          problem: 'التشكيل في المصحف كان بيتلخبط على بعض شاشات الموبايل.',
          solution: 'استخدمت خط عربي واضح وضبطت خصائص الخط في الـ CSS عشان التشكيل يفضل مظبوط.',
        },
      ],
    },
    {
      title: 'تطبيق «الطقس حولك»',
      type: 'تطبيق طقس وتوقعات 14 يوم',
      hasDb: false,
      dbTitle: 'بدون قاعدة بيانات — ربط مباشر بالـ API',
      dbDesc: 'التطبيق بيجيب حالة الجو مباشرة من خدمات الأرصاد عبر REST API، وبيخزن آخر بحث مؤقتاً في المتصفح عشان مايكررش الطلبات كل ثانية.',
      overview: 'تطبيق ويب لمعرفة حالة الطقس في أي مدينة أو بموقعك الحالي عبر GPS، وبيعرض درجة الحرارة والرياح والرطوبة ورادار الأمطار وتوقعات 14 يوم.',
      techStack: [
        { name: 'TypeScript و Vite و CSS', desc: 'واجهة تتغير ألوانها حسب حالة الجو والليل والنهار.' },
        { name: 'REST APIs', desc: 'جلب بيانات الطقس الحية من واجهات الأرصاد مباشرة.' },
        { name: 'Geolocation API', desc: 'تحديد موقعك الحالي بضغطة زر عشان يجيب طقس منطقتك.' },
        { name: 'رسوم SVG بيانية', desc: 'رسم منحنى درجات الحرارة خلال اليوم بشكل واضح.' },
        { name: 'خريطة الرادار', desc: 'عرض حركة السحب والأمطار على الخريطة.' },
      ],
      features: [
        'تحديد الموقع الحالي تلقائياً وعرض حالة الجو في ثواني.',
        'بحث سريع عن أي مدينة بالعربي أو الإنجليزي.',
        'رسم بياني بيوضح تغير الحرارة خلال 24 ساعة.',
        'توقعات تفصيلية لمدة 14 يوم ونسبة سقوط الأمطار.',
        'متابعة السحب والرياح على خريطة الرادار.',
        'ألوان الخلفية بتتغير حسب الجو والوقت.',
      ],
      challenges: [
        {
          problem: 'تكرار البحث بسرعة كان بيزود عدد الطلبات على الـ API المجاني.',
          solution: 'أضفت تأخير بسيط أثناء الكتابة (Debounce) وحفظت نتيجة المدينة لمدة 15 دقيقة.',
        },
        {
          problem: 'منحنى درجات الحرارة كان بيتضغط ويبوظ شكله على شاشات الموبايل الصغيرة.',
          solution: 'عملت دالة SVG بسيطة تحسب عرض الشاشة وترسم المنحنى على مقاسها بالظبط.',
        },
        {
          problem: 'لو المستخدم رفض إذن الموقع، التطبيق كان بيقف على شاشة فاضية.',
          solution: 'خليته يعرض مدينة افتراضية فوراً مع رسالة واضحة وشريط البحث.',
        },
      ],
    },
    {
      title: 'منصة فصل «٩/١ ث»',
      type: 'منصة تواصل لفصل دراسي',
      hasDb: true,
      dbTitle: 'قاعدة بيانات سحابية (Firestore و Auth)',
      dbDesc: 'المنصة مربوطة بقاعدة بيانات سحابية عشان الرسايل تتحدث لحظياً بين طلاب الفصل، مع حفظ الغياب والدرجات ولوحة الشرف بصلاحيات محددة لرائد الفصل.',
      overview: 'منصة تجمع طلاب فصل ٩/١ بمدرسة الحامول الثانوية بنين لتنظيم شؤون الفصل والتواصل الدراسي، فيها شات جماعي، سجل حضور وغياب، جدول امتحانات، ولوحة شرف.',
      techStack: [
        { name: 'TypeScript و React و Tailwind', desc: 'واجهة متجاوبة وسريعة لطلاب الفصل على الموبايل.' },
        { name: 'قاعدة بيانات لحظية', desc: 'تحديث الرسايل والدرجات أول بأول بدون ريفريش للصفحة.' },
        { name: 'تسجيل الدخول والصلاحيات', desc: 'صلاحيات خاصة لرائد الفصل ومسؤول المنصة لتعديل الغياب والدرجات.' },
        { name: 'سجل الغياب ولوحة الشرف', desc: 'حساب نسب الحضور وترتيب الطلاب المتفوقين.' },
      ],
      features: [
        'غرفة شات جماعية بين طلاب الفصل للمذاكرة والواجبات.',
        'لوحة شرف لتكريم المتفوقين في الفصل.',
        'سجل حضور وغياب يومي واضح لكل طالب.',
        'جدول الحصص ومواعيد الامتحانات والإعلانات المهمة.',
        'مكان مشترك لتحميل الملازم والملفات بصيغة PDF.',
        'إرسال الاقتراحات والشكاوى لرائد الفصل.',
      ],
      challenges: [
        {
          problem: 'الرسايل كانت بتتأخر أو تتكرر وقت ما شبكة الموبايل تكون ضعيفة في المدرسة.',
          solution: 'خليت الرسالة تظهر فوراً في الشاشة مع رقم تعريفي فريد يمنع تكرارها.',
        },
        {
          problem: 'حماية سجل الغياب والدرجات من أي تعديل غير مسموح.',
          solution: 'ضبطت قواعد الأمان بحيث القراءة تكون متاحة للطلاب والتعديل لحساب رائد الفصل فقط.',
        },
        {
          problem: 'الطلاب محتاجين يعرفوا تنبيهات الامتحانات بسرعة.',
          solution: 'أضفت تنبيهات واضحة جوه الموقع تظهر فور نزول أي إعلان جديد.',
        },
      ],
    },
    {
      title: 'تطبيق «لقطة استوديو»',
      type: 'تسجيل شاشة وتعديل فيديو',
      hasDb: false,
      dbTitle: 'بدون قاعدة بيانات — كل الشغل جوه المتصفح',
      dbDesc: 'التطبيق مش بيرفع أي فيديو على الإنترنت؛ تسجيل الشاشة ودمج الصوت وقص الفيديو بيتم بالكامل جوه جهاز المستخدم عشان السرعة والخصوصية.',
      overview: 'استوديو ويب لتسجيل الشاشة وأخذ صور لسطح المكتب بدون تحميل برامج، مع إمكانية تسجيل المايك وصوت الجهاز والكاميرا وقص الفيديو وتحويل الصيغ.',
      techStack: [
        { name: 'TypeScript و Web Workers', desc: 'توزيع الشغل التقيل عشان واجهة التطبيق ماتعلقش وقت التسجيل.' },
        { name: 'Screen Capture API', desc: 'تصوير الشاشة أو نافذة محددة بجودة عالية حتى 1080p.' },
        { name: 'MediaRecorder API', desc: 'تسجيل وحفظ الفيديو مباشرة من المتصفح.' },
        { name: 'Web Audio API', desc: 'دمج صوت المايك وصوت الكمبيوتر مع تقليل الصدى.' },
        { name: 'HTML5 Canvas و IndexedDB', desc: 'إضافة الكاميرا الدائرية والرسم على الصور وحفظ التسجيلات محلياً.' },
      ],
      features: [
        'تسجيل الشاشة كلها أو نافذة أو تاب معين بجودة HD.',
        'تسجيل صوت المايك وصوت الجهاز مع بعض في نفس الوقت.',
        'تشغيل الكاميرا في دايرة صغيرة فوق التسجيل مع تحريكها.',
        'أخذ سكرين شوت والرسم عليها بأسهم ونصوص أو تمويه.',
        'قص أجزاء من الفيديو بسهولة جوه الموقع.',
        'تحويل التسجيلات إلى MP4 أو GIF أو استخراج الصوت MP3.',
      ],
      challenges: [
        {
          problem: 'كان فيه فرق توقيت وصدى صوت بين المايك وصوت الجهاز.',
          solution: 'استخدمت AudioContext لدمج القناتين مع فلتر يمنع الصدى قبل حفظ الفيديو.',
        },
        {
          problem: 'الرامات كانت بتتملي لما التسجيل يطول بجودة عالية.',
          solution: 'قسمت حفظ الفيديو لأجزاء صغيرة أول بأول بدل ما يتخزن كله مرة واحدة في الذاكرة.',
        },
        {
          problem: 'المستخدمين بيخافوا على خصوصية شاشاتهم وقت التسجيل.',
          solution: 'خليت كل المعالجة والحفظ على جهاز المستخدم فقط من غير أي رفع لسيرفرات.',
        },
      ],
    },
    {
      title: 'متجر «سيكو ستوديو» للأزياء (نسخة تجريبية)',
      type: 'متجر ملابس تفاعلي · 3D',
      hasDb: true,
      dbTitle: 'قاعدة بيانات سحابية (Firestore و Auth)',
      dbDesc: 'النسخة التجريبية بتستخدم قاعدة بيانات سحابية لحفظ المنتجات والمقاسات وسلة الشراء والطلبات التجريبية، مع لوحة إدارة للمتجر.',
      overview: 'متجر إلكتروني عصري لملابس الستريت وير فيه شماعة ملابس تفاعلية 3D بتخليك تتفرج على الهوديز والتيشيرتات والجاكيتات بشكل مختلف، مع سلة مشتريات ولوحة إدارة.',
      techStack: [
        { name: 'Next.js و TypeScript و Tailwind', desc: 'متجر سريع بتصميم متجاوب ودعم كامل للغة العربية.' },
        { name: 'قاعدة بيانات سحابية', desc: 'إدارة المنتجات والمقاسات وحفظ سلة الشراء والطلبات.' },
        { name: 'حركات CSS 3D', desc: 'تحريك الشماعة وعرض المنتجات بزوايا مختلفة بسلاسة.' },
        { name: 'إدارة المقاسات والمخزون', desc: 'متابعة الكمية المتاحة لكل لون ومقاس عشان مايحصلش خطأ في الطلب.' },
        { name: 'لوحة تحكم التاجر', desc: 'إضافة وتعديل المنتجات ومتابعة حالة الطلبات.' },
      ],
      features: [
        'شماعة ملابس 3D تفاعلية لتصفح القطع بشكل ممتع.',
        'معاينة تفاصيل الملابس من زوايا متعددة.',
        'تصفية سريعة حسب نوع الملابس.',
        'سلة مشتريات بتحسب الإجمالي والشحن تلقائياً.',
        'طلب سريع والتواصل مع التاجر على واتساب.',
        'لوحة إدارة لمتابعة المبيعات والمخزون.',
      ],
      challenges: [
        {
          problem: 'حركة الشماعة 3D كانت تقيلة شوية على الموبايلات الضعيفة.',
          solution: 'استخدمت تحريك CSS 3D خفيف بدل مكتبات 3D التقيلة عشان تشتغل بسلاسة.',
        },
        {
          problem: 'ضبط الكمية المتاحة مع تعدد الألوان والمقاسات لكل قطعة.',
          solution: 'ربطت كل مقاس ولون برقم خاص في المخزون يتنقص أول ما الطلب يتأكد.',
        },
        {
          problem: 'عمل نسخة تجريبية تشتغل كاملة للزوار من غير دفع حقيقي.',
          solution: 'جهزت بيانات تجريبية كاملة تخلي الزائر يجرب السلة والطلب ولوحة التحكم بحرية.',
        },
      ],
    },
    {
      title: 'منصّة «محمود مدحت» — الكود المصدري',
      type: 'موقع مفتوح المصدر (TypeScript + Vite)',
      hasDb: false,
      dbTitle: 'بدون قاعدة بيانات — الموقع ستاتيك بالكامل',
      dbDesc: 'الموقع بيتبني بـ Vite لملفات ستاتيك، ومحتاجش سيرفر ولا قاعدة بيانات؛ المحتوى كله جوه الكود وبيتنشر على Cloudflare Pages وVercel.',
      overview: 'الموقع اللي بتشوفه دلوقتى: معرض شخصي بيعرض المشاريع ورحلة التعلّم، بدعم عربي/إنجليزي (RTL/LTR)، وتثبيت كتطبيق PWA. الكود كله متاح على GitHub كهدية مفتوحة المصدر لأي حد بيتعلم.',
      techStack: [
        { name: 'TypeScript و Vite', desc: 'كود منظم ومقسم لموديولات ووحدات عرض، وبناء سريع لملفات ستاتيك.' },
        { name: 'CSS حديث و RTL/LTR', desc: 'تنسيق متجاوب مع دعم الاتجاهين وتبديل لغة فوري.' },
        { name: 'PWA', desc: 'تثبيت الموقع على الموبايل والكمبيوتر مع عمل جزئي بدون نت.' },
        { name: 'Cloudflare Pages و Vercel', desc: 'نشر تلقائي من GitHub على استضافتين.' },
      ],
      features: [
        'كود المصدر كامل على GitHub مع ملف ZIP جاهز للتحميل.',
        'دعم العربية والإنجليزية مع حفظ اختيار اللغة.',
        'معرض مشاريع مع تفاصيل تقنية لكل مشروع.',
        'مساعد ذكي داخل الموقع بيجاوب زواره.',
      ],
      challenges: [
        { problem: 'الموقع كان منشور على استضافة واحدة وبقى عايز نسخة تانية مستقلة.', solution: 'نقلت الكود لمستودع على حساب المنصة ونشرته على Cloudflare Pages جنب Vercel من غير ما ألمس الدومين القديم.' },
        { problem: 'المساعد الذكي محتاج مفاتيح موديلات من غير ما تتكشف للزائر.', solution: 'المفاتيح متخزنة كأسرار على Cloudflare، والواجهة بتنادي endpoint على السيرفر بس.' },
      ],
    },
  ],
  en: [
    {
      title: 'Rawdat Al-Quran Al-Karim',
      type: 'Islamic Web App (PWA)',
      hasDb: false,
      dbTitle: 'No Database — Saved Locally on Device',
      dbDesc: 'This app runs without a backend database. Surahs, Tafsir texts, and reading bookmarks are stored locally using Cache API and IndexedDB so everything works offline too.',
      overview: 'An Islamic web app for reading the Holy Quran in Uthmanic script with simple Tafsir, Hadiths, daily Adhkar, and a section for the Ten Recitations with audio.',
      techStack: [
        { name: 'TypeScript · Vite · PWA', desc: 'Clean TypeScript code bundled with Vite and installable as a PWA.' },
        { name: 'CSS Grid & RTL/LTR', desc: 'Responsive layout that adapts smoothly across mobile and desktop.' },
        { name: 'Web Audio API', desc: 'Audio playback for recitations with saved resume positions.' },
        { name: 'IndexedDB & Cache API', desc: 'Local browser storage for surahs, tafsir, and user bookmarks.' },
        { name: 'Arabic Fonts & Search', desc: 'Adjustable font sizing and quick verse search on the client.' },
      ],
      features: [
        'Clear Uthmanic Quran text with customizable font size.',
        'Audio recitations with repeat options for memorization.',
        'Quick one-click Tafsir (Al-Mukhtasar, Ibn Kathir, Al-Saadi).',
        'Dedicated section for the Ten Recitations (Qira’at).',
        'Daily Adhkar, Duas, and a digital Tasbih counter.',
        'Dark mode and soft paper theme for comfortable reading.',
      ],
      challenges: [
        {
          problem: 'Large surah and tafsir JSON files slowed down the first load.',
          solution: 'Split the data into smaller JSON chunks loaded on demand and saved in Cache API.',
        },
        {
          problem: 'Audio sometimes stopped on weak mobile connections.',
          solution: 'Added extra buffering and saved the exact playback second to resume smoothly.',
        },
        {
          problem: 'Arabic diacritics looked slightly off on some mobile browsers.',
          solution: 'Picked an optimized Arabic webfont and adjusted CSS font settings.',
        },
      ],
    },
    {
      title: 'Weather Around You',
      type: 'Weather App & 14-Day Forecast',
      hasDb: false,
      dbTitle: 'No Database — Direct Weather API',
      dbDesc: 'Fetches live weather data directly from public weather REST APIs and caches recent cities in the browser for fast switching.',
      overview: 'A weather web app to check live conditions anywhere via city search or GPS, displaying temperature, wind, humidity, rain radar, and a 14-day forecast.',
      techStack: [
        { name: 'TypeScript · Vite · CSS3', desc: 'Adaptive UI themes that change colors based on weather and time of day.' },
        { name: 'Weather REST APIs', desc: 'Direct fetch calls to live weather forecast endpoints.' },
        { name: 'Geolocation API', desc: 'One-click GPS detection for local weather.' },
        { name: 'SVG Temperature Chart', desc: 'Responsive hourly temperature curve drawn with SVG.' },
        { name: 'Radar Map View', desc: 'Interactive map layer showing clouds and rain movement.' },
      ],
      features: [
        'Auto-detects your current location in seconds.',
        'Fast city search supporting Arabic and English names.',
        '24-hour hourly temperature graph.',
        '14-day forecast with rain probability and UV index.',
        'Live radar view for clouds and wind.',
        'Dynamic theme colors matching day/night and weather.',
      ],
      challenges: [
        {
          problem: 'Typing quickly triggered too many requests to the free weather API.',
          solution: 'Added search input debouncing and a 15-minute local cache for visited cities.',
        },
        {
          problem: 'The hourly temperature curve looked squished on narrow phones.',
          solution: 'Wrote a small responsive SVG helper that scales points to the screen width.',
        },
        {
          problem: 'Denying location permission left the home screen empty.',
          solution: 'Added a fallback default city with a clear notice and search bar.',
        },
      ],
    },
    {
      title: 'Class 9/1 Student Portal',
      type: 'Classroom Portal & Honor Board',
      hasDb: true,
      dbTitle: 'Cloud Database & Auth',
      dbDesc: 'Uses a cloud database and authentication to sync classmate chat messages in real time and manage attendance and honor board records securely.',
      overview: 'A school portal built for Class 9/1 students at El-Hamoul Secondary Boys School with live group chat, daily attendance tracking, exam schedules, and an honor board.',
      techStack: [
        { name: 'TypeScript · React · Tailwind CSS', desc: 'Responsive web app built for students on mobile and desktop.' },
        { name: 'Realtime Database', desc: 'Live updates for classroom chat messages and announcements.' },
        { name: 'Auth & Permissions', desc: 'Role checks so only the class lead can edit attendance and grades.' },
        { name: 'Attendance & Leaderboard', desc: 'Automatic attendance stats and student honor board.' },
      ],
      features: [
        'Live group chat for classmates to discuss lessons and homework.',
        'Honor board highlighting top-performing students.',
        'Clear daily attendance record for each student.',
        'Weekly timetable, exam dates, and class announcements.',
        'Shared section to download PDF study sheets.',
        'Simple form to send feedback to the class lead.',
      ],
      challenges: [
        {
          problem: 'Messages were delayed or duplicated on weak school mobile data.',
          solution: 'Displayed sent messages immediately with unique IDs to prevent duplicates.',
        },
        {
          problem: 'Protecting attendance and grade records from unauthorized edits.',
          solution: 'Set database rules allowing students to read while restricting writes to the class lead.',
        },
        {
          problem: 'Making sure students notice urgent exam updates quickly.',
          solution: 'Added clear in-app alerts whenever a new announcement is posted.',
        },
      ],
    },
    {
      title: 'Laqta Studio',
      type: 'Screen Recorder & Media Editor',
      hasDb: false,
      dbTitle: 'No Database — Runs 100% in Browser',
      dbDesc: 'No files are uploaded to any server. Screen recording, audio mixing, video trimming, and format conversion all happen locally inside the browser.',
      overview: 'An in-browser screen recorder and media tool requiring no downloads. Captures screen, window, or tab with mic, system audio, and webcam overlay, plus trimming and conversion.',
      techStack: [
        { name: 'TypeScript · Web Workers', desc: 'Keeps the interface smooth while recording and exporting video.' },
        { name: 'Screen Capture API', desc: 'Records screen or selected window up to 1080p.' },
        { name: 'MediaRecorder API', desc: 'Captures and saves video directly inside the browser.' },
        { name: 'Web Audio API', desc: 'Mixes mic and system sound with echo reduction.' },
        { name: 'Canvas & IndexedDB', desc: 'Floating webcam bubble, image annotations, and local clip library.' },
      ],
      features: [
        'Record full screen, app window, or browser tab in HD.',
        'Capture microphone and system audio at the same time.',
        'Draggable circular webcam overlay while recording.',
        'Quick screenshots with arrows, text, and blur tools.',
        'Built-in video trimmer to cut clips.',
        'Export recordings to MP4, GIF, or MP3 audio.',
      ],
      challenges: [
        {
          problem: 'Audio echo and sync drift between mic and system audio.',
          solution: 'Merged both audio tracks through Web Audio API with echo cancellation before recording.',
        },
        {
          problem: 'High memory usage during long 1080p recordings.',
          solution: 'Saved recorded chunks progressively to local storage instead of keeping everything in RAM.',
        },
        {
          problem: 'User privacy concerns when recording work or personal screens.',
          solution: 'Kept all recording and editing strictly local on the user device with zero uploads.',
        },
      ],
    },
    {
      title: 'SICKO Studio (Demo Version)',
      type: 'Streetwear Store & 3D Hanger',
      hasDb: true,
      dbTitle: 'Cloud Database & Auth',
      dbDesc: 'The demo uses a cloud database to manage products, sizes, shopping bags, sample orders, and the merchant inventory panel.',
      overview: 'A streetwear e-commerce demo featuring an interactive 3D clothing rack where shoppers can browse hoodies, tees, and jackets, add to bag, and test the merchant dashboard.',
      techStack: [
        { name: 'Next.js · TypeScript · Tailwind', desc: 'Fast responsive storefront with full Arabic and RTL support.' },
        { name: 'Cloud Database', desc: 'Manages apparel items, sizes, cart items, and demo orders.' },
        { name: 'CSS 3D Transforms', desc: 'Smooth interactive clothing rack and product preview.' },
        { name: 'Stock & Sizes Tracking', desc: 'Tracks available quantities per size and color.' },
        { name: 'Merchant Dashboard', desc: 'Manage items, update stock, and review order status.' },
      ],
      features: [
        'Interactive 3D clothing rack for browsing products.',
        'Multi-angle garment showcase.',
        'Quick filtering by clothing category.',
        'Shopping bag with automatic total calculation.',
        'Fast checkout flow with WhatsApp contact option.',
        'Admin panel to manage products and orders.',
      ],
      challenges: [
        {
          problem: '3D rack animations lagged slightly on older budget phones.',
          solution: 'Used lightweight CSS 3D transforms instead of heavy 3D libraries for smooth motion.',
        },
        {
          problem: 'Preventing orders for out-of-stock sizes or colors.',
          solution: 'Tracked each color/size variant separately and marked sold-out items automatically.',
        },
        {
          problem: 'Letting visitors try both shopping and admin tools without real payments.',
          solution: 'Built a full interactive demo mode with sample products and test checkout.',
        },
      ],
    },
    {
      title: 'Mahmoud Medhat — Source Code',
      type: 'Open-source site (TypeScript + Vite)',
      hasDb: false,
      dbTitle: 'No database — a fully static site',
      dbDesc: 'Built with Vite into static files; no server or database. The content lives in the code and deploys to Cloudflare Pages and Vercel.',
      overview: 'The site you are looking at: a personal portfolio with projects and the learning journey, Arabic/English support (RTL/LTR) and PWA install. The whole codebase is public on GitHub as a gift to anyone learning.',
      techStack: [
        { name: 'TypeScript and Vite', desc: 'Organised modules and view units with a fast static build.' },
        { name: 'Modern CSS, RTL/LTR', desc: 'Responsive layout supporting both directions with instant language switching.' },
        { name: 'PWA', desc: 'Installs on phone and desktop and keeps working partly offline.' },
        { name: 'Cloudflare Pages and Vercel', desc: 'Automatic deploys from GitHub to two hosts.' },
      ],
      features: [
        'Full source on GitHub plus a ready ZIP download.',
        'Arabic and English with the choice remembered.',
        'A projects gallery with technical detail for each project.',
        'A built-in AI assistant that answers visitors.',
      ],
      challenges: [
        { problem: 'The site was published on a single host and needed an independent second copy.', solution: 'Moved the code to a repo on the platform account and deployed it to Cloudflare Pages alongside Vercel without touching the old domain.' },
        { problem: 'The assistant needs model keys that must never reach a visitor.', solution: 'Keys are stored as Cloudflare secrets and the UI only calls a server-side endpoint.' },
      ],
    },
  ],
};

let activeIdx = 0;

// بتعرض تفاصيل ومميزات المشروع المختار جوه النافذة حسب اللغة الحالية، والمدخل هو رقم المشروع (idx)
export function showDetails(idx: number): void {
  const cards = document.querySelectorAll<HTMLElement>('#work .p-card');
  const card = cards[idx] || document.querySelector<HTMLElement>(`#work .p-card[data-proj-idx="${idx}"]`);
  const lang = getLang();
  const tr = t();
  const list = DETAILS[lang] || DETAILS.ar;
  if (idx < 0 || idx >= list.length) return;
  activeIdx = idx;
  const data = list[activeIdx];

  const pdNumBadge = document.getElementById('pdNumBadge');
  const pdDbBadge = document.getElementById('pdDbBadge');
  const pdTypeBadge = document.getElementById('pdTypeBadge');
  const pdTitle = document.getElementById('pdTitle');
  const pdVisitBtn = document.getElementById('pdVisitBtn') as HTMLAnchorElement | null;
  const pdOpenVidBtn = document.getElementById('pdOpenVidBtn') as HTMLButtonElement | null;
  const pdBody = document.getElementById('pdBody');

  if (pdNumBadge) pdNumBadge.textContent = lang === 'en' ? `Project ${activeIdx + 1}` : `مشروع ${activeIdx + 1}`;
  if (pdTypeBadge) pdTypeBadge.textContent = data.type;
  if (pdDbBadge) {
    pdDbBadge.textContent = data.hasDb ? tr.pdDbYesBadge : tr.pdDbNoBadge;
    pdDbBadge.className = 'pd-badge ' + (data.hasDb ? 'has-db' : 'no-db');
  }
  if (pdTitle) pdTitle.textContent = data.title;

  const href = card?.querySelector<HTMLAnchorElement>('.p-link')?.getAttribute('href') || '';
  if (pdVisitBtn) {
    pdVisitBtn.href = href || '#';
    pdVisitBtn.style.display = href.startsWith('http') ? '' : 'none';
    const visitText = document.getElementById('pdVisitText');
    if (visitText) visitText.textContent = tr.pdVisitText;
  }

  if (pdOpenVidBtn) {
    pdOpenVidBtn.style.display = getVideoMeta(activeIdx).hasVideo ? '' : 'none';
  }
  if (!pdBody) return;

  const techHtml = data.techStack
    .map(
      (item) => `
    <div class="pd-tech-card">
      <span class="pd-tech-name">
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        ${item.name}
      </span>
      <p class="pd-tech-desc">${item.desc}</p>
    </div>
  `
    )
    .join('');

  const featuresHtml = data.features
    .map(
      (f) => `
    <li class="pd-feature-item">
      <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
      <span>${f}</span>
    </li>
  `
    )
    .join('');

  const challengesHtml = data.challenges
    .map(
      (c, i) => `
    <div class="pd-challenge-card">
      <div class="pd-prob-row">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <span><b>${lang === 'en' ? `Problem ${i + 1}:` : `مشكلة واجهتني ${i + 1}:`}</b> ${c.problem}</span>
      </div>
      <div class="pd-sol-row">
        <span><b>${lang === 'en' ? 'How I Solved It:' : 'إزاي حليتها:'}</b> ${c.solution}</span>
      </div>
    </div>
  `
    )
    .join('');

  const dbIcon = data.hasDb
    ? '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>'
    : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>';

  pdBody.innerHTML = `
    <section class="pd-section">
      <h4 class="pd-sec-title">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        ${tr.pdSecOverview}
      </h4>
      <p class="pd-overview-text">${data.overview}</p>
    </section>
    <section class="pd-section">
      <h4 class="pd-sec-title">
        <svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
        ${tr.pdSecTech}
      </h4>
      <div class="pd-tech-grid">${techHtml}</div>
    </section>
    <section class="pd-section">
      <h4 class="pd-sec-title">
        <svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        ${tr.pdSecChallenges}
      </h4>
      <div class="pd-challenges">${challengesHtml}</div>
    </section>
    <section class="pd-section">
      <h4 class="pd-sec-title">
        <svg viewBox="0 0 24 24"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        ${tr.pdSecFeatures}
      </h4>
      <ul class="pd-features-list">${featuresHtml}</ul>
    </section>
    <section class="pd-section">
      <h4 class="pd-sec-title">
        <svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
        ${tr.pdSecDatabase}
      </h4>
      <div class="pd-db-box ${data.hasDb ? 'has-db' : 'no-db'}">
        <div class="pd-db-icon" aria-hidden="true">${dbIcon}</div>
        <div class="pd-db-content">
          <h5 class="pd-db-title">${data.dbTitle}</h5>
          <p class="pd-db-desc">${data.dbDesc}</p>
        </div>
      </div>
    </section>
  `;
}

// بتفتح نافذة تفاصيل المشروع وتوقف سكرول الصفحة الخلفية (idx: رقم المشروع)
function openDetails(idx: number): void {
  const modal = document.getElementById('projectDetailsModal');
  const pdBody = document.getElementById('pdBody');
  if (!modal || !pdBody) return;
  activeIdx = idx;
  const card = document.querySelector<HTMLElement>(`#work .p-card[data-proj-idx="${idx}"]`);
  const brand = card?.getAttribute('data-brand') || '';
  if (brand) modal.setAttribute('data-brand', brand);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  showDetails(activeIdx);
  pdBody.scrollTop = 0;
}

// بتقفل نافذة التفاصيل وترجع سكرول الصفحة طبيعي
function closeDetails(): void {
  const modal = document.getElementById('projectDetailsModal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

// بتشغل نافذة تفاصيل المشاريع وتربط أزرار المعاينة (onPreview: دالة فتح الصورة أو الفيديو)
export function initDetails(onPreview?: (idx: number, mode: 'image' | 'video') => void): void {
  const modal = document.getElementById('projectDetailsModal');
  const closeBtn = document.getElementById('pdCloseBtn');
  const doneBtn = document.getElementById('pdDoneBtn');
  const imgBtn = document.getElementById('pdOpenImgBtn');
  const vidBtn = document.getElementById('pdOpenVidBtn');
  if (!modal) return;

  document.getElementById('projectsTrack')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('.p-btn-details');
    if (!btn) return;
    e.preventDefault();
    openDetails(Number(btn.getAttribute('data-details-idx') || 0));
  });

  closeBtn?.addEventListener('click', closeDetails);
  doneBtn?.addEventListener('click', closeDetails);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDetails();
  });

  imgBtn?.addEventListener('click', () => {
    closeDetails();
    onPreview?.(activeIdx, 'image');
  });
  vidBtn?.addEventListener('click', () => {
    closeDetails();
    onPreview?.(activeIdx, 'video');
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.hidden && e.key === 'Escape') closeDetails();
  });
}
