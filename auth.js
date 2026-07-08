/* ── مواشينا – Auth & Integrations ── */

const EMIRATES = ['أبوظبي','دبي','الشارقة','عجمان','أم القيوين','رأس الخيمة','الفجيرة','العين','المنطقة الغربية'];

const DEFAULT_INTEGRATIONS = {
  googleClientId: '',
  tamaraEnabled: true,
  tabbyEnabled: true,
  tamaraPublicKey: '',
  tabbyPublicKey: '',
  smsApiUrl: '',
  emailApiUrl: '',
  demoOtp: true,
};

function getIntegrations() {
  const saved = localStorage.getItem('mawashina_integrations');
  return saved ? { ...DEFAULT_INTEGRATIONS, ...JSON.parse(saved) } : { ...DEFAULT_INTEGRATIONS };
}

function saveIntegrations(data) {
  localStorage.setItem('mawashina_integrations', JSON.stringify({ ...getIntegrations(), ...data }));
}

function getUsersRegistry() {
  return JSON.parse(localStorage.getItem('mawashina_users_registry') || '[]');
}

function saveUsersRegistry(users) {
  localStorage.setItem('mawashina_users_registry', JSON.stringify(users));
}

function normalizePhone(phone) {
  return String(phone || '').replace(/\D/g, '').replace(/^971/, '').slice(-9);
}

function formatPhoneDisplay(phone) {
  const p = normalizePhone(phone);
  return p ? `+971 ${p}` : '';
}

function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function storeOTP(key, code) {
  sessionStorage.setItem(key, JSON.stringify({
    code,
    expires: Date.now() + 5 * 60 * 1000,
  }));
}

function verifyOTP(key, code) {
  const raw = sessionStorage.getItem(key);
  if (!raw) return false;
  const data = JSON.parse(raw);
  if (Date.now() > data.expires) return false;
  return String(code).trim() === String(data.code);
}

async function sendPhoneOTP(phone) {
  const p = normalizePhone(phone);
  if (p.length < 8) throw new Error('رقم هاتف غير صالح');
  const code = generateOTP();
  storeOTP(`otp_phone_${p}`, code);
  const cfg = getIntegrations();
  if (cfg.smsApiUrl) {
    try {
      await fetch(cfg.smsApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: `+971${p}`, code, message: `رمز مواشينا: ${code}` }),
      });
    } catch (e) { /* fallback demo */ }
  }
  if (cfg.demoOtp) {
    return { sent: true, demoCode: code, message: `تم إرسال رمز التحقق إلى +971 ${p}` };
  }
  return { sent: true, message: `تم إرسال رمز التحقق إلى +971 ${p}` };
}

async function sendEmailOTP(email) {
  const em = String(email || '').trim().toLowerCase();
  if (!em.includes('@')) throw new Error('بريد إلكتروني غير صالح');
  const code = generateOTP();
  storeOTP(`otp_email_${em}`, code);
  const cfg = getIntegrations();
  if (cfg.emailApiUrl) {
    try {
      await fetch(cfg.emailApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: em, code, subject: 'رمز تفعيل مواشينا', body: `رمز التفعيل: ${code}` }),
      });
    } catch (e) { /* fallback demo */ }
  }
  if (cfg.demoOtp) {
    return { sent: true, demoCode: code, message: `تم إرسال رمز التفعيل إلى ${em}` };
  }
  return { sent: true, message: `تم إرسال رمز التفعيل إلى ${em}` };
}

function upsertUserInRegistry(user) {
  const users = getUsersRegistry();
  const phone = normalizePhone(user.phone);
  const idx = users.findIndex(u =>
    (phone && normalizePhone(u.phone) === phone) ||
    (user.email && u.email === user.email) ||
    (user.id && u.id === user.id)
  );
  const record = {
    id: user.id || `USR-${Date.now()}`,
    name: user.name || '',
    phone: phone,
    email: user.email || '',
    emirate: user.emirate || user.location || '',
    address: user.address || '',
    lat: user.lat || null,
    lng: user.lng || null,
    phoneVerified: !!user.phoneVerified,
    emailVerified: !!user.emailVerified,
    provider: user.provider || 'phone',
    joined: user.joined || new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  };
  if (idx >= 0) users[idx] = { ...users[idx], ...record };
  else users.unshift(record);
  saveUsersRegistry(users);
  return record;
}

function setSessionUser(user) {
  localStorage.setItem('mawashina_user', JSON.stringify(user));
  if (user.emirate || user.location) {
    localStorage.setItem('mawashina_location', user.emirate || user.location);
  }
  upsertUserInRegistry(user);
}

