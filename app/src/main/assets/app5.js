var st5 = document.createElement("style");
st5.textContent =
  ".page{flex:1;min-height:0;overflow-y:auto;padding:2px 2px 14px}" +
  ".page::-webkit-scrollbar{display:none}" +
  ".pt{font-size:27px;font-weight:700;margin:4px 6px 14px}" +
  ".sec{color:#8fa3ba;font-size:13px;margin:4px 10px 8px}" +
  ".grp{border-radius:22px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);overflow:hidden;margin-bottom:18px;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}" +
  ".item{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;background:none;border:0;border-bottom:1px solid rgba(255,255,255,.08);color:#fff;font-size:16px;text-align:right;font-family:inherit}" +
  ".item:last-child{border-bottom:0}" +
  ".item:active{background:rgba(255,255,255,.07)}" +
  ".tile{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none}" +
  ".tile svg{width:19px;height:19px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}" +
  ".itl{flex:1}" +
  ".val{color:#8fa3ba;font-size:15px;display:flex;align-items:center;gap:7px}" +
  ".dot{width:12px;height:12px;border-radius:50%;display:inline-block}" +
  ".soon{font-size:11px;color:#c8d3df;background:rgba(255,255,255,.1);border-radius:10px;padding:3px 9px}" +
  ".pcard{display:flex;align-items:center;gap:14px;padding:16px;border-radius:24px;margin-bottom:18px;background:linear-gradient(150deg,rgba(255,255,255,.11),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}" +
  ".pcard .avatar{width:64px;height:64px;font-size:26px;margin:0;flex:none;overflow:hidden}" +
  ".pinfo{min-width:0}" +
  ".pinfo .tgn{font-size:19px;margin:0}" +
  ".pinfo .usr{margin:0 0 6px}" +
  ".pinfo .role{margin:0}" +
  ".pop{position:fixed;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.5);animation:in .25s}" +
  ".sheet{width:84%;max-width:340px;border-radius:26px;overflow:hidden;background:rgba(28,38,58,.78);border:1px solid rgba(255,255,255,.16);-webkit-backdrop-filter:blur(28px);backdrop-filter:blur(28px);box-shadow:0 24px 60px rgba(0,0,0,.6)}" +
  ".sheet h3{margin:0;padding:18px 18px 4px;font-size:18px;text-align:center}" +
  ".sheet p{margin:0;padding:6px 20px 16px;color:#8fa3ba;font-size:15px;line-height:1.8;text-align:center}" +
  ".opt{display:flex;align-items:center;gap:12px;width:100%;padding:15px 18px;background:none;border:0;border-top:1px solid rgba(255,255,255,.08);color:#fff;font-size:16px;text-align:right;font-family:inherit}" +
  ".opt:active{background:rgba(255,255,255,.07)}" +
  ".opt .ck{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}" +
  ".opt.red{color:#ff6b61;justify-content:center}";
document.head.appendChild(st5);

