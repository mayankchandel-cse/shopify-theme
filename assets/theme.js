// Demo Store Theme — minimal front-end behaviour.
// No dependencies. Only the mobile menu toggle and a small
// quantity guard on the product form.

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.getElementById('MainMenu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  var quantityInput = document.getElementById('Quantity');
  if (quantityInput) {
    quantityInput.addEventListener('change', function () {
      if (quantityInput.value < 1) {
        quantityInput.value = 1;
      }
    });
  }
});
