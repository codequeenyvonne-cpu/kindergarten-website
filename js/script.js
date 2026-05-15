(function () {
  "use strict";

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* Hero background slideshow (home page) */
  var heroRoot = qs(".hero-slides");
  if (heroRoot) {
    var heroSlides = qsa(".hero-slide", heroRoot);
    if (heroSlides.length > 1) {
      var heroIndex = 0;
      var heroTimer;
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

      function heroNext() {
        heroSlides[heroIndex].classList.remove("is-active");
        heroIndex = (heroIndex + 1) % heroSlides.length;
        heroSlides[heroIndex].classList.add("is-active");
      }

      function heroStart() {
        if (reduceMotion.matches) return;
        heroStop();
        heroTimer = window.setInterval(heroNext, 5000);
      }

      function heroStop() {
        if (heroTimer) window.clearInterval(heroTimer);
        heroTimer = null;
      }

      heroStart();
      reduceMotion.addEventListener("change", function () {
        heroStop();
        if (!reduceMotion.matches) heroStart();
      });
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) heroStop();
        else if (!reduceMotion.matches) heroStart();
      });
    }
  }

  /* Mobile nav */
  var toggle = qs(".nav-toggle");
  var nav = qs(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    qsa(".main-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 767px)").matches) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* Smooth scroll for same-page anchors */
  document.addEventListener("click", function (e) {
    var t = e.target.closest('a[href^="#"]');
    if (!t || t.getAttribute("href") === "#") return;
    var id = t.getAttribute("href").slice(1);
    var el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* Back to top */
  var backTop = qs(".back-top");
  if (backTop) {
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 400) backTop.classList.add("is-visible");
        else backTop.classList.remove("is-visible");
      },
      { passive: true }
    );
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Scroll reveal */
  if ("IntersectionObserver" in window) {
    var revealEls = qsa(".reveal");
    if (revealEls.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add("is-visible");
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    }
  } else {
    qsa(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Animated counters */
  function animateCounter(el, target, duration) {
    var start = 0;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var p = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(start + (target - start) * eased);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  var statSection = qs("[data-stats]");
  if (statSection && "IntersectionObserver" in window) {
    var done = false;
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting || done) return;
          done = true;
          qsa("[data-count]", statSection).forEach(function (node) {
            var n = parseInt(node.getAttribute("data-count"), 10);
            if (!isNaN(n)) animateCounter(node, n, 1400);
          });
          obs.disconnect();
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(statSection);
  }

  /* Gallery lightbox */
  function initLightbox() {
    var items = qsa("[data-lightbox]");
    if (!items.length) return;

    var overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Image preview");
    overlay.innerHTML =
      '<div class="lightbox-inner">' +
      '<button type="button" class="lightbox-close" aria-label="Close">&times;</button>' +
      '<img src="" alt="">' +
      '<p class="lightbox-caption"></p>' +
      "</div>";
    document.body.appendChild(overlay);

    var img = qs("img", overlay);
    var cap = qs(".lightbox-caption", overlay);
    var closeBtn = qs(".lightbox-close", overlay);

    function open(src, alt, caption) {
      img.src = src;
      img.alt = alt || "";
      cap.textContent = caption || "";
      overlay.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function close() {
      overlay.classList.remove("is-open");
      img.removeAttribute("src");
      document.body.style.overflow = "";
    }

    items.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pic = qs("img", btn);
        if (!pic) return;
        open(pic.src, pic.alt, btn.getAttribute("data-caption") || "");
      });
    });

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) close();
    });
  }

  initLightbox();
})();
