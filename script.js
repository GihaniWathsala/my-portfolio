const menuToggle = document.querySelector(".menu-toggle");
const navigationMenu = document.querySelector(".navigation-menu");
const navigationLinks = document.querySelectorAll(".navigation-menu a");

function setMenuOpen(isOpen) {
  const isMobileViewport = window.matchMedia("(max-width: 660px)").matches;

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );
  navigationMenu.classList.toggle("is-open", isOpen);
  navigationMenu.inert = isMobileViewport && !isOpen;
  navigationMenu.setAttribute(
    "aria-hidden",
    String(isMobileViewport && !isOpen),
  );
  document.body.classList.toggle("menu-open", isOpen);
}

setMenuOpen(false);

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(isOpen && window.innerWidth <= 660);
});

const certificateCarousel = document.querySelector(".certificate-carousel");

if (certificateCarousel) {
  const certificateCards = Array.from(
    certificateCarousel.querySelectorAll(".certificate-card"),
  );
  const carouselStatus = document.querySelector(".certificate-carousel-status");
  const carouselControls = certificateCarousel.querySelectorAll(
    "[data-carousel-step]",
  );
  let activeCertificate = Math.max(
    0,
    certificateCards.findIndex((card) => card.classList.contains("is-current")),
  );

  function updateCertificateCarousel() {
    const previousCertificate =
      (activeCertificate - 1 + certificateCards.length) %
      certificateCards.length;
    const nextCertificate =
      (activeCertificate + 1) % certificateCards.length;
    const activeCard = certificateCards[activeCertificate];
    const focusedCard = certificateCards.find((card) =>
      card.contains(document.activeElement),
    );

    if (focusedCard && focusedCard !== activeCard) {
      activeCard.inert = false;
      activeCard.setAttribute("aria-hidden", "false");
      activeCard.querySelector(".certificate-front-button").focus();
    }

    certificateCards.forEach((card, index) => {
      card.classList.remove(
        "is-current",
        "is-prev",
        "is-next",
        "is-hidden",
        "is-flipped",
      );

      if (index === activeCertificate) {
        card.classList.add("is-current");
      } else if (index === previousCertificate) {
        card.classList.add("is-prev");
      } else if (index === nextCertificate) {
        card.classList.add("is-next");
      } else {
        card.classList.add("is-hidden");
      }

      const isInactive = index !== activeCertificate;
      card.inert = isInactive;
      card.setAttribute("aria-hidden", String(isInactive));
      card
        .querySelector(".certificate-front-button")
        .setAttribute("aria-expanded", "false");
    });

    carouselStatus.textContent =
      `${String(activeCertificate + 1).padStart(2, "0")} / ` +
      `${String(certificateCards.length).padStart(2, "0")}`;
  }

  carouselControls.forEach((control) => {
    control.addEventListener("click", () => {
      const step = Number(control.dataset.carouselStep);
      activeCertificate =
        (activeCertificate + step + certificateCards.length) %
        certificateCards.length;
      updateCertificateCarousel();
    });
  });

  certificateCards.forEach((card) => {
    const frontButton = card.querySelector(".certificate-front-button");
    const backButton = card.querySelector(".certificate-back-button");

    function setFlipped(isFlipped, moveFocus = false) {
      card.classList.toggle("is-flipped", isFlipped);
      frontButton.setAttribute("aria-expanded", String(isFlipped));

      if (moveFocus) {
        (isFlipped ? backButton : frontButton).focus();
      }
    }

    card.addEventListener("focusout", () => {
      requestAnimationFrame(() => {
        if (!card.contains(document.activeElement)) {
          setFlipped(false);
        }
      });
    });

    frontButton.addEventListener("click", () => setFlipped(true, true));
    backButton.addEventListener("click", () => setFlipped(false, true));
  });

  updateCertificateCarousel();
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const contactStatus = document.querySelector("#contact-form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subject = String(formData.get("subject"));
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      String(formData.get("message")),
    ].join("\n");

    contactStatus.textContent =
      "Opening your email app. Review the draft and send it there.";
    window.location.href =
      `mailto:gihaniwathsala61@gmail.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  });
}