function loginUserByPhone(phone, otp) {
  const p = normalizePhone(phone);
  if (!verifyOTP(`otp_phone_${p}`, otp)) throw new Error('رمز التحقق غير صحيح أو منتهي');
  const users = getUsersRegistry();
  let record = users.find(u => normalizePhone(u.phone) === p);
  if (!record) throw new Error('لا يوجد حساب بهذا الرقم. أنشئ حساباً جديداً');
  const user = {
    id: record.id,
    name: record.name,
    phone: p,
    email: record.email,
    emirate: record.emirate,
    address: record.address,
    lat: record.lat,
    lng: record.lng,
    phoneVerified: true,
    emailVerified: record.emailVerified,
    provider: record.provider,
    joined: record.joined,
  };
  setSessionUser(user);
  sessionStorage.removeItem(`otp_phone_${p}`);
  return user;
}

function signupUser(data, phoneOtp, emailOtp) {
  const p = normalizePhone(data.phone);
  const em = String(data.email || '').trim().toLowerCase();
  if (!verifyOTP(`otp_phone_${p}`, phoneOtp)) throw new Error('رمز الهاتف غير صحيح');
  if (!verifyOTP(`otp_email_${em}`, emailOtp)) throw new Error('رمز البريد غير صحيح');
  if (!data.name?.trim()) throw new Error('الاسم مطلوب');
  if (!data.emirate) throw new Error('اختر موقعك');

  const users = getUsersRegistry();
  if (users.some(u => normalizePhone(u.phone) === p)) throw new Error('رقم الهاتف مسجّل مسبقاً');
  if (users.some(u => u.email === em)) throw new Error('البريد الإلكتروني مسجّل مسبقاً');

  const user = {
    id: `USR-${Date.now()}`,
    name: data.name.trim(),
    phone: p,
    email: em,
    emirate: data.emirate,
    address: data.address || '',
    lat: data.lat || null,
    lng: data.lng || null,
    phoneVerified: true,
    emailVerified: true,
    provider: 'phone',
    joined: new Date().toISOString(),
  };
  setSessionUser(user);
  sessionStorage.removeItem(`otp_phone_${p}`);
  sessionStorage.removeItem(`otp_email_${em}`);
  return user;
}

function loginWithGoogleCredential(profile) {
  const user = {
    id: `G-${profile.sub || Date.now()}`,
    name: profile.name || 'مستخدم Google',
    phone: '',
    email: profile.email || '',
    emirate: '',
    address: '',
    phoneVerified: false,
    emailVerified: true,
    provider: 'google',
    joined: new Date().toISOString(),
  };
  setSessionUser(user);
  return user;
}

function getPaymentMethods() {
  const cfg = getIntegrations();
  const methods = [{ id: 'card', name: 'بطاقة ائتمان', icon: '💳' }];
  if (cfg.tamaraEnabled) methods.push({ id: 'tamara', name: 'تمارا – ادفع لاحقاً', icon: '🟣' });
  if (cfg.tabbyEnabled) methods.push({ id: 'tabby', name: 'تابي – قسّمها', icon: '🟢' });
  return methods;
}

function processPayment(method, amount) {
  const cfg = getIntegrations();
  if (method === 'tamara') {
    if (!cfg.tamaraPublicKey) return { ok: true, mode: 'demo', message: 'تم اختيار تمارا (وضع تجريبي – أضف مفتاح API من لوحة التحكم)' };
    return { ok: true, mode: 'tamara', redirect: `https://checkout.tamara.co/` };
  }
  if (method === 'tabby') {
    if (!cfg.tabbyPublicKey) return { ok: true, mode: 'demo', message: 'تم اختيار تابي (وضع تجريبي – أضف مفتاح API من لوحة التحكم)' };
    return { ok: true, mode: 'tabby', redirect: `https://checkout.tabby.ai/` };
  }
  return { ok: true, mode: 'card', message: 'تم الدفع بالبطاقة' };
}

function initGoogleSignIn(callback) {
  const cfg = getIntegrations();
  if (!cfg.googleClientId) {
    callback({ error: 'أضف Google Client ID من لوحة التحكم → التكاملات' });
    return;
  }
  if (!window.google?.accounts) {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = () => initGoogleSignIn(callback);
    document.head.appendChild(s);
    return;
  }
  google.accounts.id.initialize({
    client_id: cfg.googleClientId,
    callback: (res) => {
      try {
        const payload = JSON.parse(atob(res.credential.split('.')[1]));
        callback({ profile: { sub: payload.sub, name: payload.name, email: payload.email } });
      } catch (e) {
        callback({ error: 'فشل تسجيل Google' });
      }
    },
  });
  google.accounts.id.prompt();
}
