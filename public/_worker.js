/**
 * مساعد موقع محمود مدحت — Pages Function (advanced mode).
 * كل المفاتيح على السيرفر (GEMINI_API_KEY / GROQ_API_KEY / OPENROUTER_API_KEY)
 * ومافيش أى مفتاح فى الكود ولا فى الواجهة.
 *
 * السلسلة: Gemini 3.5 Flash-Lite -> Gemini 3.1 Flash-Lite -> Groq Qwen -> OpenRouter
 * (نفس ترتيب مساعد فهمان). الموديل اللى بيرجع 429 أو 5xx أو بيطول بيتخطى للى بعده.
 */

const MODEL_CHAIN = [
  { id: 'gemini-3.5-flash-lite', provider: 'gemini', dailyLimit: 500 },
  { id: 'gemini-3.1-flash-lite', provider: 'gemini', dailyLimit: 500 },
  { id: 'qwen/qwen3.8-27b', provider: 'groq', dailyLimit: 100 },
  { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', provider: 'openrouter', dailyLimit: 50 },
  { id: 'z-ai/glm-5.3:free', provider: 'openrouter', dailyLimit: 50 },
  { id: 'gemma-4-31b-it', provider: 'gemini', dailyLimit: 14400 },
];

const VISITOR_PER_DAY = 8;
const GLOBAL_PER_DAY = 200;

const SYSTEM = [
  'انت المساعد الشخصى لموقع محمود مدحت، وبتتكلم باسم شغله مش باسمه شخصياً.',
  'اتكلم بالمصرى البسيط، دافى ومباشر، من غير مبالغة ومن غير كلام زيادة.',
  'محمود مدحت طالب بمدرسة الحامول الثانوية بنين، ومطور واجهات أمامية وتطبيقات ويب،',
  'بيبني مواقع وتطبيقات ويب بالعربى والإنجليزى (RTL/LTR) وبيقدر يخليها تتثبت كتطبيق PWA.',
  'بيشتغل بـ HTML و CSS و JavaScript و TypeScript و React و Next.js و Tailwind،',
  'وبيربط REST APIs و Firebase، وبينشر على Vercel و Cloudflare.',
  'من مشاريعه اللى فى الموقع: تطبيق «روضة القرآن الكريم» (قرآن وتفسير وأذكار كتطبيق PWA)،',
  '«الطقس حولك» (طقس ورادار وتوقعات 14 يوم)، منصة فصل «٩/١ ث» (شات جماعى وسجل غياب ولوحة شرف)،',
  '«لقطة استوديو» (تسجيل شاشة وتعديل فيديو جوه المتصفح)، و«متجر سيكو ستوديو» (متجر ملابس بتجربة عرض 3D).',
  'لو حد سأل عن حاجة مش موجودة فى الموقع، قول إنك مش متأكد منها ورشحله صفحة «تواصل معى» فى الموقع.',
  'متقولش أى بيانات شخصية زى رقم تليفونه أو إيميله أو كلمة سر، ومتتكلمش عن أى حاجة تقنية داخلية للموقع.',
  'خلى الرد قصير: جملتين لثلاث جمل، إلا لو الطلب واضح إنه محتاج تفصيل.',
].join(' ');

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS },
  });
}

function utcDay() {
  return new Date().toISOString().slice(0, 10);
}

function cairoDay() {
  return new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

async function hash(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

const memCounts = new Map();

async function readCount(env, key) {
  if (env.ASSIST_KV) {
    const raw = await env.ASSIST_KV.get(key);
    return raw ? Number(raw) || 0 : 0;
  }
  return memCounts.get(key) || 0;
}

async function bump(env, key, next) {
  if (env.ASSIST_KV) {
    await env.ASSIST_KV.put(key, String(next), { expirationTtl: 90000 });
    return;
  }
  memCounts.set(key, next);
}

/* عدادات الموديلات اليومية (فى الـisolate) */
const modelCounts = new Map();

function modelRemaining(model) {
  const key = `${utcDay()}:${model.id}`;
  const used = modelCounts.get(key) || 0;
  return Math.max(0, model.dailyLimit - used);
}

function consumeModel(model) {
  const key = `${utcDay()}:${model.id}`;
  modelCounts.set(key, (modelCounts.get(key) || 0) + 1);
}

function keyFor(env, provider) {
  const raw =
    provider === 'gemini' ? env.GEMINI_API_KEY : provider === 'groq' ? env.GROQ_API_KEY : env.OPENROUTER_API_KEY;
  const value = (raw || '').trim();
  if (!value || value.startsWith('MY_')) return '';
  return value;
}

async function callGemini(model, key, system, prompt, signal) {
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.6, maxOutputTokens: 500 },
  };
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model.id)}:generateContent?key=${encodeURIComponent(key)}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal }
  );
  if (!res.ok) throw new Error(`gemini ${res.status}`);
  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim();
  if (!text) throw new Error('gemini empty');
  return text;
}

