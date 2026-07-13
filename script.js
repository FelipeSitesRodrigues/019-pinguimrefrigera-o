/* Pinguim Refrigeração — interações leves */
(function () {
  "use strict";

  // Reveal suave das seções ao rolar (IntersectionObserver, sem scroll listener).
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(
    ".review-card, .appliance-card, .value-card, .perk-card, .stat, .trust-item, .section-head, .check-list li"
  );

  if (!reduce && "IntersectionObserver" in window) {
    targets.forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(18px)";
      el.style.transition = "opacity .5s ease, transform .5s ease";
    });

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "none";
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach(function (el) {
      io.observe(el);
    });
  }

  // Antes/Depois: range nativo invisível controla a posição da barra
  // (arrastar, clicar e teclado funcionam de graça, inclusive no touch).
  document.querySelectorAll(".ba").forEach(function (ba) {
    var range = ba.querySelector(".ba-range");
    if (!range) return;
    var update = function () {
      ba.style.setProperty("--pos", range.value + "%");
    };
    range.addEventListener("input", update);
    update();
  });

  // Abas do comparador: troca o par de imagens exibido.
  var baTabs = document.querySelectorAll(".ba-tab");
  baTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      baTabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      document.querySelectorAll(".ba").forEach(function (b) {
        b.classList.remove("is-active");
      });
      var target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add("is-active");
    });
  });

  // FAQ: mantém apenas um item aberto por vez (accordion).
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });
})();
