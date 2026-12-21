var cbs = {}, seq = 0, session = "", adminName = "", me = {};
var dev = Native.get("device");
var app = document.getElementById("app");
var linkT = null, linkC = null, linkGen = 0, linkWake = function () {};
var IC = {
  plane: '<svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
function $(id) { return document.getElementById(id); }
function show(h, cls) {
  app.className = cls || "";
  app.style.animation = "none";
  void app.offsetHeight;
  app.style.animation = "";
  app.innerHTML = h;
}
function hero(icon, t, s) {
  return '<div class="hero"><div class="ico" id="hico">' + IC[icon] + '</div><h1>' + t + '</h1><p class="sub">' + s + '</p></div>';
}
function copyText(t) {
  var ta = document.createElement("textarea");
  ta.value = t;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  var ok = false;
  try { ok = document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  return ok;
}
function toast(t) {
  var d = document.createElement("div");
  d.className = "toast";
  d.textContent = t;
  document.body.appendChild(d);
  setTimeout(function () { d.remove(); }, 1600);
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

function stopLink() {
  if (linkT) { clearInterval(linkT); linkT = null; }
  if (linkC) { clearInterval(linkC); linkC = null; }
  document.removeEventListener("visibilitychange", linkWake);
  window.removeEventListener("focus", linkWake);
}

async function link() {
  stopLink();
  var my = ++linkGen;
  show('<div class="glass">' + hero("plane", "اتصال به <span class=\"glow\">تلگرام</span>", "در حال ساخت کد...") + '</div>');
  var r = await api("/link/start");
  if (my !== linkGen) return;
  if (r.status !== 200) {
    show('<div class="glass">' + hero("plane", "اتصال برقرار نشد", "اینترنت یا سرور را بررسی کن.") + '<button class="btn" id="retry">تلاش دوباره</button></div>');
    $("retry").onclick = link;
    return;
  }
  var key = r.data.poll_key;
  var exp = Date.now() + (r.data.expires_in || 300) * 1000 - 5000;
  show('<div class="glass">' + hero("plane", "اتصال به <span class=\"glow\">تلگرام</span>", "فقط یک بار لازم است.") +
    '<div class="row"><div class="num">۱</div><div>ربات را در تلگرام باز کن</div></div>' +
    '<div class="row"><div class="num">۲</div><div>این پیام را برایش بفرست</div></div>' +
    '<div class="code" id="cmd"></div>' +
    '<p class="tap">برای کپی، روی کد بزن</p>' +
    '<p class="tap">این کد تا <span id="cd" dir="ltr">5:00</span> دیگر معتبر است</p></div>');
  $("cmd").textContent = "/applink " + r.data.code;
  $("cmd").onclick = function () {
    toast(copyText($("cmd").textContent) ? "کپی شد ✓" : "کپی نشد");
  };
  var inflight = 0;
  async function poll() {
    if (inflight && Date.now() - inflight < 15000) return;
    inflight = Date.now();
    var c = await api("/link/check", { poll_key: key });
    inflight = 0;
    if (my !== linkGen) return;
    if (c.status === 404) { link(); return; }
    if (c.status === 200 && c.data.linked) {
      linkGen++;
      stopLink();
      dev = c.data.device_token;
      Native.set("device", dev);
      viewLogin();
    }
  }
  function tick() {
    if (my !== linkGen) return;
    var left = Math.floor((exp - Date.now()) / 1000);
    if (left <= 0) { link(); return; }
    var el = $("cd");
    if (el) el.textContent = Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2);
  }
  linkWake = function () { tick(); poll(); };
  linkC = setInterval(tick, 1000);
  linkT = setInterval(poll, 3000);
  document.addEventListener("visibilitychange", linkWake);
  window.addEventListener("focus", linkWake);
  tick();
}

var s2 = document.createElement("script");
s2.src = "app2.js";
document.body.appendChild(s2);
