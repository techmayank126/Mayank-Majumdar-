(() => {
  "use strict";

  const studio = document.querySelector("#website-studio");
  if (!studio) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const revealItems = [...studio.querySelectorAll(".reveal")];
  const studioCards = [...studio.querySelectorAll(".studio-card")];
  const packageCards = [...studio.querySelectorAll(".package-card")];

  revealItems.forEach((item, index) => {
    item.classList.add("studio-reveal");
    if (item.matches(".studio-card, .package-card")) {
      item.style.setProperty("--studio-delay", `${(index % 5) * 90}ms`);
    }
  });

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        currentObserver.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-in"));
  }

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (finePointer && !reduceMotion) {
    [...studioCards, ...packageCards].forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        card.style.setProperty("--mouse-x", `${x}%`);
        card.style.setProperty("--mouse-y", `${y}%`);
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");
      });
    });
  }

  const chooseButtons = [...studio.querySelectorAll(".studio-select")];
  const originalLabels = new Map(
    chooseButtons.map((button) => [button, button.innerHTML])
  );

  chooseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const website = button.dataset.website;
      if (!website) return;

      studioCards.forEach((card) => {
        const cardButton = card.querySelector(".studio-select");
        card.classList.toggle(
          "is-selected",
          cardButton?.dataset.website === website
        );
      });

      const card = button.closest(".package-card");
      if (card) {
        packageCards.forEach((packageCard) => {
          packageCard.classList.toggle("is-selected", packageCard === card);
        });
      } else {
        packageCards.forEach((packageCard) => {
          packageCard.classList.remove("is-selected");
        });
      }

      chooseButtons.forEach((item) => {
        item.classList.remove("is-choosing");
        item.innerHTML = originalLabels.get(item);
      });
      button.classList.add("is-choosing");
      button.innerHTML = "Package selected <span>✓</span>";

      const planner = studio.querySelector(".studio-planner");
      if (!planner || reduceMotion) return;

      planner.classList.remove("planner-arriving");
      void planner.offsetWidth;
      planner.classList.add("planner-arriving");
      window.setTimeout(() => {
        planner.classList.remove("planner-arriving");
      }, 800);
    });
  });

  const websiteType = studio.querySelector("#website-type");
  websiteType?.addEventListener("change", () => {
    studioCards.forEach((card) => {
      const cardButton = card.querySelector(".studio-select");
      card.classList.toggle(
        "is-selected",
        cardButton?.dataset.website === websiteType.value
      );
    });
    packageCards.forEach((card) => card.classList.remove("is-selected"));
    chooseButtons.forEach((button) => {
      button.classList.remove("is-choosing");
      button.innerHTML = originalLabels.get(button);
    });
  });

  const featureSelection = studio.querySelector("#addon-feature-selection");
  featureSelection?.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== "checkbox") return;

    const tile = input.closest(".feature-option");
    if (!tile) return;

    tile.classList.add("is-tapped");
    window.setTimeout(() => tile.classList.remove("is-tapped"), 300);
  });

  const budget = studio.querySelector("#estimated-budget");
  if (budget && "MutationObserver" in window) {
    const budgetObserver = new MutationObserver(() => {
      budget.classList.remove("price-changing");
      void budget.offsetWidth;
      budget.classList.add("price-changing");
    });
    budgetObserver.observe(budget, { childList: true, characterData: true, subtree: true });
  }
})();
