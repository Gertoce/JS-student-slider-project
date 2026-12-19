const PROJECTS_DATA = [
  {
    id: "admiral",
    navLabel: "Rostov-on-Don, Admiral",
    city: "Rostov-on-Don\nLCD admiral",
    area: "81 m2",
    time: "3.5 months",
    cost: "Upon request",
    image: "./assets/slide-1.svg",
    alt: "Living room interior in Rostov-on-Don, LCD Admiral",
  },
  {
    id: "sochi-thieves",
    navLabel: "Sochi Thieves",
    city: "Sochi\nThieves",
    area: "105 m2",
    time: "4 months",
    cost: "Upon request",
    image: "./assets/slide-2.svg",
    alt: "Living and dining area interior in Sochi Thieves",
  },
  {
    id: "patriotic",
    navLabel: "Rostov-on-Don Patriotic",
    city: "Rostov-on-Don\nPatriotic",
    area: "93 m2",
    time: "3 months",
    cost: "Upon request",
    image: "./assets/slide-3.svg",
    alt: "Modern living room interior in Rostov-on-Don Patriotic",
  },
];

function createProjectsSlider(rootSelector, slides) {
  const root = document.querySelector(rootSelector);
  if (!root || !Array.isArray(slides) || slides.length === 0) return;

  const fields = {
    city: root.querySelector('[data-field="city"]'),
    area: root.querySelector('[data-field="area"]'),
    time: root.querySelector('[data-field="time"]'),
    cost: root.querySelector('[data-field="cost"]'),
    image: root.querySelector('[data-field="image"]'),
  };

  const navList = root.querySelector(".projects__nav-list");
  const dotsContainer = root.querySelector(".slider-controls__dots");
  const prevBtn = root.querySelector(".slider-controls__arrow--prev");
  const nextBtn = root.querySelector(".slider-controls__arrow--next");

  let activeIndex = 0;

  function normalizeIndex(index) {
    const total = slides.length;
    return ((index % total) + total) % total;
  }

  function renderControls() {
    navList.innerHTML = "";
    dotsContainer.innerHTML = "";

    slides.forEach((slide, index) => {
      const navItem = document.createElement("li");
      const navButton = document.createElement("button");
      navButton.type = "button";
      navButton.className = "projects__nav-link";
      navButton.textContent = slide.navLabel;
      navButton.dataset.index = String(index);
      navButton.addEventListener("click", () => goToSlide(index));
      navItem.appendChild(navButton);
      navList.appendChild(navItem);

      const dotButton = document.createElement("button");
      dotButton.type = "button";
      dotButton.className = "slider-controls__dot";
      dotButton.setAttribute("role", "tab");
      dotButton.setAttribute("aria-label", `Show slide ${index + 1}: ${slide.navLabel}`);
      dotButton.dataset.index = String(index);
      dotButton.addEventListener("click", () => goToSlide(index));
      dotsContainer.appendChild(dotButton);
    });
  }

  function updateActiveControls(index) {
    const navButtons = navList.querySelectorAll(".projects__nav-link");
    const dotButtons = dotsContainer.querySelectorAll(".slider-controls__dot");

    navButtons.forEach((btn, i) => {
      const isCurrent = i === index;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-current", isCurrent ? "true" : "false");
    });

    dotButtons.forEach((dot, i) => {
      const isCurrent = i === index;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-selected", isCurrent ? "true" : "false");
    });
  }

  function goToSlide(targetIndex) {
    activeIndex = normalizeIndex(targetIndex);
    const currentSlide = slides[activeIndex];

    if (fields.city) fields.city.textContent = currentSlide.city;
    if (fields.area) fields.area.textContent = currentSlide.area;
    if (fields.time) fields.time.textContent = currentSlide.time;
    if (fields.cost) fields.cost.textContent = currentSlide.cost;

    if (fields.image) {
      fields.image.classList.add("is-transitioning");
      fields.image.src = currentSlide.image;
      fields.image.alt = currentSlide.alt;
      fields.image.addEventListener(
        "load",
        () => fields.image.classList.remove("is-transitioning"),
        { once: true }
      );
    }

    updateActiveControls(activeIndex);
  }

  prevBtn?.addEventListener("click", () => goToSlide(activeIndex - 1));
  nextBtn?.addEventListener("click", () => goToSlide(activeIndex + 1));

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      goToSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      goToSlide(activeIndex + 1);
    }
  });

  renderControls();
  goToSlide(0);
}

document.addEventListener("DOMContentLoaded", () => {
  createProjectsSlider(".projects", PROJECTS_DATA);
});