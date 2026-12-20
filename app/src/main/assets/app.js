var cbs = {}, seq = 0, session = "";
var dev = Native.get("device");
var app = document.getElementById("app");
var IC = {
  plane: '<svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>'
};
function $(id) { return document.getElementById(id); }
function show(h) {
  app.style.animation = "none";
  void app.offsetHeight;
  app.style.animation = "";
  app.innerHTML = h;
}
function hero(icon, t, s) {
  return '<div class="hero"><div class="ico">' + IC[icon] + '</div><h1>' + t + '</h1><p class="sub">' + s + '</p></div>';
}
function onNative(id, r) {
  var f = cbs[id];
  delete cbs[id];
  if (f) f(r);
}
function api(path, data) {
  return new Promise(function (res) {
    var id = String(++seq);
    cbs[id] = function (r) {
      var j = {};
      try { j = JSON.parse(r.body); } catch (e) {}
      res({ status: r.status, data: j });
    };
    Native.post(id, path, JSON.stringify(data || {}), session);
  });
}

async function link() {
  show(hero("plane", "اتصال به تلگرام", "در حال ساخت کد..."));
  var r = await api("/link/start");
  if (r.status !== 200) {
    show(hero("plane", "اتصال برقرار نشد", "اینترنت یا سرور را بررسی کن.") + '<button class="btn" id="retry">تلاش دوباره</button>');
    $("retry").onclick = link;
    return;
  }
  var key = r.data.poll_key;
  show(hero("plane", "اتصال به تلگرام", "فقط یک بار لازم است.") +
    '<div class="card"><div class="row"><div class="num">۱</div><div>ربات را در تلگرام باز کن</div></div>' +
    '<div class="row"><div class="num">۲</div><div>این پیام را برایش بفرست</div></div></div>' +
    '<div class="code" id="cmd"></div>' +
    '<p class="sub" style="text-align:center;margin-top:14px">کد ۵ دقیقه اعتبار دارد</p>');
  $("cmd").textContent = "/applink " + r.data.code;
  var t = setInterval(async function () {
    var c = await api("/link/check", { poll_key: key });
    if (c.status === 404) { clearInterval(t); link(); return; }
    if (c.status === 200 && c.data.linked) {
      clearInterval(t);
      dev = c.data.device_token;
      Native.set("device", dev);
      if (c.data.has_password) viewLogin(); else viewSetPw();
    }
  }, 3000);
}

function viewSetPw() {
  show(hero("lock", "ساخت رمز", "یک رمز حداقل ۸ حرفی انتخاب کن.") +
    '<input id="p1" type="password" placeholder="رمز"><input id="p2" type="password" placeholder="تکرار رمز">' +
    '<div class="err" id="err"></div><button class="btn" id="go">ذخیره</button>');
  $("go").onclick = async function () {
    var a = $("p1").value, b = $("p2").value;
    if (a.length < 8) { $("err").textContent = "رمز کوتاه است."; return; }
    if (a !== b) { $("err").textContent = "دو رمز یکی نیست."; return; }
    var r = await api("/password/set", { device_token: dev, password: a });
    if (r.status === 200) { session = r.data.session; viewChat(); }
    else if (r.status === 409) viewLogin();
    else $("err").textContent = "خطا در ذخیره رمز.";
  };
}

var s2 = document.createElement("script");
s2.src = "app2.js";
document.body.appendChild(s2);
