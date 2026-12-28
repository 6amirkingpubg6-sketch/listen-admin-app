function buildTerm() {
  var w = document.createElement("div");
  w.className = "termw";
  if (term.until > Date.now()) {
    renderTerm(w);
  } else {
    renderLock(w);
    if (Date.now() - term.checked > 4000) {
      term.checked = Date.now();
      api("/term/status", {}).then(function (r) {
        if (r.status === 401) { session = ""; viewLogin(); return; }
        if (r.status === 200 && r.data.unlocked && w.isConnected) {
          term.until = Date.now() + r.data.ttl * 1000;
          renderTerm(w);
        }
      });
    }
  }
  return w;
}

function renderLock(w) {
  w.innerHTML = '<div class="glass" id="tlk" style="margin:auto 0"><div class="hero"><div class="ico">' + IC.lock + '</div><h1>ترمینال قفل است</h1><p class="sub">برای دسترسی به سرور، دوباره رمزت را وارد کن.</p></div>' +
    '<input id="tpw" type="password" placeholder="رمز" autocomplete="off"><div class="err" id="terr"></div>' +
    '<button class="btn" id="tgo"><span>باز کردن قفل</span></button></div>';
  var pw = w.querySelector("#tpw"), go = w.querySelector("#tgo"), busy = false;
  async function submit() {
    if (busy || !pw.value) return;
    busy = true;
    var r = await api("/term/unlock", { password: pw.value });
    if (r.status === 200) {
      term.until = Date.now() + r.data.ttl * 1000;
      hap("ok");
      renderTerm(w);
      return;
    }
    if (r.status === 401 && r.data.error === "login required") { session = ""; viewLogin(); return; }
    var msg = r.status === 429 ? "چند بار اشتباه زدی. ۱۰ دقیقه بعد دوباره امتحان کن." : r.status === 403 ? "فقط مالک می‌تواند." : r.status === 401 ? "رمز اشتباه است." : "اتصال به سرور برقرار نشد.";
    w.querySelector("#terr").textContent = msg;
    hap("bad");
    var c = w.querySelector("#tlk");
    c.classList.remove("shake");
    void c.offsetWidth;
    c.classList.add("shake");
    busy = false;
  }
  go.onclick = submit;
  pw.onkeydown = function (e) { if (e.key === "Enter") submit(); };
}
