var EYE = '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var EYE_OFF = '<svg viewBox="0 0 24 24"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.7 0 3.2-.4 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
var st2 = document.createElement("style");
st2.textContent =
  ".avw{position:relative;margin-bottom:14px}" +
  ".avw .avatar{margin-bottom:0;overflow:hidden}" +
  ".avatar img{width:100%;height:100%;object-fit:cover}" +
  ".tgn{font-size:21px;font-weight:700;line-height:1.5;max-width:100%;word-break:break-word;unicode-bidi:plaintext;margin-bottom:2px}" +
  ".usr{direction:ltr;color:#8fa3ba;font-size:15px;margin-bottom:10px}" +
  ".role{display:inline-block;direction:ltr;font-size:13px;font-weight:700;letter-spacing:.5px;padding:5px 14px;border-radius:14px;margin-bottom:12px}" +
  ".role.Owner{background:rgba(255,196,0,.14);border:1px solid rgba(255,196,0,.55);color:#ffd45a;box-shadow:0 0 16px rgba(255,196,0,.25)}" +
  ".role.Admin{background:rgba(10,132,255,.16);border:1px solid rgba(10,132,255,.6);color:#8fd0ff;box-shadow:0 0 16px rgba(10,132,255,.3)}" +
  ".role.User{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#c8d3df}" +
  ".pwrap{position:relative;margin-bottom:12px}" +
  ".pwrap input{margin:0;padding-left:52px}" +
  ".eye{position:absolute;left:8px;top:50%;transform:translateY(-50%);width:40px;height:40px;border:0;background:none;border-radius:12px;display:flex;align-items:center;justify-content:center;transition:transform .15s}" +
  ".eye:active{transform:translateY(-50%) scale(.88)}" +
  ".eye svg{width:22px;height:22px;fill:none;stroke:#8fa3ba;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:stroke .2s}" +
  ".eye.on svg{stroke:#8fd0ff}";
document.head.appendChild(st2);

function burst(el) {
  var b = document.createElement("div");
  b.className = "burst";
  var cols = ["#30d158", "#0a84ff", "#8fd0ff", "#ffffff"];
  for (var i = 0; i < 18; i++) {
    var p = document.createElement("i");
    var a = Math.random() * 6.283, d = 50 + Math.random() * 70;
    p.style.setProperty("--dx", Math.cos(a) * d + "px");
    p.style.setProperty("--dy", Math.sin(a) * d + "px");
    p.style.setProperty("--r", Math.random() * 360 + "deg");
    p.style.background = cols[i % 4];
    b.appendChild(p);
  }
  el.appendChild(b);
  setTimeout(function () { b.remove(); }, 1000);
}

async function viewLogin() {
  show('<div class="glass"><p class="sub" style="text-align:center">در حال بارگذاری...</p></div>');
  var m = await api("/me", { device_token: dev });
  if (m.status === 401) { Native.set("device", ""); dev = ""; link(); return; }
  if (m.status !== 200) {
    show('<div class="glass"><div class="hero"><h1>اتصال برقرار نشد</h1><p class="sub">اینترنت یا سرور را بررسی کن.</p></div><button class="btn" id="retry">تلاش دوباره</button></div>');
    $("retry").onclick = viewLogin;
    return;
  }
  me = m.data;
  adminName = me.tg_name || me.name || "ادمین";
  show('<div class="glass" id="card"><div class="hero"><div class="avw" id="avw"><div class="avatar" id="av"></div></div>' +
    '<div class="tgn" id="tgn"></div><div class="usr" id="usr"></div><div class="role" id="role"></div><p class="sub">رمزت را وارد کن</p></div>' +
    '<div class="pwrap"><input id="pw" type="password" placeholder="رمز" autocomplete="off"><button type="button" class="eye" id="eye">' + EYE + '</button></div>' +
    '<div class="err" id="err"></div>' +
    '<button class="btn prog" id="go"><span id="gl">ورود</span></button>' +
    '<button class="lnk" id="fg">فراموشی رمز؟</button></div>');
  var av = $("av");
  if (me.photo) {
    var im = document.createElement("img");
    im.src = me.photo;
    av.appendChild(im);
  } else {
    av.textContent = adminName.charAt(0).toUpperCase();
  }
  $("tgn").textContent = adminName;
  if (me.username) $("usr").textContent = "@" + me.username; else $("usr").style.display = "none";
  var rl = $("role");
  rl.textContent = me.role || "User";
  rl.className = "role " + (me.role || "User");
  var pw = $("pw"), go = $("go"), eye = $("eye"), busy = false;
  eye.onclick = function () {
    var showIt = pw.type === "password";
    pw.type = showIt ? "text" : "password";
    eye.innerHTML = showIt ? EYE_OFF : EYE;
    eye.classList.toggle("on", showIt);
    pw.focus();
  };
  pw.oninput = function () {
    var n = Math.min(pw.value.length, 8);
    go.style.setProperty("--p", (n * 12.5) + "%");
    go.classList.toggle("full", n >= 8);
    pw.classList.remove("bad");
    $("err").textContent = "";
  };
  async function submit() {
    if (busy || !pw.value) return;
    busy = true;
    go.disabled = true;
    $("gl").innerHTML = '<i class="spin"></i>در حال بررسی...';
    var r = await api("/login", { device_token: dev, password: pw.value });
    if (r.status === 200) {
      session = r.data.session;
      go.classList.add("okb", "full");
      go.style.setProperty("--p", "100%");
      go.style.opacity = 1;
      $("gl").textContent = "تأیید شد ✓";
      pw.classList.add("good");
      av.innerHTML = IC.check;
      av.firstChild.style.cssText = "width:36px;height:36px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round";
      av.style.background = "linear-gradient(145deg,#3ddc6b,#1fa84a)";
      av.style.boxShadow = "0 0 34px rgba(48,209,88,.6)";
      burst($("avw"));
      setTimeout(viewChat, 1100);
      return;
    }
    var msg = "رمز اشتباه است.";
    if (r.status === 401 && r.data.error === "bad device") { Native.set("device", ""); dev = ""; link(); return; }
    if (r.status === 429) msg = "چند بار اشتباه زدی. ۱۰ دقیقه بعد دوباره امتحان کن.";
    else if (r.status === 403) msg = "دسترسی تو قطع شده.";
    else if (r.status === 409) msg = "حساب ادمین پیدا نشد.";
    else if (r.status !== 401) msg = "اتصال به سرور برقرار نشد.";
    $("err").textContent = msg;
    pw.classList.add("bad");
    go.classList.add("badb");
    $("gl").textContent = "ورود";
    var c = $("card");
    c.classList.remove("shake");
    void c.offsetWidth;
    c.classList.add("shake");
    setTimeout(function () {
      go.classList.remove("badb");
      go.disabled = false;
      busy = false;
    }, 700);
  }
  go.onclick = submit;
  pw.onkeydown = function (e) { if (e.key === "Enter") submit(); };
  $("fg").onclick = async function () {
    var f = await api("/forgot", { device_token: dev });
    if (f.status === 200) toast("درخواست برای مالک فرستاده شد ✓");
    else if (f.status === 429) toast("چند دقیقه بعد دوباره امتحان کن");
    else toast("ارسال نشد");
  };
}

var s3 = document.createElement("script");
s3.src = "app3.js";
document.body.appendChild(s3);
if (dev) viewLogin(); else link();
