var st6 = document.createElement("style");
st6.textContent =
  "@keyframes rise{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}" +
  "@keyframes sweep{0%{transform:translateX(-120%)}100%{transform:translateX(260%)}}" +
  "@keyframes bob{0%{transform:scale(.7)}60%{transform:scale(1.18)}100%{transform:scale(1)}}" +
  "@keyframes sup{0%{opacity:0;transform:translateY(70px) scale(.94)}60%{opacity:1;transform:translateY(-6px) scale(1.01)}100%{transform:none}}" +
  ".page>*{animation:rise .55s cubic-bezier(.2,.9,.25,1.05) both}" +
  ".page>*:nth-child(2){animation-delay:.07s}.page>*:nth-child(3){animation-delay:.13s}.page>*:nth-child(4){animation-delay:.19s}.page>*:nth-child(5){animation-delay:.25s}.page>*:nth-child(6){animation-delay:.31s}.page>*:nth-child(7){animation-delay:.37s}.page>*:nth-child(8){animation-delay:.43s}" +
  ".item{transition:background .2s,transform .18s cubic-bezier(.2,.9,.3,1.3)}" +
  ".item:active{transform:scale(.97);background:rgba(255,255,255,.12)}" +
  ".tile{transition:transform .25s cubic-bezier(.2,.9,.3,1.4)}" +
  ".item:active .tile{transform:scale(1.12) rotate(-4deg)}" +
  ".tab{transition:all .35s cubic-bezier(.2,.9,.3,1.25)}" +
  ".tab.on{transform:translateY(-2px)}" +
  ".tab.on svg{animation:bob .5s cubic-bezier(.2,.9,.3,1.5)}" +
  ".pcard{position:relative;overflow:hidden}" +
  ".pcard:after{content:'';position:absolute;top:0;bottom:0;width:40%;left:0;background:linear-gradient(100deg,transparent,rgba(255,255,255,.13),transparent);animation:sweep 4.5s ease-in-out infinite;pointer-events:none}" +
  ".pop{align-items:flex-end;padding-bottom:18px;background:rgba(0,10,30,.45);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}" +
  ".sheet{width:92%;max-width:380px;background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.22);-webkit-backdrop-filter:blur(38px) saturate(190%);backdrop-filter:blur(38px) saturate(190%);box-shadow:0 30px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.3);animation:sup .55s cubic-bezier(.2,.9,.25,1.15) both}" +
  ".sheet:before{content:'';display:block;width:38px;height:5px;border-radius:3px;background:rgba(255,255,255,.3);margin:9px auto 0}" +
  ".sheet .opt{animation:rise .45s cubic-bezier(.2,.9,.25,1.05) both;transition:background .2s,transform .15s}" +
  ".sheet .opt:nth-of-type(1){animation-delay:.1s}.sheet .opt:nth-of-type(2){animation-delay:.15s}.sheet .opt:nth-of-type(3){animation-delay:.2s}.sheet .opt:nth-of-type(4){animation-delay:.25s}.sheet .opt:nth-of-type(5){animation-delay:.3s}" +
  ".opt:active{transform:scale(.98);background:rgba(255,255,255,.1)}" +
  ".sw{width:51px;height:31px;border-radius:16px;background:rgba(120,130,150,.38);position:relative;flex:none;transition:background .3s}" +
  ".sw:after{content:'';position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35);transition:transform .4s cubic-bezier(.2,.9,.3,1.4),width .2s}" +
  ".sw.on{background:#30d158}.sw.on:after{transform:translateX(20px)}" +
  ".item:active .sw:after{width:33px}.item:active .sw.on:after{transform:translateX(14px)}" +
  ".item.dis{opacity:.5}" +
  "@media (prefers-reduced-motion:reduce){.page>*,.sheet,.sheet .opt,.pcard:after{animation:none}}";
document.head.appendChild(st6);

var I6 = {
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
  auto: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="#fff"/></svg>',
  vib: '<svg viewBox="0 0 24 24"><rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4 8v8M20 8v8"/></svg>',
  fp: '<svg viewBox="0 0 24 24"><path d="M12 4a7 7 0 0 0-7 7v2"/><path d="M12 8a3 3 0 0 0-3 3v3c0 2 .6 3.6 1.6 5"/><path d="M12 11v4c0 1.6.5 3 1.3 4.2"/><path d="M16 11v1c0 2.2.6 4 1.6 5.4"/><path d="M19 11a7 7 0 0 0-3-5.7"/></svg>'
};
var THEME_NAMES = { auto: "خودکار", light: "روشن", dark: "تیره" };

