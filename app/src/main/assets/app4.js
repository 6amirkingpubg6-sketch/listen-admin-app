var st4 = document.createElement("style");
st4.textContent =
  ".chatw{flex:1;min-height:0;display:flex;flex-direction:column}" +
  "#msgs{min-height:0}" +
  ".cai{width:46px;height:46px;border-radius:50%;background:linear-gradient(145deg,#7a6bff,#0a60ff);display:flex;align-items:center;justify-content:center;box-shadow:0 0 22px rgba(122,107,255,.55),inset 0 1px 0 rgba(255,255,255,.35);flex:none;position:relative}" +
  ".cai svg{width:24px;height:24px;fill:none;stroke:#fff;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}" +
  ".cai:after{content:'';position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:#30d158;border:2px solid #0b1424}" +
  ".nmrow{display:flex;align-items:center;gap:6px}" +
  ".vb{width:18px;height:18px;flex:none;filter:drop-shadow(0 0 6px rgba(10,132,255,.7))}";
document.head.appendChild(st4);

var CROWN = '<svg viewBox="0 0 24 24"><path d="M3.5 8l4.2 3.8L12 5l4.3 6.8L20.5 8 18.8 18.5H5.2z"/><path d="M6 21h12"/></svg>';
var BADGE = '<svg class="vb" viewBox="0 0 24 24"><path fill="#0a84ff" d="M12 1.6l2.5 1.8 3.1-.1.9 3 2.6 1.8-1 3 1 3-2.6 1.8-.9 3-3.1-.1L12 22.4l-2.5-1.8-3.1.1-.9-3-2.6-1.8 1-3-1-3 2.6-1.8.9-3 3.1.1z"/><path d="M8 12.2l2.7 2.7 5.3-5.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var chatLog = [], chatBusy = false;

function mkMsg(box, it, anim) {
  var d = document.createElement("div");
  d.className = "m " + it.cls;
  if (!anim) d.style.animation = "none";
  if (it.pending) d.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
  else d.textContent = it.text;
  box.appendChild(d);
  it.el = d;
}

function addItem(it) {
  chatLog.push(it);
  var box = $("msgs");
  if (box) {
    mkMsg(box, it, true);
    box.scrollTop = box.scrollHeight;
  }
  return it;
}

async function sendMsg(t) {
  t = (t || "").trim();
  if (!t || chatBusy) return;
  chatBusy = true;
  addItem({ cls: "u", text: t });
  var w = addItem({ cls: "a", pending: true });
  var r = await api("/chat", { message: t });
  if (r.status === 401) {
    chatLog.pop();
    session = "";
    chatBusy = false;
    viewLogin();
    return;
  }
  var out;
  if (r.status === 200) out = r.data.reply;
  else if (r.status === 403) out = "دسترسی نداری.";
  else if (r.status === 400) out = r.data.error || "پیام نامعتبر است.";
  else out = "خطا: جواب نیامد.";
  w.pending = false;
  w.text = out;
  if (w.el) w.el.textContent = out;
  var box = $("msgs");
  if (box) box.scrollTop = box.scrollHeight;
  chatBusy = false;
}

function buildBar() {
  var bar = document.createElement("div");
  bar.id = "bar";
  bar.innerHTML = '<input id="in" placeholder="پیام بنویس..."><button id="send">' + IC.up + '</button>';
  var inp = bar.querySelector("#in");
  function go() {
    if (chatBusy || !inp.value.trim()) return;
    var t = inp.value;
    inp.value = "";
    sendMsg(t);
  }
  bar.querySelector("#send").onclick = go;
  inp.onkeydown = function (e) { if (e.key === "Enter") go(); };
  return bar;
}

function buildChat() {
  if (!chatLog.length) {
    chatLog.push({ cls: "a", text: "سلام " + adminName + "! من LiStEn AI هستم. چه کمکی از من برمیاد؟" });
  }
  var w = document.createElement("div");
  w.className = "chatw";
  w.innerHTML = '<div class="top"><div class="cai">' + CROWN + '</div><div><div class="nmrow"><b>LiStEn AI</b>' + BADGE + '</div><small>● آنلاین</small></div></div><div id="msgs"></div>';
  var box = w.querySelector("#msgs");
  chatLog.forEach(function (it) { mkMsg(box, it, false); });
  w.appendChild(buildBar());
  setTimeout(function () {
    var b = $("msgs");
    if (b) b.scrollTop = b.scrollHeight;
  }, 0);
  return w;
}

var s5 = document.createElement("script");
s5.src = "app5.js";
document.body.appendChild(s5);
