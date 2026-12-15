// أضف روابط الفيديوهات هنا (رقم المشروع قصاده رابط الفيديو ومدته بالثواني)
const VIDEOS: Record<number, { url: string; duration: number }> = {
  0: {
    url: 'https://github.com/m77257578-del/video1/releases/download/v1.0.0/rawda.mp4',
    duration: 108.6,
  },
  1: {
    url: 'https://github.com/m77257578-del/video1/releases/download/v1.0.0/weather.mp4',
    duration: 21.5,
  },
  2: {
    url: 'https://github.com/m77257578-del/video1/releases/download/v1.0.0/class91.mp4',
    duration: 16.0,
  },
  3: {
    url: 'https://github.com/m77257578-del/video1/releases/download/v1.0.0/laqta.mp4',
    duration: 51.6,
  },
  4: {
    url: 'https://github.com/m77257578-del/video1/releases/download/v1.0.0/sicko.mp4',
    duration: 108.0,
  },
};

// بترجع هل المشروع ليه فيديو معاينة ولا لأ مع مدته بالثواني، والمدخل هو رقم المشروع (idx)
export function getVideoMeta(idx: number): { hasVideo: boolean; duration: number } {
  const item = VIDEOS[idx];
  if (!item || !item.url) return { hasVideo: false, duration: 0 };
  return { hasVideo: true, duration: item.duration };
}

// بتجيب رابط الفيديو ومدته عشان المشغل يجهزه، والمدخلات هي رقم المشروع (idx) ومدة بديلة (dur)
export function getVideoSources(idx: number, dur = 0): { url: string; duration: number } {
  const item = VIDEOS[idx];
  if (!item) return { url: '', duration: 0 };
  return {
    url: item.url,
    duration: item.duration || dur,
  };
}

// بتخفي زر التحميل الافتراضي من مشغل المتصفح، والمدخل هو عنصر الفيديو (video)
export function lockVideo(video: HTMLVideoElement): void {
  video.setAttribute('controlsList', 'nodownload');
}
