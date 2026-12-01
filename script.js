(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  /* меню */
  var burger = document.querySelector(".burger");
  var mobile = document.getElementById("mobile-menu");

  function setMenu(open) {
    if (!burger || !mobile) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    mobile.classList.toggle("is-open", open);
  }

  if (burger && mobile) {
    burger.addEventListener("click", function () {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });

    mobile.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        burger.focus();
      }
    });

    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* появление секций */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* заявка */
  var form = document.getElementById("request-form");

  if (form) {
    var nameInput = form.elements.name;
    var phoneInput = form.elements.phone;
    var carInput = form.elements.car;

    function setInvalid(input, invalid) {
      var field = input.closest(".field");
      if (field) field.classList.toggle("is-invalid", invalid);
      input.setAttribute("aria-invalid", invalid ? "true" : "false");
    }

    function validName() {
      return nameInput.value.trim().length >= 2;
    }

    function validPhone() {
      return phoneInput.value.replace(/\D/g, "").length >= 10;
    }

    nameInput.addEventListener("input", function () {
      if (validName()) setInvalid(nameInput, false);
    });

    phoneInput.addEventListener("input", function () {
      if (validPhone()) setInvalid(phoneInput, false);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var okName = validName();
      var okPhone = validPhone();
      setInvalid(nameInput, !okName);
      setInvalid(phoneInput, !okPhone);

      if (!okName) {
        nameInput.focus();
        return;
      }
      if (!okPhone) {
        phoneInput.focus();
        return;
      }

      var body =
        "Имя: " + nameInput.value.trim() + "\n" +
        "Телефон: " + phoneInput.value.trim() + "\n" +
        "Автомобиль и проблема: " + (carInput.value.trim() || "не указано");

      window.location.href =
        "mailto:lav.car174@mail.ru?subject=" +
        encodeURIComponent("Заявка с сайта Lavcar") +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();
