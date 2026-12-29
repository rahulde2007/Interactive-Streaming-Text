function p30Replay(block) {
  var spans = block._p30Spans;
  if (!spans) return;
  if (block._p30Timer) window.clearTimeout(block._p30Timer);
  spans.forEach(function (s) {
    s.style.transition = "none";
    s.classList.remove("is-in");
  });
  void block.offsetWidth;
  spans.forEach(function (s) { s.style.transition = ""; });
  (function stream(n) {
    if (n >= spans.length) return;
    spans[n].classList.add("is-in");
    block._p30Timer = window.setTimeout(function () {
      stream(n + 1);
    }, readMs("--p30-word-gap", 60));
  })(0);
}
function readMs(name, fallback) {
  var value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(value) ? value : fallback;
}
(function initP30Stream() {
  var blocks = document.querySelectorAll("[data-proto-stream]");
  blocks.forEach(function (block) {
    var words = block.textContent.trim().split(/\s+/);
    block.textContent = "";
    block._p30Spans = words.map(function (w, idx) {
      var s = document.createElement("span");
      s.className = "p30-w is-in";
      s.textContent = w;
      block.appendChild(s);
      if (idx < words.length - 1) block.appendChild(document.createTextNode(" "));
      return s;
    });
  });
  var replay = document.getElementById("streamReplay");
  if (replay) {
    replay.addEventListener("click", function () {
      blocks.forEach(p30Replay);
    });
  }
})();