var I5 = {
  chart: '<svg viewBox="0 0 24 24"><path d="M5 20V11"/><path d="M12 20V4"/><path d="M19 20v-6"/></svg>',
  mega: '<svg viewBox="0 0 24 24"><path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5a3 3 0 0 1 0 6"/><path d="M18 14.7c2 .6 3 2.3 3 5.3"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/></svg>',
  pal: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>',
  unl: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/><path d="M3 3l18 18"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
  ck: '<svg class="ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

var ACC = {
  orange: ["#ffa733", "#ff6a00", "255,140,10", "نارنجی الکتریکی"],
  blue: ["#2e9bff", "#0a60ff", "10,132,255", "آبی سلطنتی"],
  green: ["#3ddc6b", "#1fa84a", "48,209,88", "سبز شاداب"],
  violet: ["#a07bff", "#6a3df5", "122,90,255", "بنفش نئون"],
  pink: ["#ff6aa8", "#e0307a", "240,70,140", "صورتی رز"]
};
var accKey = Native.get("accent") || "blue";

function paintAccent(k) {
  if (!ACC[k]) k = "blue";
  accKey = k;
  var a = ACC[k], r = a[2];
  var g = "linear-gradient(135deg," + a[0] + "," + a[1] + ")";
  var el = $("accst");
  if (!el) {
    el = document.createElement("style");
    el.id = "accst";
    document.head.appendChild(el);
  }
  el.textContent =
    ".btn,.num,.u,#send{background:" + g + "}" +
    ".btn:not(.prog){box-shadow:0 10px 26px rgba(" + r + ",.45),inset 0 1px 0 rgba(255,255,255,.35)}" +
    ".btn.prog:before{background:linear-gradient(90deg," + a[0] + "," + a[1] + ");box-shadow:0 0 24px rgba(" + r + ",.7)}" +
    ".btn.prog.full{border-color:rgba(" + r + ",.8);box-shadow:0 0 26px rgba(" + r + ",.5)}" +
    "input:focus:not(.bad):not(.good){border-color:rgba(" + r + ",.9);background:rgba(" + r + ",.09);box-shadow:0 0 0 3px rgba(" + r + ",.18),0 0 22px rgba(" + r + ",.45)}" +
    ".u{box-shadow:0 6px 18px rgba(" + r + ",.35)}" +
    "#send{box-shadow:0 6px 18px rgba(" + r + ",.5)}" +
    ".tab.on{background:linear-gradient(135deg,rgba(" + r + ",.55),rgba(" + r + ",.35));box-shadow:0 0 20px rgba(" + r + ",.45),inset 0 1px 0 rgba(255,255,255,.25)}" +
    ".code{color:" + a[0] + ";background:rgba(" + r + ",.1);border-color:rgba(" + r + ",.5);box-shadow:0 0 22px rgba(" + r + ",.3)}" +
    ".glow{background:linear-gradient(90deg," + a[0] + "," + a[1] + ");-webkit-background-clip:text;background-clip:text;color:transparent}" +
    ".ico{border-color:rgba(" + r + ",.4);box-shadow:0 0 26px rgba(" + r + ",.35)}" +
    ".ico svg{stroke:" + a[0] + "}" +
    ".lnk{color:" + a[0] + "}" +
    ".dots i{background:" + a[0] + "}" +
    ".o1{background:" + a[1] + "}.o2{background:" + a[0] + "}" +
    ".avatar{background:" + g + ";box-shadow:0 0 34px rgba(" + r + ",.55),inset 0 1px 0 rgba(255,255,255,.4)}";
}
function applyAccent(k) {
  Native.set("accent", k);
  paintAccent(k);
}

function pop(html) {
  var p = document.createElement("div");
  p.className = "pop";
  p.innerHTML = '<div class="sheet">' + html + '</div>';
  p.onclick = function (e) { if (e.target === p) p.remove(); };
  document.body.appendChild(p);
  return p;
}
function fillAvatar(av) {
  av.innerHTML = "";
  if (me.photo) {
    var im = document.createElement("img");
    im.src = me.photo;
    av.appendChild(im);
  } else {
    av.textContent = (adminName || "A").charAt(0).toUpperCase();
  }
}
function pcard() {
  var c = document.createElement("div");
  c.className = "pcard";
  c.innerHTML = '<div class="avatar"></div><div class="pinfo"><div class="tgn"></div><div class="usr"></div><div class="role"></div></div>';
  fillAvatar(c.querySelector(".avatar"));
  c.querySelector(".tgn").textContent = adminName;
  var u = c.querySelector(".usr");
  if (me.username) u.textContent = "@" + me.username; else u.style.display = "none";
  var r = c.querySelector(".role");
  r.textContent = me.role || "User";
  r.className = "role " + (me.role || "User");
  return c;
}
function mkItem(bg, icon, title, right, fn) {
  var b = document.createElement("button");
  b.className = "item";
  b.innerHTML = '<div class="tile" style="background:' + bg + '">' + icon + '</div><div class="itl">' + title + '</div>' + (right || "");
  b.onclick = fn;
  return b;
}
function mkSec(pg, t) {
  var s = document.createElement("div");
  s.className = "sec";
  s.textContent = t;
  pg.appendChild(s);
}
function mkGrp(pg, items) {
  var g = document.createElement("div");
  g.className = "grp";
  items.forEach(function (i) { g.appendChild(i); });
  pg.appendChild(g);
}

function buildAdmin() {
  var pg = document.createElement("div");
  pg.className = "page";
  pg.innerHTML = '<div class="pt">ادمین</div>';
  pg.appendChild(pcard());
  mkSec(pg, "ابزارهای مدیریت ربات");
  var soon = '<span class="soon">به‌زودی</span>';
  var go = function () { toast("به‌زودی اضافه می‌شود"); };
  mkGrp(pg, [
    mkItem("#0a84ff", I5.chart, "آمار ربات", soon, go),
    mkItem("#ff9f0a", I5.mega, "ارسال پیام همگانی", soon, go),
    mkItem("#30d158", I5.users, "کاربران", soon, go),
    mkItem("#8e8e93", I5.doc, "لاگ‌ها", soon, go)
  ]);
  return pg;
}

paintAccent(accKey);
var s6 = document.createElement("script");
s6.src = "app6.js";
document.body.appendChild(s6);
