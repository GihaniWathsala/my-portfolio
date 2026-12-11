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

function initializeCarousel({
  carouselSelector,
  cardSelector,
  statusSelector,
  frontButtonSelector,
  backButtonSelector,
  slideName,
}) {
  const carousel = document.querySelector(carouselSelector);

  if (!carousel) {
    return;
  }

  const cards = Array.from(carousel.querySelectorAll(cardSelector));
  const status = document.querySelector(statusSelector);
  const controls = carousel.querySelectorAll("[data-carousel-step]");
  let activeIndex = Math.max(
    0,
    cards.findIndex((card) => card.classList.contains("is-current")),
  );

  function updateCarousel() {
    const previousIndex = (activeIndex - 1 + cards.length) % cards.length;
    const nextIndex = (activeIndex + 1) % cards.length;
    const activeCard = cards[activeIndex];
    const focusedCard = cards.find((card) =>
      card.contains(document.activeElement),
    );

    if (focusedCard && focusedCard !== activeCard) {
      activeCard.inert = false;
      activeCard.setAttribute("aria-hidden", "false");
      activeCard.querySelector(frontButtonSelector).focus();
    }

    cards.forEach((card, index) => {
      card.classList.remove(
        "is-current",
        "is-prev",
        "is-next",
        "is-hidden",
        "is-flipped",
      );

      if (index === activeIndex) {
        card.classList.add("is-current");
      } else if (index === previousIndex) {
        card.classList.add("is-prev");
      } else if (index === nextIndex) {
        card.classList.add("is-next");
      } else {
        card.classList.add("is-hidden");
      }

      const isInactive = index !== activeIndex;
      card.inert = isInactive;
      card.setAttribute("aria-hidden", String(isInactive));
      card.setAttribute(
        "aria-label",
        `${slideName} ${index + 1} of ${cards.length}`,
      );
      card
        .querySelector(frontButtonSelector)
        .setAttribute("aria-expanded", "false");
    });

    status.textContent =
      `${String(activeIndex + 1).padStart(2, "0")} / ` +
      `${String(cards.length).padStart(2, "0")}`;
  }

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      const step = Number(control.dataset.carouselStep);
      activeIndex = (activeIndex + step + cards.length) % cards.length;
      updateCarousel();
    });
  });

  cards.forEach((card) => {
    const frontButton = card.querySelector(frontButtonSelector);
    const backButton = card.querySelector(backButtonSelector);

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

  updateCarousel();
}

initializeCarousel({
  carouselSelector: ".certificate-carousel",
  cardSelector: ".certificate-card",
  statusSelector: ".certificate-carousel-status",
  frontButtonSelector: ".certificate-front-button",
  backButtonSelector: ".certificate-back-button",
  slideName: "Certificate",
});

initializeCarousel({
  carouselSelector: ".project-carousel",
  cardSelector: ".project-card",
  statusSelector: ".project-carousel-status",
  frontButtonSelector: ".project-front-button",
  backButtonSelector: ".project-back-button",
  slideName: "Project",
});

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
