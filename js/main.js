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

  // Graceful fallback if an image file is missing
  document.querySelectorAll("img").forEach(function (el) {
    el.addEventListener("error", function () {
      el.style.visibility = "hidden";
    });
  });
})();
