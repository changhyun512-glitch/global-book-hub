/* Chef K · Global Pantry Series — checkout button placeholder handler.
 *
 * Every "Buy" button carries an EMPTY data-payhip-url attribute until the Payhip
 * store link is connected. After launch, fill it with the real product URL
 * (for example: https://payhip.com/b/XXXXX) — the button then opens it.
 * No fake or guessed links live in this file.
 */
(function () {
  "use strict";

  function statusBoxFor(button) {
    var scope = button.closest ? button.closest(".bundle, .cta-box, .book, section") : null;
    if (scope) {
      var existing = scope.querySelector(".buy-status");
      if (existing) return existing;
    }
    if (button.nextElementSibling && button.nextElementSibling.classList &&
        button.nextElementSibling.classList.contains("buy-status")) {
      return button.nextElementSibling;
    }
    var box = document.createElement("p");
    box.className = "buy-status";
    box.setAttribute("role", "status");
    var anchor = button.closest ? (button.closest(".btn-row") || button) : button;
    if (anchor.parentNode) {
      anchor.parentNode.insertBefore(box, anchor.nextSibling);
    } else {
      document.body.appendChild(box);
    }
    return box;
  }

  var buttons = document.querySelectorAll("[data-payhip-url]");
  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener("click", function () {
      var url = (button.getAttribute("data-payhip-url") || "").trim();
      if (url) {
        window.location.href = url;
        return;
      }
      var product = button.getAttribute("data-product") || "";
      var name = product === "bundle" ? "the Vol. 1 + Vol. 2 bundle" :
        product === "vol1" ? "Vol. 1" : product === "vol2" ? "Vol. 2" :
        product === "kids" ? "the picture book" : "this ebook";
      var box = statusBoxFor(button);
      box.textContent = "Checkout for " + name + " on Payhip is being connected. Please check back shortly.";
      box.hidden = false;
    });
  });
})();
