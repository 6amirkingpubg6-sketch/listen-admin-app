var st6 = document.createElement("style");
st6.textContent =
  "@keyframes rise{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}" +
  "@keyframes spr{0%{opacity:0;transform:scale(.82) translateY(14px)}55%{opacity:1;transform:scale(1.035)}80%{transform:scale(.99)}100%{transform:none}}" +
  "@keyframes sweep{0%{transform:translateX(-120%)}100%{transform:translateX(260%)}}" +
  "@keyframes bob{0%{transform:scale(.7)}60%{transform:scale(1.18)}100%{transform:scale(1)}}" +
  ".page>*{animation:rise .55s cubic-bezier(.2,.9,.25,1.05) both}" +
  ".page>*:nth-child(2){animation-delay:.07s}.page>*:nth-child(3){animation-delay:.13s}.page>*:nth-child(4){animation-delay:.19s}.page>*:nth-child(5){animation-delay:.25s}.page>*:nth-child(6){animation-delay:.31s}.page>*:nth-child(7){animation-delay:.37s}.page>*:nth-child(8){animation-delay:.43s}" +
  ".item{transition:background .2s,transform .18s cubic-bezier(.2,.9,.3,1.3)}" +
  ".item:active{transform:scale(.97);background:rgba(255,255,255,.12)}" +
  ".tile{transition:transform .25s cubic-bezier(.2,.9,.3,1.4)}" +
  ".item:active .tile{transform:scale(1.12) rotate(-4deg)}" +
  ".tab{transition:all .35s cubic-bezier(.2,.9,.3,1.25)}" +
  ".tab.on{transform:translateY(-2px)}" +
  ".tab.on svg{animation:bob .5s cubic-bezier(.2,.9,.3,1.5)}" +
  ".sheet{animation:spr .5s cubic-bezier(.2,.9,.3,1) both}" +
  ".opt{transition:background .2s,transform .15s}" +
  ".opt:active{transform:scale(.98)}" +
  ".pcard{position:relative;overflow:hidden}" +
  ".pcard:after{content:'';position:absolute;top:0;bottom:0;width:40%;left:0;background:linear-gradient(100deg,transparent,rgba(255,255,255,.13),transparent);animation:sweep 4.5s ease-in-out infinite;pointer-events:none}" +
  "@media (prefers-reduced-motion:reduce){.page>*,.sheet,.pcard:after{animation:none}}";
document.head.appendChild(st6);

function pickAccent() {
  var html = '<h3>رنگ تأکیدی</h3><p>رنگ اصلی برنامه را انتخاب کن</p>';
  Object.keys(ACC).forEach(function (k) {
    html += '<button class="opt" data-k="' + k + '"><span class="dot" style="background:' + ACC[k][0] + '"></span><span class="itl">' + ACC[k][3] + '</span>' + (k === accKey ? I5.ck : "") + '</button>';
  });
  var p = pop(html);
  var bs = p.querySelectorAll(".opt");
  for (var i = 0; i < bs.length; i++) {
    bs[i].onclick = function () {
      applyAccent(this.dataset.k);
      p.remove();
      viewMain("menu");
    };
  }
}

function confirmUnlink() {
  var p = pop('<h3>قطع اتصال دستگاه</h3><p>اپ از ربات جدا می‌شود و دفعه‌ی بعد باید دوباره /applink بفرستی.</p>' +
    '<button class="opt red" id="yes">قطع اتصال</button>' +
    '<button class="opt" id="no" style="justify-content:center">انصراف</button>');
  p.querySelector("#no").onclick = function () { p.remove(); };
  p.querySelector("#yes").onclick = function () {
    p.remove();
    Native.set("device", "");
    dev = "";
    session = "";
    chatLog = [];
    link();
  };
}

function buildMenu() {
  var pg = document.createElement("div");
  pg.className = "page";
  pg.innerHTML = '<div class="pt">منو</div>';
  pg.appendChild(pcard());
  var a = ACC[accKey];
  mkSec(pg, "ظاهر");
  mkGrp(pg, [
    mkItem("linear-gradient(135deg," + a[0] + "," + a[1] + ")", I5.pal, "رنگ تأکیدی",
      '<span class="val"><span class="dot" style="background:' + a[0] + '"></span>' + a[3] + '</span>', pickAccent)
  ]);
  mkSec(pg, "امنیت");
  mkGrp(pg, [
    mkItem("#ff453a", IC.lock, "قفل کردن برنامه", "", function () { session = ""; viewLogin(); }),
    mkItem("#8e8e93", I5.unl, "قطع اتصال این دستگاه", "", confirmUnlink)
  ]);
  mkSec(pg, "درباره");
  mkGrp(pg, [
    mkItem("#5e5ce6", I5.info, "LiStEn Admin", '<span class="val">1.0</span>', function () { toast("LiStEn Admin نسخه‌ی ۱.۰"); })
  ]);
  return pg;
}
