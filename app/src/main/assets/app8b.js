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

function renderTerm(w) {
  w.innerHTML = '<div class="top"><div class="ico">' + TERM_IC + '</div><div><b>ترمینال سرور</b><small id="tst"></small></div></div>' +
    '<div class="tsw"><div class="tscr" id="tscr"></div></div>' +
    '<div class="chips" id="tchips"></div>' +
    '<div class="tact"><button class="abtn" id="tcall">کپی همه‌ی خروجی</button><button class="abtn" id="tclast">کپی آخرین</button><button class="abtn" id="tclr">پاک کردن</button><button class="abtn stop" id="tstop" hidden>توقف</button></div>' +
    '<div class="tin"><span class="ps">$</span><input id="tcmd" dir="ltr" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="type a command..."><button class="thi" id="thi">' + IC.up + '</button><button class="tgo" id="tgo2">' + IC.up.replace("M12 19V5", "M5 12h14").replace("M5 12l7-7 7 7", "M13 6l6 6-6 6") + '</button></div>';
  var inp = w.querySelector("#tcmd");
  CHIPS.forEach(function (c) {
    var b = document.createElement("button");
    b.className = "chip";
    b.textContent = c;
    b.onclick = function () { inp.value = c; inp.focus(); hap("tap"); };
    w.querySelector("#tchips").appendChild(b);
  });
  if (term.full) {
    var scr = w.querySelector("#tscr");
    var t = term.full.length > 100000 ? term.full.slice(-100000) : term.full;
    t.split("\n").forEach(function (l, i, a) {
      var seg = l + (i < a.length - 1 ? "\n" : "");
      if (seg) tAppend(seg, seg.indexOf("$ ") === 0 ? "tp" : lineCls(seg), scr);
    });
    scr.scrollTop = scr.scrollHeight;
  } else if (!term.booted) {
    term.booted = true;
    var boot = ["[ OK ] secure channel established", "[ OK ] owner verified", "[ OK ] audit log enabled", "listen@server ready. type a command"];
    boot.forEach(function (l, i) {
      setTimeout(function () { tNote(l + "\n", i < 3 ? "tg" : "tb"); if (i < 3) hap("tick"); }, 160 * (i + 1));
    });
  }
  tStatus(term.running ? "running" : "ready", w);
  function go() {
    var v = inp.value;
    if (!v.trim() || term.running) return;
    inp.value = "";
    termRun(v, false);
  }
  w.querySelector("#tgo2").onclick = go;
  inp.onkeydown = function (e) { if (e.key === "Enter") go(); };
  w.querySelector("#thi").onclick = function () {
    if (!term.hist.length) return;
    term.hi = (term.hi - 1 + term.hist.length) % term.hist.length;
    inp.value = term.hist[term.hi];
  };
  w.querySelector("#tcall").onclick = function () {
    toast(term.full ? (copyText(term.full) ? "همه‌ی خروجی کپی شد ✓" : "کپی نشد") : "خروجی خالی است");
  };
  w.querySelector("#tclast").onclick = function () {
    toast(term.run ? (copyText(term.run) ? "آخرین خروجی کپی شد ✓" : "کپی نشد") : "خروجی خالی است");
  };
  w.querySelector("#tclr").onclick = function () {
    term.full = "";
    var s = $("tscr");
    if (s) s.innerHTML = "";
    hap("tap");
  };
  w.querySelector("#tstop").onclick = async function () {
    if (term.job) await api("/term/stop", { job: term.job });
    hap("bad");
  };
}

function errOverlay(e) {
  var o = document.createElement("div");
  o.className = "eo";
  o.innerHTML = '<canvas class="ec"></canvas><div class="eb"><div class="en"></div><div class="ef"></div></div><div class="eh">برای بستن لمس کن</div>';
  var en = o.querySelector(".en");
  en.textContent = e.name;
  o.querySelector(".ef").textContent = e.fa;
  document.body.appendChild(o);
  var W = window.innerWidth, H = window.innerHeight;
  en.style.fontSize = Math.max(22, Math.min(52, Math.floor((W - 24) / (e.name.length * 0.62)))) + "px";
  var cv = o.querySelector("canvas"), dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * dpr;
  cv.height = H * dpr;
  var x = cv.getContext("2d");
  x.scale(dpr, dpr);
  var gap = 10, nc = 4, cw = (W - gap * (nc + 1)) / nc, fs = 11, lh = 13, rows = Math.ceil(H / lh) + 4;
  var HEX = "0123456789abcdef";
  function hx() { return HEX[Math.random() * 16 | 0] + HEX[Math.random() * 16 | 0]; }
  var cols = [];
  for (var c = 0; c < nc; c++) {
    var cells = [];
    for (var r = 0; r < rows; r++) cells.push([hx(), hx(), hx(), hx()].join(" "));
    cols.push({ cells: cells, sp: 14 + Math.random() * 26, off: Math.random() * 100 });
  }
  var t0 = performance.now(), last = 0, raf, closed = false;
  function frame(now) {
    if (closed) return;
    var t = (now - t0) / 1000;
    x.clearRect(0, 0, W, H);
    for (var c = 0; c < nc; c++) {
      var cx = gap + c * (cw + gap), col = cols[c];
      var g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "rgba(120,10,24,.9)");
      g.addColorStop(1, "rgba(60,4,14,.95)");
      x.fillStyle = g;
      x.fillRect(cx, 0, cw, H);
      x.font = fs + "px monospace";
      var shift = (t * col.sp + col.off) % lh;
      for (var r = 0; r < rows; r++) {
        var y = r * lh - shift;
        x.fillStyle = "rgba(255," + (50 + (r * 7) % 60) + "," + (60 + (r * 5) % 40) + "," + (0.55 + 0.4 * Math.abs(Math.sin(r * 0.7 + t * 2))) + ")";
        x.fillText(col.cells[r], cx + 6, y);
      }
    }
    if (now - last > 90) {
      last = now;
      for (var c2 = 0; c2 < nc; c2++) {
        var rr = Math.random() * rows | 0;
        cols[c2].cells[rr] = [hx(), hx(), hx(), hx()].join(" ");
      }
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  function close() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(raf);
    o.classList.add("out");
    setTimeout(function () { o.remove(); }, 400);
  }
  o.onclick = close;
  setTimeout(close, 3400);
  return o;
}
