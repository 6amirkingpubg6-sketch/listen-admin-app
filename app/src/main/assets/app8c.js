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