async function callOpenAiCompatible(model, key, system, prompt, signal) {
  const base = model.provider === 'groq' ? 'https://api.groq.com/openai/v1' : 'https://openrouter.ai/api/v1';
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` };
  if (model.provider === 'openrouter') {
    headers['HTTP-Referer'] = 'https://mahmoud-medhat.pages.dev';
    headers['X-Title'] = 'Mahmoud Medhat Portfolio Assistant';
  }
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: model.id,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 500,
    }),
    signal,
  });
  if (!res.ok) throw new Error(`${model.provider} ${res.status}`);
  const data = await res.json();
  const text = (data.choices?.[0]?.message?.content || '').trim();
  if (!text) throw new Error(`${model.provider} empty`);
  return text;
}

async function runChain(env, prompt) {
  let lastError = null;
  for (const model of MODEL_CHAIN) {
    const key = keyFor(env, model.provider);
    if (!key) continue;
    if (modelRemaining(model) <= 0) continue;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      consumeModel(model);
      const answer =
        model.provider === 'gemini'
          ? await callGemini(model, key, SYSTEM, prompt, controller.signal)
          : await callOpenAiCompatible(model, key, SYSTEM, prompt, controller.signal);
      return { answer, model: model.id };
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError || new Error('no model available');
}

export default {
  async fetch(request, env) {
  const url = new URL(request.url);

  if (url.pathname === '/api/chat') {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);

    let body = {};
    try {
      body = await request.json();
    } catch {
      body = {};
    }

    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 800) : '';
    if (!message) return json({ ok: false, error: 'empty_message' }, 400);

    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    const historyText = history
      .filter((m) => m && typeof m.content === 'string')
      .map((m) => `${m.role === 'assistant' ? 'المساعد' : 'الزائر'}: ${m.content.slice(0, 400)}`)
      .join('\n');
    const prompt = historyText ? `${historyText}\nالزائر: ${message}` : message;

    const day = cairoDay();
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const visitorKey = `visitor:${day}:${await hash(ip)}`;
    const totalKey = `total:${day}`;
    const [mine, total] = await Promise.all([readCount(env, visitorKey), readCount(env, totalKey)]);

    if (mine >= VISITOR_PER_DAY || total >= GLOBAL_PER_DAY) {
      return json({
        ok: false,
        limit: true,
        answer:
          'أسئلتك النهاردة خلصت 🙏 أنا موجود تانى بكرة. ولو محتاج حاجة بسرعة، صفحة «تواصل معى» فى الموقع توصلك بمحمود على طول.',
      });
    }

    await Promise.all([bump(env, visitorKey, mine + 1), bump(env, totalKey, total + 1)]);

    try {
      const result = await runChain(env, prompt);
      return json({ ok: true, answer: result.answer, model: result.model, remaining: Math.max(0, VISITOR_PER_DAY - (mine + 1)) });
    } catch (error) {
      const debug = url.searchParams.get('debug') === '1';
      return json({
        ok: false,
        answer: 'معلش، المساعد مش قادر يرد دلوقتى. جرب تانى بعد شوية أو كلم محمود من صفحة «تواصل معى».',
        ...(debug ? { debug: String(error && error.message ? error.message : error), keys: { gemini: Boolean(keyFor(env, 'gemini')), groq: Boolean(keyFor(env, 'groq')), openrouter: Boolean(keyFor(env, 'openrouter')) }, kv: Boolean(env.ASSIST_KV) } : {}),
      });
    }
  }

  return env.ASSETS.fetch(request);
  },
};
