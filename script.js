let signupCoords = { lat: null, lng: null };

function showAuthMsg(text, type = 'info') {
  const el = document.getElementById('auth-msg');
  if (!text) { el.style.display = 'none'; return; }
  el.textContent = text;
  el.className = `auth-msg auth-msg-${type}`;
  el.style.display = 'block';
}

function setAuthMode(mode) {
  const isLogin = mode === 'login';
  document.querySelector('.title').textContent = isLogin ? 'مرحباً بعودتك' : 'أنشئ حسابك';
  document.querySelector('.subtitle').textContent = isLogin ? 'سجّل دخولك للمتابعة' : 'فعّل حسابك بالهاتف والبريد';
  document.getElementById('login-form').style.display = isLogin ? '' : 'none';
  document.getElementById('signup-form').style.display = isLogin ? 'none' : '';
  showAuthMsg('');
  document.querySelectorAll('.toggle-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === mode);
  });
}

document.querySelectorAll('.toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => setAuthMode(btn.dataset.tab));
});

document.getElementById('signup-emirate').innerHTML =
  '<option value="">اختر الإمارة</option>' + EMIRATES.map(e => `<option value="${e}">${e}</option>`).join('');

document.getElementById('btn-detect-location').addEventListener('click', () => {
  if (!navigator.geolocation) return showAuthMsg('المتصفح لا يدعم تحديد الموقع', 'error');
  navigator.geolocation.getCurrentPosition(
    pos => {
      signupCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      document.getElementById('signup-coords').textContent =
        `الموقع: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
      showAuthMsg('تم تحديد موقعك', 'success');
    },
    () => showAuthMsg('تعذّر تحديد الموقع', 'error')
  );
});

document.getElementById('btn-send-login-otp').addEventListener('click', async () => {
  try {
    const res = await sendPhoneOTP(document.getElementById('login-phone').value);
    document.getElementById('login-step-phone').style.display = 'none';
    document.getElementById('login-step-otp').style.display = '';
    document.getElementById('login-otp-hint').textContent = res.message + (res.demoCode ? ` (رمز: ${res.demoCode})` : '');
    showAuthMsg(res.message, 'success');
  } catch (e) { showAuthMsg(e.message, 'error'); }
});

document.getElementById('btn-back-login').addEventListener('click', () => {
  document.getElementById('login-step-phone').style.display = '';
  document.getElementById('login-step-otp').style.display = 'none';
});

document.getElementById('login-form').addEventListener('submit', e => {
  e.preventDefault();
  try {
    loginUserByPhone(document.getElementById('login-phone').value, document.getElementById('login-otp').value);
    location.href = 'home.html';
  } catch (err) { showAuthMsg(err.message, 'error'); }
});

document.getElementById('btn-send-signup-otp').addEventListener('click', async () => {
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const phone = document.getElementById('signup-phone').value;
  const emirate = document.getElementById('signup-emirate').value;
  if (!name || !email || !phone || !emirate) return showAuthMsg('أكمل جميع الحقول', 'error');
  try {
    const pr = await sendPhoneOTP(phone);
    const er = await sendEmailOTP(email);
    document.getElementById('signup-step-info').style.display = 'none';
    document.getElementById('signup-step-otp').style.display = '';
    document.getElementById('signup-otp-hint').textContent =
      (pr.demoCode ? `هاتف: ${pr.demoCode}` : '') + (er.demoCode ? ` | بريد: ${er.demoCode}` : '');
    showAuthMsg('تم إرسال رموز التفعيل', 'success');
  } catch (e) { showAuthMsg(e.message, 'error'); }
});

document.getElementById('btn-back-signup').addEventListener('click', () => {
  document.getElementById('signup-step-info').style.display = '';
  document.getElementById('signup-step-otp').style.display = 'none';
});

document.getElementById('signup-form').addEventListener('submit', e => {
  e.preventDefault();
  try {
    signupUser({
      name: document.getElementById('signup-name').value,
      email: document.getElementById('signup-email').value,
      phone: document.getElementById('signup-phone').value,
      emirate: document.getElementById('signup-emirate').value,
      address: document.getElementById('signup-address').value,
      lat: signupCoords.lat, lng: signupCoords.lng,
    }, document.getElementById('signup-phone-otp').value, document.getElementById('signup-email-otp').value);
    location.href = 'home.html';
  } catch (err) { showAuthMsg(err.message, 'error'); }
});

document.getElementById('btn-google').addEventListener('click', () => {
  initGoogleSignIn(r => {
    if (r.error) return showAuthMsg(r.error, 'error');
    loginWithGoogleCredential(r.profile);
    location.href = 'home.html';
  });
});
