(function () {
  function safe(fn) { try { fn(); } catch (e) {} }
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var SPRING = "cubic-bezier(.2,.9,.25,1.12)";
  var tap = { x: innerWidth / 2, y: innerHeight / 2 };
  var PRESS = ".btn,.item,.tab,.opt,.ib,.lnk,.eye,#send,.code,.chip,.abtn,.thi,.tgo";
  var GLASS = ".glass,.top,.tabs,.grp,.pcard,.sheet,.ib,.m.a";

  safe(function () {
    var _pa = paintAccent;
    paintAccent = function (k) {
      _pa(k);
      var a = ACC[accKey], s = document.documentElement.style;
      s.setProperty("--acc1", a[0]);
      s.setProperty("--acc2", a[1]);
      s.setProperty("--accrgb", a[2]);
    };
    paintAccent(accKey);
  });

  safe(function () {
    var cur = null, raf = 0, last = null;
    function light(e) {
      var g = e.target.closest ? e.target.closest(GLASS) : null;
      if (!g) return;
      last = [g, e.clientX, e.clientY];
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = last[0].getBoundingClientRect();
        last[0].style.setProperty("--mx", (last[1] - r.left) + "px");
        last[0].style.setProperty("--my", (last[2] - r.top) + "px");
      });
    }
    document.addEventListener("pointerdown", function (e) {
      tap.x = e.clientX;
      tap.y = e.clientY;
      light(e);
      var t = e.target.closest ? e.target.closest(PRESS) : null;
      if (t) { cur = t; t.classList.add("pz"); }
    }, true);
    document.addEventListener("pointermove", light, true);
    function up() {
      if (!cur) return;
      var t = cur;
      cur = null;
      t.classList.remove("pz");
      if (!reduce && t.animate) {
        t.animate([{ transform: "scale(.93)" }, { transform: "scale(1.05)", offset: 0.45 }, { transform: "scale(.99)", offset: 0.75 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
      }
    }
    document.addEventListener("pointerup", up, true);
    document.addEventListener("pointercancel", up, true);
  });

  function placePill(anim) {
    var tabs = $("tabs");
    if (!tabs) return;
    var on = tabs.querySelector(".tab.on");
    if (!on) return;
    var pill = tabs.querySelector(".tabpill"), first = false;
    if (!pill) {
      pill = document.createElement("div");
      pill.className = "tabpill";
      tabs.insertBefore(pill, tabs.firstChild);
      tabs.classList.add("hp");
      first = true;
    }
    var x = on.offsetLeft, w = on.offsetWidth;
    if (first || !anim || reduce || !pill._w) {
      pill.style.transition = "none";
      pill.style.width = w + "px";
      pill.style.transform = "translateX(" + x + "px)";
    } else {
      var px = pill._x, pw = pill._w, left = x < px;
      var sx = left ? x : px, sw = left ? (px + pw - x) : (x + w - px);
      pill.style.transition = "transform .16s cubic-bezier(.3,0,.5,1),width .16s cubic-bezier(.3,0,.5,1)";
      pill.style.width = sw + "px";
      pill.style.transform = "translateX(" + sx + "px)";
      setTimeout(function () {
        pill.style.transition = "transform .5s cubic-bezier(.3,1.5,.4,1),width .42s cubic-bezier(.3,1.5,.4,1)";
        pill.style.width = w + "px";
        pill.style.transform = "translateX(" + x + "px)";
      }, 150);
    }
    pill._x = x;
    pill._w = w;
  }

  safe(function () {
    var _vm = viewMain;
    viewMain = function (tab) {
      var tabsEl = $("tabs"), pg = $("pg"), oldIdx = -1, ghost = null;
      if (tabsEl && pg && pg.firstElementChild && !reduce) {
        var ts = tabsEl.querySelectorAll(".tab");
        for (var i = 0; i < ts.length; i++) if (ts[i].classList.contains("on")) oldIdx = i;
        ghost = pg.firstElementChild.cloneNode(true);
        ghost.classList.remove("pgin");
        ghost.classList.add("ghost");
      }
      _vm(tab);
      safe(function () {
        var tabs2 = $("tabs");
        if (!tabs2) return;
        var ts2 = tabs2.querySelectorAll(".tab"), newIdx = -1;
        for (var j = 0; j < ts2.length; j++) if (ts2[j].classList.contains("on")) newIdx = j;
        placePill(oldIdx >= 0 && newIdx !== oldIdx);
        var pg2 = $("pg"), el = pg2 && pg2.firstElementChild;
        if (ghost && el && oldIdx >= 0 && newIdx !== oldIdx && el.animate) {
          var dir = newIdx > oldIdx ? -1 : 1;
          pg2.appendChild(ghost);
          ghost.animate([{ transform: "none", opacity: 1 }, { transform: "translateX(" + (-dir * 46) + "px) scale(.97)", opacity: 0 }], { duration: 260, easing: "cubic-bezier(.4,0,.8,.5)", fill: "forwards" }).onfinish = function () { ghost.remove(); };
          el.style.animation = "none";
          el.animate([{ transform: "translateX(" + (dir * 54) + "px) scale(.97)", opacity: 0 }, { transform: "translateX(" + (-dir * 6) + "px) scale(1.005)", opacity: 1, offset: 0.62 }, { transform: "none", opacity: 1 }], { duration: 480, easing: SPRING, delay: 50, fill: "backwards" });
        }
      });
    };
  });

  safe(function () {
    var _ai = addItem;
    addItem = function (it) {
      var inp = $("in"), ir = inp ? inp.getBoundingClientRect() : null;
      var res = _ai(it);
      if (it.cls === "u" && it.el && ir && it.el.animate && !reduce) {
        var br = it.el.getBoundingClientRect();
        var dx = (ir.left + ir.width / 2) - (br.left + br.width / 2);
        var dy = (ir.top + ir.height / 2) - (br.top + br.height / 2);
        it.el.style.animation = "none";
        it.el.animate([{ transform: "translate(" + dx + "px," + dy + "px) scale(.55,.6)", opacity: 0.35 }, { transform: "translate(0,-4px) scale(1.04)", opacity: 1, offset: 0.72 }, { transform: "none", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.2,.8,.25,1)" });
      }
      return res;
    };
  });

  safe(function () {
    var _sm = sendMsg;
    sendMsg = function (t) {
      var b = $("send");
      if (b && !reduce) {
        b.classList.add("wind");
        setTimeout(function () {
          b.classList.remove("wind");
          b.classList.add("fire");
          setTimeout(function () { b.classList.remove("fire"); }, 440);
        }, 90);
      }
      return new Promise(function (res) {
        setTimeout(function () {
          _sm(t).then(function () {
            var last = document.querySelector("#msgs .m.a:last-child");
            if (last && last.animate && !reduce) {
              last.animate([{ opacity: 0.25, transform: "translateY(8px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 360, easing: "ease-out" });
            }
            res();
          });
        }, reduce ? 0 : 90);
      });
    };
  });

  safe(function () {
    var _pop = pop;
    pop = function (html) {
      var p = _pop(html), sh = p.querySelector(".sheet");
      if (!sh || !sh.animate || reduce) return p;
      sh.style.animation = "none";
      var r = sh.getBoundingClientRect();
      var dx = tap.x - (r.left + r.width / 2), dy = tap.y - (r.top + r.height / 2);
      sh.animate([{ transform: "translate(" + dx + "px," + dy + "px) scale(.2)", opacity: 0 }, { transform: "translate(0,-6px) scale(1.025)", opacity: 1, offset: 0.68 }, { transform: "none", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.2,.8,.25,1)" });
      var realRemove = p.remove.bind(p), closing = false;
      p.remove = function () {
        if (closing) return;
        closing = true;
        sh.animate([{ transform: "none", opacity: 1 }, { transform: "scale(1.035)", opacity: 1, offset: 0.22 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.2)", opacity: 0 }], { duration: 300, easing: "cubic-bezier(.5,0,.8,.4)", fill: "forwards" });
        p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).onfinish = realRemove;
      };
      return p;
    };
  });

  safe(function () {
    var _bc = buildChat;
    buildChat = function () {
      if (!chatLog.length) {
        chatLog.push({ cls: "a", text: "سلام " + (me.username ? "@" + me.username : adminName) + "! من LiStEn AI هستم. چه کمکی از من برمیاد؟" });
      }
      return _bc();
    };
  });

  safe(function () {
    var _vc = viewChat;
    viewChat = function () {
      var c = $("card");
      if (c && c.animate && !reduce) {
        var r = c.getBoundingClientRect(), g = c.cloneNode(true);
        g.removeAttribute("id");
        g.className += " ghost2";
        g.style.cssText = "position:fixed;margin:0;z-index:30;pointer-events:none;left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px";
        document.body.appendChild(g);
        g.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(8px) scale(1.02)", opacity: 1, offset: 0.15 }, { transform: "translateY(-60px) scale(.9)", opacity: 0 }], { duration: 520, easing: "cubic-bezier(.4,0,.7,.4)" }).onfinish = function () { g.remove(); };
      }
      _vc();
    };
  });
})();
