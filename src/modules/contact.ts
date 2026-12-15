import { getLang, t } from './i18n';

const DRAFT_KEY = 'portfolio_contact_draft';

interface Draft {
  name: string;
  phone: string;
  msg: string;
}

let wasOffline = false;

// بتحدّث رسالة نجاح الإرسال لو المستخدم غيّر اللغة وهي مفتوحة
export function syncContactLang(): void {
  const tr = t();
  const lang = getLang();
  const resetBtn = document.getElementById('formResetBtn');
  if (resetBtn) resetBtn.textContent = tr.formResetBtn;
  const box = document.getElementById('formSuccess');
  if (!box || !box.classList.contains('show')) return;
  const h4 = box.querySelector('h4');
  const p = box.querySelector('p');
  if (wasOffline) {
    if (h4) h4.textContent = lang === 'en' ? 'You are currently offline!' : 'أنت غير متصل بالإنترنت حالياً!';
    if (p) {
      p.textContent =
        lang === 'en'
          ? 'Your message draft has been saved locally. Please submit again once your internet connection returns.'
          : 'تم حفظ مسودة رسالتك محلياً على جهازك — يرجى إعادة الإرسال فور عودة الاتصال بالإنترنت.';
    }
  } else {
    if (h4) h4.textContent = tr.successTitle;
    if (p) p.textContent = tr.successDesc;
  }
}

// بتشغل نموذج التواصل وتحفظ المسودة وتتحقق من صحة البيانات قبل الإرسال
export function initContact(): void {
  const form = document.getElementById('contactForm') as HTMLFormElement | null;
  const nameIn = document.getElementById('fName') as HTMLInputElement | null;
  const phoneIn = document.getElementById('fPhone') as HTMLInputElement | null;
  const msgIn = document.getElementById('fMsg') as HTMLTextAreaElement | null;
  const box = document.getElementById('formSuccess');
  const resetBtn = document.getElementById('formResetBtn') as HTMLButtonElement | null;

  if (!form || !nameIn || !msgIn) return;

  // بنسترجع المسودة المحفوظة عشان لو الصفحة اتقفلت بالغلط مايضيعش كلام المستخدم
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const draft = JSON.parse(raw) as Partial<Draft>;
      if (draft.name) nameIn.value = draft.name;
      if (phoneIn && draft.phone) phoneIn.value = draft.phone;
      if (draft.msg) msgIn.value = draft.msg;
    }
  } catch {}

  const saveDraft = () => {
    try {
      const draft: Draft = {
        name: nameIn.value,
        phone: phoneIn ? phoneIn.value : '',
        msg: msgIn.value,
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {}
  };

  [nameIn, phoneIn, msgIn].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', () => {
      saveDraft();
      el.setCustomValidity('');
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = '';
      if (box) box.classList.remove('show');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = getLang();
    const name = nameIn.value.trim().slice(0, 120);
    const phone = phoneIn ? phoneIn.value.trim().slice(0, 40) : '';
    const msg = msgIn.value.trim().slice(0, 4000);

    // التحقق من صحة البيانات قبل الإرسال لتجنب الطلبات الفارغة أو الأرقام الغلط
    nameIn.setCustomValidity(name ? '' : lang === 'en' ? 'Please enter your name.' : 'يرجى إدخال الاسم.');

    if (phoneIn) {
      const digits = phone.replace(/[^\d]/g, '');
      if (!phone) {
        phoneIn.setCustomValidity(lang === 'en' ? 'Please enter your phone number.' : 'يرجى إدخال رقم الهاتف.');
      } else if (digits.length < 7 || digits.length > 15 || !/^[+\d\s()-]+$/.test(phone)) {
        phoneIn.setCustomValidity(lang === 'en' ? 'Please enter a valid phone number.' : 'يرجى إدخال رقم هاتف صحيح.');
      } else {
        phoneIn.setCustomValidity('');
      }
    }

    msgIn.setCustomValidity(msg ? '' : lang === 'en' ? 'Please write your message.' : 'يرجى كتابة تفاصيل رسالتك.');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // لو المستخدم أوفلاين بنحتفظ بالمسودة ونبلغه بدل ما يطلعله خطأ في الشبكة
    if (!navigator.onLine) {
      wasOffline = true;
      form.style.display = 'none';
      if (box) {
        box.classList.add('show');
        syncContactLang();
      }
      return;
    }

    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}

    wasOffline = false;
    form.style.display = 'none';
    if (box) {
      box.classList.add('show');
      syncContactLang();
    }
  });
}
