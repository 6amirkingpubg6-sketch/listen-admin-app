var term = { full: "", run: "", job: null, off: 0, running: false, hist: [], hi: 0, until: 0, checked: 0, booted: false };
var TERM_IC = '<svg viewBox="0 0 24 24"><path d="M4 6l6 6-6 6"/><path d="M13 18h7"/></svg>';
var CHIPS = ["ls -la", "df -h", "free -m", "uptime", "systemctl status listenbot --no-pager", "journalctl -u listenbot -n 30 --no-pager"];
var ST_TXT = { ready: "● آماده", running: "● در حال اجرا...", ok: "● تمام شد", err: "● با خطا تمام شد" };

function tabDefs() {
  var d = [["adm", "ادمین", TAB_ICONS.adm], ["ai", "LiStEn AI", IC.spark]];
  if (me && me.role === "Owner") d.push(["term", "ترمینال", TERM_IC]);
  d.push(["menu", "منو", TAB_ICONS.menu]);
  return d;
}

viewMain = function (tab) {
  if (tab) curTab = tab;
  if (!$("pg")) {
    show('<div id="pg"></div><div class="tabs" id="tabs"></div>', "main");
    tabDefs().forEach(function (d) {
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
  var el = curTab === "ai" ? buildChat() : curTab === "adm" ? buildAdmin() : curTab === "term" ? buildTerm() : buildMenu();
  el.classList.add("pgin");
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "";
  pg.appendChild(el);
};

function lineCls(s) {
  if (/traceback|error|failed|denied|not found|no such|refused|fatal|cannot|can't/i.test(s)) return "te";
  if (/\b(ok|done|success\w*|active \(running\)|started|enabled|installed)\b/i.test(s)) return "tg";
  return "";
}
function tAppend(text, cls, root) {
  var s = root || $("tscr");
  if (!s) return;
  var d = document.createElement("span");
  if (cls) d.className = cls;
  d.textContent = text;
  s.appendChild(d);
  s.scrollTop = s.scrollHeight;
}
function tOut(text) {
  term.full += text;
  term.run += text;
  var parts = text.split("\n");
  for (var i = 0; i < parts.length; i++) {
    var seg = parts[i] + (i < parts.length - 1 ? "\n" : "");
    if (seg) tAppend(seg, lineCls(seg));
  }
}
function tNote(text, cls) {
  term.full += text;
  tAppend(text, cls);
}
function tStatus(k, root) {
  var r = root || document;
  var el = r.querySelector("#tst");
  if (el) {
    el.textContent = ST_TXT[k] || "";
    el.className = k === "running" ? "run" : k === "err" ? "bad" : "";
  }
  var st = r.querySelector("#tstop");
  if (st) st.hidden = k !== "running";
}

function askDanger(cmd) {
  var p = pop('<h3>دستور خطرناک</h3><p>این دستور می‌تواند سرور را از کار بیندازد یا اطلاعات را پاک کند. مطمئنی؟</p><button class="opt red" id="dgy">اجرا کن</button><button class="opt" id="dgn" style="justify-content:center">انصراف</button>');
  hap("bad");
  p.querySelector("#dgn").onclick = function () { p.remove(); };
  p.querySelector("#dgy").onclick = function () { p.remove(); termRun(cmd, true); };
}

async function termRun(cmd, confirm) {
  cmd = cmd.trim();
  if (!cmd || term.running) return;
  var r = await api("/term/run", { cmd: cmd, confirm: !!confirm });
  if (r.status === 401) { session = ""; viewLogin(); return; }
  if (r.status === 423) { term.until = 0; hap("bad"); toast("ترمینال دوباره قفل شد"); viewMain("term"); return; }
  if (r.status === 428) { askDanger(cmd); return; }
  if (r.status === 429) { toast("یک دستور در حال اجراست"); return; }
  if (r.status !== 200) { toast("اجرا نشد"); hap("bad"); return; }
  term.running = true;
  term.job = r.data.job;
  term.off = 0;
  term.run = "";
  if (term.hist[term.hist.length - 1] !== cmd) term.hist.push(cmd);
  term.hi = term.hist.length;
  tNote("$ " + cmd + "\n", "tp");
  tStatus("running");
  hap("tap");
  termPoll();
}

async function termPoll() {
  if (!term.running) return;
  var r = await api("/term/poll", { job: term.job, off: term.off });
  if (r.status === 401) { term.running = false; session = ""; viewLogin(); return; }
  if (r.status !== 200) { termDone(null, false); return; }
  if (r.data.out) tOut(r.data.out);
  term.off = r.data.off;
  if (r.data.done) { termDone(r.data.code, r.data.trunc); return; }
  setTimeout(termPoll, 320);
}

function termDone(code, trunc) {
  term.running = false;
  if (trunc) tNote("\n[خروجی بیش از حد بود و بریده شد]\n", "te");
  tNote("— exit " + code + " —\n", code === 0 ? "tg" : "te");
  tStatus(code === 0 ? "ok" : "err");
  var e = null;
  if (typeof detectError === "function" && (code !== 0 || /Traceback \(most recent call last\)/.test(term.run))) {
    e = detectError(term.run, code);
  }
  if (e) { hap("bad"); errOverlay(e); } else hap("ok");
}
