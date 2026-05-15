(function () {
  "use strict";

  var track = document.querySelector(".testimonial-slider");
  if (!track) return;

  var slides = Array.prototype.slice.call(track.querySelectorAll(".testimonial-slide"));
  if (!slides.length) return;

  var dotsWrap = track.querySelector(".slider-dots");
  var index = 0;
  var timer;

  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, j) {
      s.classList.toggle("is-active", j === index);
    });
    if (dotsWrap) {
      var dots = dotsWrap.querySelectorAll("button");
      dots.forEach(function (d, j) {
        d.classList.toggle("is-active", j === index);
      });
    }
  }

  if (dotsWrap) {
    slides.forEach(function (_, j) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Show testimonial " + (j + 1));
      if (j === 0) b.classList.add("is-active");
      b.addEventListener("click", function () {
        show(j);
        restart();
      });
      dotsWrap.appendChild(b);
    });
  }

  function next() {
    show(index + 1);
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(next, 6000);
  }

  show(0);
  restart();
})();
