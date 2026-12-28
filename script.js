// Wait for the page to finish loading
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".custom-navbar");
  const navLinks = document.querySelectorAll(".custom-navbar .nav-link");
  const navbarCollapse = document.getElementById("mainNavbar");
  const heroCarouselElement = document.getElementById("heroCarousel");

  // 1. Add subtle shadow to navbar when scrolling
  function handleNavbarScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleNavbarScroll);
  handleNavbarScroll();

  // 2. Smooth scrolling & auto-close mobile menu when clicking a nav link
  const allAnchorLinks = document.querySelectorAll('a[href^="#"]');

  allAnchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");

      if (targetId && targetId.length > 1) {
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          event.preventDefault();
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }

      // Close mobile navbar collapse if open
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight active link on click
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });
      this.classList.add("active");
      this.setAttribute("aria-current", "page");
    });
  });

  // 4. Initialize Hero Carousel with 4.5-second auto-slide
  if (heroCarouselElement && typeof bootstrap !== "undefined") {
    bootstrap.Carousel.getOrCreateInstance(heroCarouselElement, {
      interval: 4500,
      ride: "carousel",
      pause: "hover",
      wrap: true,
    });
  }

  // 5. Handle Contact Form Validation & Static Alert Submission
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("contactName");
      const emailInput = document.getElementById("contactEmail");
      const subjectInput = document.getElementById("contactSubject");
      const messageInput = document.getElementById("contactMessage");

      // Trim whitespace so spaces-only input is treated as empty
      nameInput.value = nameInput.value.trim();
      emailInput.value = emailInput.value.trim();
      subjectInput.value = subjectInput.value.trim();
      messageInput.value = messageInput.value.trim();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      alert(
        "Thank you, " +
          nameInput.value +
          "! Your message has been received (demo form - no backend connected)."
      );

      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
});
