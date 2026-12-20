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
  el.style.position = "relative";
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
  adminName = m.data.name || "ادمین";
  show('<div class="glass" id="card"><div class="hero"><div class="avatar" id="av"></div><div class="nm" id="nm"></div><p class="sub">رمزت را وارد کن</p></div>' +
    '<input id="pw" type="password" placeholder="رمز" autocomplete="off"><div class="err" id="err"></div>' +
    '<button class="btn prog" id="go"><span id="gl">ورود</span></button>' +
    '<button class="lnk" id="fg">فراموشی رمز؟</button></div>');
  $("av").textContent = adminName.charAt(0).toUpperCase();
  $("nm").textContent = adminName;
  var pw = $("pw"), go = $("go"), busy = false;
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
      var av = $("av");
      av.innerHTML = IC.check;
      av.firstChild.style.cssText = "width:36px;height:36px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round";
      av.style.background = "linear-gradient(145deg,#3ddc6b,#1fa84a)";
      av.style.boxShadow = "0 0 34px rgba(48,209,88,.6)";
      burst(av);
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
