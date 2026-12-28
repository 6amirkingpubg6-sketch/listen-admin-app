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
