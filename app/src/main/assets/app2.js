function viewLogin() {
  show(hero("lock", "LiStEn Admin", "رمز را وارد کن.") +
    '<input id="pw" type="password" placeholder="رمز">' +
    '<div class="err" id="err"></div><button class="btn" id="go">ورود</button>');
  $("go").onclick = async function () {
    var r = await api("/login", { device_token: dev, password: $("pw").value });
    if (r.status === 200) { session = r.data.session; viewChat(); }
    else if (r.status === 409) viewSetPw();
    else if (r.status === 429) $("err").textContent = "چند بار اشتباه زدی. ۱۰ دقیقه بعد دوباره امتحان کن.";
    else if (r.status === 403) $("err").textContent = "دسترسی تو قطع شده.";
    else if (r.status === 401 && r.data.error === "bad device") { Native.set("device", ""); dev = ""; link(); }
    else if (r.status === 401) $("err").textContent = "رمز اشتباه است.";
    else $("err").textContent = "اتصال به سرور برقرار نشد.";
  };
}

function viewChat() {
  show('<div class="top"><div class="ico">' + IC.spark + '</div><div><b>LiStEn AI</b><small>● آنلاین</small></div><div class="spacer"></div>' +
    '<button class="ib" id="lock">' + IC.lock + '</button></div>' +
    '<div id="msgs"></div><div id="bar"><input id="in" placeholder="پیام بنویس..."><button id="send">' + IC.up + '</button></div>');
  var busy = false;
  function add(cls, text) {
    var d = document.createElement("div");
    d.className = "m " + cls;
    d.textContent = text;
    $("msgs").appendChild(d);
    $("msgs").scrollTop = $("msgs").scrollHeight;
    return d;
  }
  add("a", "سلام! من LiStEn AI هستم. چه کمکی از من برمیاد؟");
  async function send() {
    var t = $("in").value.trim();
    if (!t || busy) return;
    busy = true;
    $("in").value = "";
    add("u", t);
    var w = add("a", "");
    w.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    var r = await api("/chat", { message: t });
    if (r.status === 401) { session = ""; viewLogin(); return; }
    if (r.status === 200) w.textContent = r.data.reply;
    else if (r.status === 403) w.textContent = "دسترسی نداری.";
    else if (r.status === 400) w.textContent = r.data.error || "پیام نامعتبر است.";
    else w.textContent = "خطا: جواب نیامد.";
    busy = false;
    $("msgs").scrollTop = $("msgs").scrollHeight;
  }
  $("send").onclick = send;
  $("in").onkeydown = function (e) { if (e.key === "Enter") send(); };
  $("lock").onclick = function () { session = ""; viewLogin(); };
}

if (dev) viewLogin(); else link();
