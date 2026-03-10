(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
    });
  }

  var dateInput = document.getElementById("date");
  if (dateInput) {
    var today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  var form = document.getElementById("reservationForm");
  var status = document.getElementById("formStatus");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        status.textContent = "Please complete all required fields correctly.";
        return;
      }

      status.textContent = "Thank you! Your reservation request has been submitted.";
      form.reset();
      if (dateInput) {
        dateInput.min = new Date().toISOString().split("T")[0];
      }
    });
  }
})();
