  (function () {
    emailjs.init("JwNXSzcMRxf0IW3Us");
  })();

  window.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".contact-form");
    const status = document.getElementById("form-status");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      status.textContent = "⏳ Sending...";
      status.className = "form-status";

      emailjs.sendForm("service_tynsr39", "template_ufxay5h", this)
        .then(function () {
          status.textContent = "✅ Message sent successfully!";
          status.classList.add("success");
          form.reset();
        })
        .catch(function (error) {
          status.textContent = "❌ Failed to send message. Try again.";
          status.classList.add("error");
          console.log(error);
        });
    });
  });

  // Navbar

  const menuToggle = document.getElementById("menu-toggle");
const navbarLinks = document.getElementById("navbar-links");

menuToggle.addEventListener("click", () => {
  navbarLinks.classList.toggle("active");
});