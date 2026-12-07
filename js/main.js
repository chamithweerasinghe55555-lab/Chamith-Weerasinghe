/* CW Consultants – interactions */
(function () {
  "use strict";

  // Footer year
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Hero counter (counts up once; skipped if reduced motion is requested)
  var counter = document.querySelector("[data-count]");
  if (counter && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var target = parseInt(counter.getAttribute("data-count"), 10);
    var start = null;
    var duration = 1400;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      counter.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    counter.textContent = "0";
    requestAnimationFrame(step);
  }

  // Lightbox for success stories
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var box = document.getElementById("lightbox");
  var img = document.getElementById("lb-img");
  var index = 0;

  function show(i) {
    index = (i + items.length) % items.length;
    var thumb = items[index].querySelector("img");
    img.src = items[index].getAttribute("data-full");
    img.alt = thumb ? thumb.alt : "Success story photo";
  }

  if (box && img && items.length) {
    items.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        show(i);
        if (typeof box.showModal === "function") box.showModal();
        else box.setAttribute("open", "");
      });
    });
    box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
    box.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
    box.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  // Smart image fallback: if a file is not found, try other common names for the
  // same picture (2.jpg, 2.JPG, 2.jpeg.jpg, 2.png ...) before giving up.
  // GitHub Pages is case-sensitive and Windows often hides or changes extensions.
  function candidates(src) {
    var m = src.match(/^(.*\/)?([^\/]+?)\.([A-Za-z0-9]+)$/);
    if (!m) return [];
    var dir = m[1] || "", base = m[2], ext = m[3];
    var exts = ["jpeg", "jpg", "JPG", "JPEG", "png", "PNG", "webp"];
    var list = [];
    exts.forEach(function (e) { if (e !== ext) list.push(dir + base + "." + e); });
    list.push(dir + base + "." + ext + ".jpg");
    list.push(dir + base + "." + ext + ".jpeg");
    list.push(dir + base + "." + ext.toUpperCase());
    return list;
  }

  function handleImageError(el) {
    var tried = (el.getAttribute("data-tried") || "").split("|").filter(Boolean);
    var original = el.getAttribute("data-original") || el.getAttribute("src");
    el.setAttribute("data-original", original);
    var next = candidates(original).filter(function (c) { return tried.indexOf(c) === -1; })[0];
    if (next) {
      tried.push(next);
      el.setAttribute("data-tried", tried.join("|"));
      el.src = next;
    } else {
      console.warn("[CW Consultants] Image not found: " + original +
        " – check the file name, extension and folder (statics/images/).");
      el.classList.add("img-failed");
      if (el.parentElement) el.parentElement.classList.add("img-missing");
    }
  }

  document.querySelectorAll("img").forEach(function (el) {
    el.addEventListener("error", function () { handleImageError(el); });
    // Handle images that already failed before this script ran
    if (el.complete && el.naturalWidth === 0 && el.getAttribute("src")) handleImageError(el);
  });

  // Lightbox full-size images use the same fallback
  if (img) img.addEventListener("error", function () { handleImageError(img); });
})();
