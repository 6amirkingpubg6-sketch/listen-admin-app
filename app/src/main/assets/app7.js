var cfg = { theme: "auto", hap: true, bio: false };
try {
  var _c = JSON.parse(Native.get("cfg") || "{}");
  for (var _k in _c) cfg[_k] = _c[_k];
} catch (e) {}
function setCfg(k, v) {
  cfg[k] = v;
  try { Native.set("cfg", JSON.stringify(cfg)); } catch (e) {}
}
function hap(kind) {
  if (!cfg.hap) return;
  try { Native.hap(kind || "tap"); } catch (e) {}
}

var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
function isDark() {
  if (cfg.theme === "dark") return true;
  if (cfg.theme === "light") return false;
  return mq ? mq.matches : true;
}
function applyTheme() {
  var d = isDark();
  document.documentElement.classList.toggle("light", !d);
  try { Native.bar(d ? "#02060D" : "#E9F0FA", !d); } catch (e) {}
}
function setTheme(t) {
  setCfg("theme", t);
  applyTheme();
}
if (mq && mq.addEventListener) {
  mq.addEventListener("change", function () { if (cfg.theme === "auto") applyTheme(); });
}

var st7 = document.createElement("style");
st7.textContent = [
  ".lk{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(2,6,13,.93);-webkit-backdrop-filter:blur(30px);backdrop-filter:blur(30px);animation:in .3s}",
  ".lk.out{opacity:0;transition:opacity .35s}",
  ".lkc{width:100%;max-width:360px;text-align:center}",
  ".lkc .ico{margin:0 auto 18px}",
  ".lkc h1{margin-bottom:8px}",
  ".lkc .btn{margin-top:22px}",
  "html.light{--sub:#5a6b80;--line:rgba(30,60,120,.16)}",
  "html.light,html.light body{background:#e9f0fa;color:#0b1424}",
  "html.light #bg b{opacity:.22}",
  "html.light .glass{background:linear-gradient(150deg,rgba(255,255,255,.78),rgba(255,255,255,.42));border-color:rgba(255,255,255,.9);box-shadow:0 24px 60px rgba(40,70,130,.22),inset 0 1px 0 #fff}",
  "html.light .glass:before{background:rgba(255,255,255,.7)}",
  "html.light .glass:after{background:rgba(255,255,255,.5)}",
  "html.light input{background:rgba(255,255,255,.75);color:#0b1424}",
  "html.light input::placeholder{color:#8795a8}",
  "html.light .btn.prog{background:rgba(255,255,255,.6)}",
  "html.light .top,html.light .tabs,html.light .grp,html.light .pcard,html.light .ib{background:rgba(255,255,255,.62);border-color:rgba(255,255,255,.9);box-shadow:0 10px 30px rgba(40,70,130,.15)}",
  "html.light .m.a{background:rgba(255,255,255,.78);color:#0b1424;border-color:rgba(255,255,255,.9)}",
  "html.light .item,html.light .opt,html.light .sheet h3{color:#0b1424}",
  "html.light .opt.red{color:#e0352b}",
  "html.light .tab{color:#5a6b80}",
  "html.light .tab.on{color:#fff}",
  "html.light .sheet{background:linear-gradient(160deg,rgba(255,255,255,.88),rgba(255,255,255,.62));border-color:#fff;box-shadow:0 30px 80px rgba(40,70,130,.35)}",
  "html.light .opt{border-top-color:rgba(30,60,120,.1)}",
  "html.light .item{border-bottom-color:rgba(30,60,120,.1)}",
  "html.light .pop{background:rgba(190,205,235,.45)}",
  "html.light .role.User{color:#33455a;background:rgba(30,60,120,.08)}",
  "html.light .soon{color:#33455a;background:rgba(30,60,120,.1)}",
  "html.light .sw{background:rgba(120,130,150,.35)}",
  "html.light .sw.on{background:#30d158}",
  "html.light .eye svg{stroke:#5a6b80}",
  "html.light .lk{background:rgba(233,240,250,.94)}"
].join("");
document.head.appendChild(st7);

function lockScreen() {
  if (!cfg.bio || !dev || $("lk")) return;
  var d = document.createElement("div");
  d.id = "lk";
  d.className = "lk";
  d.innerHTML = '<div class="lkc"><div class="ico">' + I6.fp + '</div><h1>قفل است</h1><p class="sub">برای ادامه هویتت را تأیید کن</p><button class="btn" id="lkb">باز کردن قفل</button></div>';
  document.body.appendChild(d);
  function ask() {
    var id = String(++seq);
    cbs[id] = function (r) {
      if (r.status === 200) {
        hap("ok");
        d.classList.add("out");
        setTimeout(function () { d.remove(); }, 380);
      } else {
        hap("bad");
      }
    };
    try { Native.bio(id); } catch (e) { d.remove(); }
  }
  d.querySelector("#lkb").onclick = ask;
  ask();
}

window.autoLock = function () {
  if (!dev) return;
  if (session) {
    session = "";
    viewLogin();
  }
  lockScreen();
};

document.addEventListener("click", function (e) {
  var t = e.target.closest ? e.target.closest(".btn,.item,.tab,.opt,.ib,.lnk,.eye,#send,.code") : null;
  if (t) hap("tap");
}, true);

var _burst = burst;
burst = function (el) {
  hap("ok");
  _burst(el);
};

new MutationObserver(function () {
  var g = document.getElementById("go");
  if (!g) return;
  if (g.classList.contains("badb")) {
    if (!g._h) { g._h = 1; hap("bad"); }
  } else {
    g._h = 0;
  }
}).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });

if (cfg.bio) {
  var okb = false;
  try { okb = Native.bioAvail(); } catch (e) {}
  if (!okb) setCfg("bio", false);
}
applyTheme();
setTimeout(lockScreen, 0);
