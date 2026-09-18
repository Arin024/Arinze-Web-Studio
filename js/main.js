/* Arinze Web Studio — shared front-end behaviour
   No frameworks, no build step: plain JS that works the moment
   this file is opened over a static host like Netlify. */
(function () {
  "use strict";

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- scroll reveal (one orchestrated pass, not per-card spam) ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- cookie consent banner ---------- */
  var COOKIE_KEY = "aws_cookie_consent";
  var banner = document.getElementById("cookie-banner");
  function loadAnalyticsIfConsented() {
    if (localStorage.getItem(COOKIE_KEY) === "accepted") {
      var ga = document.getElementById("analytics-script");
      if (ga && ga.dataset.src && !ga.src) {
        ga.src = ga.dataset.src;
      }
      window.dispatchEvent(new Event("analytics-consent-granted"));
    }
  }
  if (banner) {
    var consent = null;
    try { consent = localStorage.getItem(COOKIE_KEY); } catch (e) { consent = null; }
    if (!consent) {
      banner.classList.add("is-visible");
    } else {
      loadAnalyticsIfConsented();
    }
    var acceptBtn = banner.querySelector(".accept");
    var declineBtn = banner.querySelector(".decline");
    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        try { localStorage.setItem(COOKIE_KEY, "accepted"); } catch (e) {}
        banner.classList.remove("is-visible");
        loadAnalyticsIfConsented();
      });
    }
    if (declineBtn) {
      declineBtn.addEventListener("click", function () {
        try { localStorage.setItem(COOKIE_KEY, "declined"); } catch (e) {}
        banner.classList.remove("is-visible");
      });
    }
  } else {
    loadAnalyticsIfConsented();
  }

  /* ---------- contact form: validation + loading state ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var statusBox = document.getElementById("form-status");

    function setError(fieldWrap, message) {
      fieldWrap.classList.add("has-error");
      var errEl = fieldWrap.querySelector(".field-error");
      if (errEl) errEl.textContent = message;
    }
    function clearError(fieldWrap) {
      fieldWrap.classList.remove("has-error");
    }
    function showStatus(kind, message) {
      if (!statusBox) return;
      statusBox.textContent = message;
      statusBox.className = "form-status is-visible " + kind;
    }

    function validate() {
      var valid = true;
      var name = form.querySelector("#name");
      var email = form.querySelector("#email");
      var message = form.querySelector("#message");

      [name, email, message].forEach(function (input) {
        if (input) clearError(input.closest(".field"));
      });

      if (name && !name.value.trim()) {
        setError(name.closest(".field"), "Please tell us your name.");
        valid = false;
      }
      if (email) {
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
          setError(email.closest(".field"), "Please add an email address.");
          valid = false;
        } else if (!emailPattern.test(email.value.trim())) {
          setError(email.closest(".field"), "That email address doesn't look right.");
          valid = false;
        }
      }
      if (message && !message.value.trim()) {
        setError(message.closest(".field"), "Tell us a little about your project.");
        valid = false;
      }
      return valid;
    }

    form.addEventListener("submit", function (e) {
      // Honeypot: if filled, silently drop (bots only)
      var honey = form.querySelector('input[name="_gotcha"]');
      if (honey && honey.value) {
        e.preventDefault();
        return;
      }

      if (!validate()) {
        e.preventDefault();
        showStatus("error", "Please fix the highlighted fields and try again.");
        var firstError = form.querySelector(".has-error input, .has-error textarea");
        if (firstError) firstError.focus();
        return;
      }

      // Let Netlify Forms handle the actual submit (real navigation to /thank-you.html).
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.classList.add("is-loading");
        submitBtn.setAttribute("disabled", "disabled");
      }
      showStatus("success", "Sending your message\u2026");
    });

    form.querySelectorAll("input, textarea").forEach(function (input) {
      input.addEventListener("input", function () {
        clearError(input.closest(".field"));
      });
    });
  }

  /* ---------- lazy-load safety net for older browsers ---------- */
  if (!("loading" in HTMLImageElement.prototype)) {
    var lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    if ("IntersectionObserver" in window) {
      var lazyIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            if (img.dataset.src) img.src = img.dataset.src;
            lazyIo.unobserve(img);
          }
        });
      });
      lazyImgs.forEach(function (img) { lazyIo.observe(img); });
    }
  }

  /* ---------- current year in footer ---------- */
  document.querySelectorAll(".current-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
