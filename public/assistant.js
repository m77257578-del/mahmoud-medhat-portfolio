/* مساعد محمود مدحت — واجهة الشات.
   المنطق كله على السيرفر (/api/chat على Cloudflare)، فالملف ده مافيهوش أى مفاتيح. */
(function () {
  var API = 'https://mahmoud-medhat.pages.dev/api/chat';
  var AVATAR = '/assistant-red-robot-72e33ddf.png';
  var history = [];
  var busy = false;

  var css = ''
    + '#mh-assist-btn,#mh-assist,#mh-assist *{box-sizing:border-box}'
    + '#mh-assist .mh-head{position:static;margin:0;width:auto;max-width:none;transform:none;height:auto;box-shadow:none;border-radius:0}'
    + '#mh-assist-btn{position:fixed;right:18px;bottom:18px;left:auto;z-index:2147483000;width:56px;height:56px;border-radius:999px;border:1px solid rgba(226,59,78,.45);background:radial-gradient(circle at 30% 25%,#7a1620,#2a0609 70%);box-shadow:0 10px 30px rgba(226,59,78,.35);cursor:pointer;display:grid;place-items:center;padding:0;transition:transform .18s ease}'
    + '#mh-assist-btn:hover{transform:translateY(-2px)}'
    + '#mh-assist-btn img{width:34px;height:34px;display:block;border-radius:50%;object-fit:cover}'
    + '#mh-assist-btn::after{content:"";position:absolute;inset:-4px;border-radius:999px;border:1px solid rgba(226,59,78,.35);animation:mh-pulse 2.6s ease-out infinite}'
    + '@keyframes mh-pulse{0%{opacity:.8;transform:scale(.9)}70%{opacity:0;transform:scale(1.15)}100%{opacity:0}}'
    + '#mh-assist{position:fixed;margin:0;padding:0;right:18px;bottom:88px;left:auto;z-index:2147483001;width:360px;max-width:calc(100vw - 36px);max-height:min(560px,calc(100dvh - 120px));display:none;flex-direction:column;overflow:hidden;border-radius:18px;background:#0e0e13;border:1px solid rgba(226,59,78,.3);box-shadow:0 24px 60px rgba(0,0,0,.55);direction:rtl;font-family:inherit}'
    + '#mh-assist.open{display:flex}'
    + '#mh-assist .mh-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(120deg,#2a0609,#0e0e13 70%);border-bottom:1px solid rgba(226,59,78,.22)}'
    + '#mh-assist .mh-head img{width:34px;height:34px;border-radius:999px;background:radial-gradient(circle at 30% 25%,#7a1620,#2a0609 70%);padding:3px;object-fit:cover}'
    + '#mh-assist .mh-name{font-weight:800;font-size:15px;color:#fff;line-height:1.2}'
    + '#mh-assist .mh-sub{font-size:11px;color:#e79aa3;display:flex;align-items:center;gap:5px;margin-top:2px}'
    + '#mh-assist .mh-sub i{width:6px;height:6px;border-radius:999px;background:#34d399;display:inline-block}'
    + '#mh-assist .mh-close{margin-inline-start:auto;background:transparent;border:0;color:#f2b8be;font-size:22px;cursor:pointer;line-height:1;padding:0 4px}'
    + '#mh-assist .mh-clear{margin-inline-start:auto;background:transparent;border:0;color:#e79aa3;cursor:pointer;line-height:1;padding:4px;display:grid;place-items:center;border-radius:8px}'
    + '#mh-assist .mh-clear:hover{color:#fff;background:rgba(226,59,78,.18)}'
    + '#mh-assist .mh-clear svg{width:17px;height:17px;display:block}'
    + '#mh-assist .mh-close{margin-inline-start:0;background:transparent;border:0;color:#f2b8be;font-size:22px;cursor:pointer;line-height:1;padding:0 4px}'
    + '#mh-assist .mh-confirm{flex:0 0 auto;display:none;align-items:center;gap:8px;padding:10px 12px;background:#1a0b0e;border-top:1px solid rgba(226,59,78,.3);font-size:12.5px;color:#f4ecec}'
    + '#mh-assist .mh-confirm.open{display:flex}'
    + '#mh-assist .mh-confirm span{flex:1}'
    + '#mh-assist .mh-confirm button{border:0;border-radius:9px;padding:6px 12px;font:inherit;font-size:12.5px;cursor:pointer}'
    + '#mh-assist .mh-confirm .mh-yes{background:#e23b4e;color:#fff}'
    + '#mh-assist .mh-confirm .mh-no{background:rgba(255,255,255,.1);color:#f4ecec}'
    + '#mh-assist .mh-body{flex:1 1 auto;min-height:0;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:radial-gradient(circle at 80% 0%,rgba(226,59,78,.08),transparent 60%)}'
    + '#mh-assist .mh-msg{max-width:88%;padding:10px 12px;border-radius:14px;font-size:13.5px;line-height:1.75;white-space:pre-wrap;word-break:break-word}'
    + '#mh-assist .mh-bot{align-self:flex-start;background:#1a1013;border:1px solid rgba(226,59,78,.25);color:#f4ecec}'
    + '#mh-assist .mh-me{align-self:flex-end;background:#2a0609;border:1px solid rgba(226,59,78,.45);color:#fff}'
    + '#mh-assist form{flex:0 0 auto;display:flex;gap:8px;padding:10px;border-top:1px solid rgba(226,59,78,.18);background:#0b0b10}'
    + '#mh-assist textarea{flex:1;resize:none;height:42px;max-height:96px;background:#15151c;border:1px solid rgba(255,255,255,.08);border-radius:12px;color:#fff;padding:10px 12px;font:inherit;font-size:13.5px;outline:none}'
    + '#mh-assist textarea:focus{border-color:rgba(226,59,78,.55)}'
    + '#mh-assist button[type=submit]{flex:0 0 auto;width:44px;height:42px;border-radius:12px;border:0;cursor:pointer;background:linear-gradient(140deg,#e23b4e,#8f1420);color:#fff;font-size:16px}'
    + '#mh-assist button[type=submit]:disabled{opacity:.55;cursor:default}'
    + '@media (max-width:480px){'
    + '#mh-assist-btn{right:12px;bottom:12px}'
    + '#mh-assist{left:9px;right:9px;top:auto;bottom:96px;width:auto;max-width:none;height:min(520px,calc(100vh - 200px));max-height:none;border-radius:26px}'
    + '#mh-assist .mh-head{border-radius:26px 26px 0 0}'
    + '#mh-assist .mh-body{flex:1 1 auto;min-height:0;max-height:none}'
    + '#mh-assist form{border-radius:0 0 26px 26px}'
    + '}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'mh-assist-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'افتح مساعد محمود');
  btn.innerHTML = '<img src="' + AVATAR + '" alt="">';

  var panel = document.createElement('div');
  panel.id = 'mh-assist';
  panel.setAttribute('aria-live', 'polite');
  panel.innerHTML = ''
    + '<div class="mh-head"><img src="' + AVATAR + '" alt=""><div><div class="mh-name">مساعد محمود</div>'
    + '<div class="mh-sub"><i></i> اسألنى عن شغله ومشاريعه</div></div>'
    + '<button class="mh-clear" type="button" aria-label="حذف المحادثة" title="حذف المحادثة">'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>'
    + '</button>'
    + '<button class="mh-close" type="button" aria-label="اقفل">×</button></div>'
    + '<div class="mh-body"></div>'
    + '<div class="mh-confirm"><span>أمسح المحادثة؟</span><button class="mh-yes" type="button">مسح</button><button class="mh-no" type="button">إلغاء</button></div>'
    + '<form><textarea placeholder="اكتب سؤالك…" rows="1" aria-label="سؤالك"></textarea>'
    + '<button type="submit" aria-label="ابعت">➤</button></form>';

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var body = panel.querySelector('.mh-body');
  var form = panel.querySelector('form');
  var input = panel.querySelector('textarea');
  var send = panel.querySelector('button[type=submit]');
  var greeted = false;

  function bubble(text, who) {
    var el = document.createElement('div');
    el.className = 'mh-msg ' + (who === 'me' ? 'mh-me' : 'mh-bot');
    el.textContent = text;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
    return el;
  }

  var GREETING = 'أهلاً بيك 👋 أنا مساعد محمود مدحت. اسألنى عن مشاريعه، أو التقنيات اللى بيشتغل بيها، أو إزاى تتواصل معاه.';

  function greet() {
    greeted = true;
    bubble(GREETING, 'bot');
  }

  function open() {
    panel.classList.add('open');
    if (!greeted) greet();
    input.focus();
  }

  var confirmBar = panel.querySelector('.mh-confirm');
  panel.querySelector('.mh-clear').addEventListener('click', function () {
    confirmBar.classList.add('open');
  });
  panel.querySelector('.mh-confirm .mh-no').addEventListener('click', function () {
    confirmBar.classList.remove('open');
  });
  panel.querySelector('.mh-confirm .mh-yes').addEventListener('click', function () {
    history = [];
    body.innerHTML = '';
    confirmBar.classList.remove('open');
    try {
      Object.keys(localStorage).forEach(function (key) {
        if (key.indexOf('mh-assist') === 0) localStorage.removeItem(key);
      });
    } catch (e) {}
    greet();
    body.scrollTop = body.scrollHeight;
  });

  btn.addEventListener('click', function () {
    if (panel.classList.contains('open')) panel.classList.remove('open');
    else open();
  });
  panel.querySelector('.mh-close').addEventListener('click', function () {
    panel.classList.remove('open');
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text || busy) return;
    input.value = '';
    bubble(text, 'me');
    var pending = bubble('…', 'bot');
    busy = true;
    send.disabled = true;

    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: history.slice(-8) })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var answer = (data && data.answer) ? data.answer : 'معلش، مقدرتش أرد دلوقتى. جرب تانى بعد شوية.';
        pending.textContent = answer;
        if (!data || !data.limit) {
          history.push({ role: 'user', content: text });
          history.push({ role: 'assistant', content: answer });
        }
      })
      .catch(function () {
        pending.textContent = 'النت قطع عندى. جرب تانى بعد لحظة.';
      })
      .then(function () {
        busy = false;
        send.disabled = false;
        body.scrollTop = body.scrollHeight;
      });
  });
})();