function pickAccent() {
  var html = '<h3>رنگ تأکیدی</h3><p>رنگ اصلی برنامه را انتخاب کن</p>';
  Object.keys(ACC).forEach(function (k) {
    html += '<button class="opt" data-k="' + k + '"><span class="dot" style="background:' + ACC[k][0] + ';box-shadow:0 0 12px ' + ACC[k][0] + '"></span><span class="itl">' + ACC[k][3] + '</span>' + (k === accKey ? I5.ck : "") + '</button>';
  });
  var p = pop(html);
  p.querySelectorAll(".opt").forEach(function (b) {
    b.onclick = function () {
      hap("ok");
      applyAccent(b.dataset.k);
      p.remove();
      viewMain("menu");
    };
  });
}

function pickTheme() {
  var L = [["auto", I6.auto, "#8e8e93"], ["light", I6.sun, "#ff9f0a"], ["dark", I6.moon, "#5e5ce6"]];
  var html = '<h3>تم برنامه</h3><p>ظاهر برنامه را انتخاب کن</p>';
  L.forEach(function (x) {
    html += '<button class="opt" data-k="' + x[0] + '"><span class="tile" style="width:30px;height:30px;background:' + x[2] + '">' + x[1] + '</span><span class="itl">' + THEME_NAMES[x[0]] + '</span>' + (cfg.theme === x[0] ? I5.ck : "") + '</button>';
  });
  var p = pop(html);
  p.querySelectorAll(".opt").forEach(function (b) {
    b.onclick = function () {
      hap("ok");
      setTheme(b.dataset.k);
      p.remove();
      viewMain("menu");
    };
  });
}

function confirmUnlink() {
  var p = pop('<h3>قطع اتصال دستگاه</h3><p>اپ از ربات جدا می‌شود و دفعه‌ی بعد باید دوباره /applink بفرستی.</p>' +
    '<button class="opt red" id="yes">قطع اتصال</button>' +
    '<button class="opt" id="no" style="justify-content:center">انصراف</button>');
  p.querySelector("#no").onclick = function () { p.remove(); };
  p.querySelector("#yes").onclick = function () {
    hap("bad");
    p.remove();
    Native.set("device", "");
    dev = "";
    session = "";
    chatLog = [];
    link();
  };
}

function mkSwitch(bg, icon, title, on, fn, dis) {
  var b = mkItem(bg, icon, title, '<span class="sw' + (on ? " on" : "") + '"></span>', function () {
    fn(b.querySelector(".sw"));
  });
  if (dis) b.classList.add("dis");
  return b;
}

function buildMenu() {
  var pg = document.createElement("div");
  pg.className = "page";
  pg.innerHTML = '<div class="pt">منو</div>';
  pg.appendChild(pcard());
  var a = ACC[accKey];
  var bioOk = false;
  try { bioOk = Native.bioAvail(); } catch (e) {}
  mkSec(pg, "ظاهر");
  mkGrp(pg, [
    mkItem("#5e5ce6", I6.moon, "تم", '<span class="val">' + THEME_NAMES[cfg.theme] + '</span>', pickTheme),
    mkItem("linear-gradient(135deg," + a[0] + "," + a[1] + ")", I5.pal, "رنگ تأکیدی",
      '<span class="val"><span class="dot" style="background:' + a[0] + '"></span>' + a[3] + '</span>', pickAccent)
  ]);
  mkSec(pg, "تجربه و امنیت");
  mkGrp(pg, [
    mkSwitch("#30d158", I6.vib, "لرزش لمسی", cfg.hap, function (sw) {
      var v = !cfg.hap;
      setCfg("hap", v);
      sw.classList.toggle("on", v);
      hap("ok");
    }),
    mkSwitch("#ff453a", I6.fp, "قفل با اثر انگشت", cfg.bio && bioOk, function (sw) {
      if (!bioOk) { toast("اثر انگشت روی این گوشی فعال نیست"); return; }
      if (cfg.bio) { setCfg("bio", false); sw.classList.remove("on"); return; }
      var id = String(++seq);
      cbs[id] = function (r) {
        if (r.status === 200) {
          setCfg("bio", true);
          sw.classList.add("on");
          hap("ok");
          toast("قفل با اثر انگشت فعال شد");
        } else {
          hap("bad");
        }
      };
      Native.bio(id);
    }, !bioOk),
    mkItem("#ff9f0a", IC.lock, "قفل کردن برنامه", "", function () { session = ""; viewLogin(); }),
    mkItem("#8e8e93", I5.unl, "قطع اتصال این دستگاه", "", confirmUnlink)
  ]);
  mkSec(pg, "درباره");
  mkGrp(pg, [
    mkItem("#5e5ce6", I5.info, "LiStEn Admin", '<span class="val">1.0</span>', function () { toast("LiStEn Admin نسخه‌ی ۱.۰"); })
  ]);
  return pg;
}

var s7 = document.createElement("script");
s7.src = "app7.js";
document.body.appendChild(s7);
