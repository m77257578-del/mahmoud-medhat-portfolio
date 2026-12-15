// ضع مسار صورتك الشخصية هنا
export const PROFILE_PHOTO = '/assets/projects/profile.png';

// بترجع أيقونة اللوجو، وبتاخد معرف التدرج اللوني (gradId) عشان مايتكررش لو اتعرض اللوجو مرتين في الصفحة
export function logoSvg(gradId: string): string {
  return `<svg class="mark" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect width="40" height="40" rx="12" fill="url(#${gradId})"/><path d="M16.5 14.5L11 20l5.5 5.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M23.5 14.5L29 20l-5.5 5.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M21.8 12.5l-3.6 15" stroke="#fff" stroke-width="2.2" opacity=".65" stroke-linecap="round"/><defs><linearGradient id="${gradId}" x1="0" y1="0" x2="40" y2="40"><stop stop-color="#ff6b35"/><stop offset="1" stop-color="#ff4d6d"/></linearGradient></defs></svg>`;
}

// بترجع سهم الاتجاه المستخدم جوه الأزرار
export function arrowSvg(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>`;
}

// عدّل روابط السوشيال ميديا بتاعتك هنا (الواتساب والفيسبوك وتيك توك)
export function socialLinks(extraCls = ''): string {
  const cls = extraCls ? `socials ${extraCls}` : 'socials';
  return `<div class="${cls}">
  <a href="https://wa.me/201040630335" target="_blank" rel="noopener noreferrer" aria-label="واتساب" title="واتساب"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4M12 21.8h-.1a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 18.4-5A9.9 9.9 0 0 1 12 21.8m8.4-18.3A11.8 11.8 0 0 0 12 0 11.9 11.9 0 0 0 1.7 17.8L0 24l6.3-1.7A11.9 11.9 0 0 0 12 24c6.6 0 12-5.4 12-11.9 0-3.2-1.3-6.2-3.6-8.6"/></svg></a>
  <a href="https://www.facebook.com/share/14qsU8pi5iP/" target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" title="فيسبوك"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z"/></svg></a>
  <a href="https://www.tiktok.com/@mahmoud.medhat547" target="_blank" rel="noopener noreferrer" aria-label="تيك توك" title="تيك توك"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a>
</div>`;
}
