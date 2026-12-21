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
