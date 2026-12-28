(function () {
  function safe(fn) { try { fn(); } catch (e) {} }
  var BOLT = '<svg viewBox="0 0 24 24"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>';

  function applyLite() {
    document.documentElement.classList.toggle("lite", !!cfg.lite);
  }
  window.applyLite = applyLite;

  safe(function () {
    var real = Element.prototype.animate;
    Element.prototype.animate = function (k, o) {
      if (cfg.lite) {
        var d = { cancel: function () {}, finish: function () {}, finished: Promise.resolve() };
        Object.defineProperty(d, "onfinish", {
          set: function (f) { setTimeout(function () { try { if (f) f(); } catch (e) {} }, 0); },
          get: function () { return null; }
        });
        return d;
      }
      return real.call(this, k, o);
    };
  });

  safe(function () {
    var win = 0, dts = [], prev = 0, t0 = Date.now();
    function open(ms) { win = Date.now() + ms; }
    var _vm = viewMain;
    viewMain = function (t) { open(800); return _vm(t); };
    var _pp = pop;
    pop = function (h) { open(800); return _pp(h); };
    (function loop(t) {
      if (Date.now() < win && prev) dts.push(t - prev);
      prev = t;
      if (!cfg.lite && !cfg.liteChecked && dts.length >= 45 && Date.now() - t0 > 4000) {
        var slow = dts.filter(function (x) { return x > 45; }).length / dts.length;
        setCfg("liteChecked", true);
        if (slow > 0.3) {
          setCfg("lite", true);
          applyLite();
          toast("حالت سبک برای روانی بیشتر روشن شد");
        }
        dts = [];
      }
      requestAnimationFrame(loop);
    })(0);
  });

  safe(function () {
    var _bm = buildMenu;
    buildMenu = function () {
      var pg = _bm();
      safe(function () {
        var grps = pg.querySelectorAll(".grp"), g = null;
        for (var i = 0; i < grps.length; i++) if (grps[i].textContent.indexOf("لرزش لمسی") >= 0) g = grps[i];
        if (!g) return;
        var it = mkSwitch("#ff9f0a", BOLT, "حالت سبک (روان‌تر)", !!cfg.lite, function (sw) {
          var v = !cfg.lite;
          setCfg("lite", v);
          setCfg("liteChecked", true);
          sw.classList.toggle("on", v);
          applyLite();
          hap("ok");
        });
        g.insertBefore(it, g.children[1] || null);
      });
      return pg;
    };
  });

  applyLite();
})();
