(function () {
  "use strict";

  var form = document.getElementById("admission-form");
  if (!form) return;

  function showFieldError(input, message) {
    var wrap = input.closest(".form-field") || input.parentElement;
    var err = wrap ? wrap.querySelector(".field-error") : null;
    if (err) {
      err.textContent = message;
      err.classList.add("is-visible");
    }
    input.setAttribute("aria-invalid", "true");
  }

  function clearFieldError(input) {
    var wrap = input.closest(".form-field") || input.parentElement;
    var err = wrap ? wrap.querySelector(".field-error") : null;
    if (err) {
      err.textContent = "";
      err.classList.remove("is-visible");
    }
    input.removeAttribute("aria-invalid");
  }

  function validateEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validatePhone(v) {
    var digits = v.replace(/\D/g, "");
    return digits.length >= 10;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = form.querySelector(".form-message");
    if (msg) {
      msg.className = "form-message";
      msg.textContent = "";
    }

    var childName = form.querySelector("#child-name");
    var age = form.querySelector("#child-age");
    var parentName = form.querySelector("#parent-name");
    var phone = form.querySelector("#phone");
    var email = form.querySelector("#email");
    var klass = form.querySelector("#class-apply");

    var ok = true;
    [childName, age, parentName, phone, email, klass].forEach(function (el) {
      if (!el) return;
      clearFieldError(el);
    });

    if (!childName.value.trim()) {
      showFieldError(childName, "Please enter the child's full name.");
      ok = false;
    }
    if (!age.value.trim() || isNaN(Number(age.value)) || Number(age.value) < 1) {
      showFieldError(age, "Please enter a valid age.");
      ok = false;
    }
    if (!parentName.value.trim()) {
      showFieldError(parentName, "Please enter the parent's name.");
      ok = false;
    }
    if (!validatePhone(phone.value)) {
      showFieldError(phone, "Please enter a valid phone number (at least 10 digits).");
      ok = false;
    }
    if (!validateEmail(email.value.trim())) {
      showFieldError(email, "Please enter a valid email address.");
      ok = false;
    }
    if (!klass.value) {
      showFieldError(klass, "Please select a class.");
      ok = false;
    }

    if (!ok) return;

    if (msg) {
      msg.className = "form-message is-success";
      msg.textContent =
        "Thank you! Your details look good. In a real site this would be sent to the school.";
    }
    form.reset();
  });

  form.querySelectorAll("input, select, textarea").forEach(function (el) {
    el.addEventListener("input", function () {
      clearFieldError(el);
    });
  });
})();
