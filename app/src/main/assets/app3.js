var st3 = document.createElement("style");
st3.textContent =
  "#app.main{justify-content:flex-start;padding:26px 16px 10px}" +
  "#pg{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}" +
  ".pgin{animation:in .35s cubic-bezier(.2,.8,.2,1)}" +
  ".tabs{display:flex;gap:6px;padding:7px;margin-top:10px;border-radius:26px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);box-shadow:0 10px 30px rgba(0,0,0,.45)}" +
  ".tab{flex:1;border:0;background:none;color:#8fa3ba;border-radius:20px;padding:9px 4px 7px;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:12px;transition:all .25s}" +
  ".tab svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}" +
  ".tab.on{color:#fff;background:linear-gradient(135deg,rgba(46,155,255,.55),rgba(10,96,255,.45));box-shadow:0 0 20px rgba(10,132,255,.45),inset 0 1px 0 rgba(255,255,255,.25)}" +
  ".tab:active{transform:scale(.94)}";
document.head.appendChild(st3);

var TAB_ICONS = {
  adm: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>'
};
var curTab = "ai";

function viewMain(tab) {
  if (tab) curTab = tab;
  if (!$("pg")) {
    show('<div id="pg"></div><div class="tabs" id="tabs"></div>', "main");
    var defs = [["adm", "ادمین", TAB_ICONS.adm], ["ai", "LiStEn AI", IC.spark], ["menu", "منو", TAB_ICONS.menu]];
    defs.forEach(function (d) {
      var b = document.createElement("button");
      b.className = "tab";
      b.dataset.t = d[0];
      b.innerHTML = d[2] + "<span>" + d[1] + "</span>";
      b.onclick = function () { if (curTab !== d[0]) viewMain(d[0]); };
      $("tabs").appendChild(b);
    });
  }
  var tabs = $("tabs").children;
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle("on", tabs[i].dataset.t === curTab);
  }
  var pg = $("pg");
  pg.innerHTML = "";
  var el = curTab === "ai" ? buildChat() : curTab === "adm" ? buildAdmin() : buildMenu();
  el.classList.add("pgin");
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "";
  pg.appendChild(el);
}

function viewChat() { viewMain("ai"); }

var s4 = document.createElement("script");
s4.src = "app4.js";
document.body.appendChild(s4);
