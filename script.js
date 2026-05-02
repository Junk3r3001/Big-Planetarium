// Planet data used by the comparison panel and educational cards.
const planetData = {
  Mercury: {
    diameter: 4879,
    distance: 57.9,
    moons: 0
  },
  Venus: {
    diameter: 12104,
    distance: 108.2,
    moons: 0
  },
  Earth: {
    diameter: 12742,
    distance: 149.6,
    moons: 1
  },
  Mars: {
    diameter: 6779,
    distance: 227.9,
    moons: 2
  },
  Jupiter: {
    diameter: 139820,
    distance: 778.5,
    moons: 95
  },
  Saturn: {
    diameter: 116460,
    distance: 1434,
    moons: 274
  },
  Uranus: {
    diameter: 50724,
    distance: 2871,
    moons: 28
  },
  Neptune: {
    diameter: 49244,
    distance: 4495.1,
    moons: 16
  }
};

// Quiz questions are hardcoded for instant client-side feedback.
const quizQuestions = [
  {
    question: "What type of galaxy is the Milky Way?",
    options: ["Elliptical", "Barred spiral", "Irregular", "Ring galaxy"],
    answer: "Barred spiral"
  },
  {
    question: "Which planet is known for the Great Red Spot?",
    options: ["Mars", "Jupiter", "Saturn", "Neptune"],
    answer: "Jupiter"
  },
  {
    question: "What is a light year a measure of?",
    options: ["Time", "Brightness", "Distance", "Gravity"],
    answer: "Distance"
  },
  {
    question: "Which planet has the most famous visible ring system?",
    options: ["Saturn", "Earth", "Venus", "Mercury"],
    answer: "Saturn"
  },
  {
    question: "What force keeps planets in orbit around the Sun?",
    options: ["Magnetism", "Gravity", "Friction", "Sound"],
    answer: "Gravity"
  }
];

// Random space facts used by the Explore page fact generator.
const spaceFacts = [
  "The Milky Way contains hundreds of billions of stars, but dark matter makes up much of its total mass.",
  "A day on Venus is longer than a year on Venus because the planet rotates very slowly.",
  "Jupiter's moon Ganymede is larger than the planet Mercury.",
  "Saturn's rings are mostly made of ice particles, with some rock and dust mixed in.",
  "Neptune was predicted mathematically before it was directly observed through a telescope.",
  "The Sun contains more than 99 percent of the mass in the Solar System.",
  "Mars has the tallest known volcano in the Solar System: Olympus Mons.",
  "Light from the Sun takes about eight minutes and twenty seconds to reach Earth.",
  "A black hole's boundary is called the event horizon.",
  "Uranus rotates on its side, giving it extreme seasonal changes.",
  "Comets develop glowing tails when solar heating releases gas and dust from their icy nuclei."
];

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
  initializeMobileNavigation();
  initializePageTransitions();
  initializeScrollReveal();
  initializePlanetComparison();
  initializeQuiz();
  initializeFactGenerator();
  initializeGlossary();
});

// Mobile navigation keeps the hamburger menu accessible and keyboard-friendly.
function initializeMobileNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#primary-navigation");

  if (!navToggle || !navLinks) {
    return;
  }

  const closeMenu = () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navLinks.classList.toggle("open", !isOpen);
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

// Internal page links fade out before navigation for a smooth transition.
function initializePageTransitions() {
  const internalLinks = document.querySelectorAll('a[href$=".html"]');

  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const url = new URL(link.href);
      const currentUrl = new URL(window.location.href);

      if (url.href === currentUrl.href || link.target === "_blank" || event.metaKey || event.ctrlKey) {
        return;
      }

      event.preventDefault();
      document.body.classList.add("page-exiting");

      window.setTimeout(() => {
        window.location.href = url.href;
      }, 180);
    });
  });
}

// Intersection Observer reveals sections as they enter the viewport.
function initializeScrollReveal() {
  const revealItems = document.querySelectorAll(".fade-in");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.18
  });

  revealItems.forEach((item) => observer.observe(item));
}

// Planet comparison renders accessible metric bars for two selected worlds.
function initializePlanetComparison() {
  const firstSelect = document.querySelector("#planet-one");
  const secondSelect = document.querySelector("#planet-two");
  const compareButton = document.querySelector("#compare-button");
  const resultsPanel = document.querySelector("#comparison-results");

  if (!firstSelect || !secondSelect || !compareButton || !resultsPanel) {
    return;
  }

  const renderComparison = () => {
    const firstPlanet = firstSelect.value;
    const secondPlanet = secondSelect.value;

    if (firstPlanet === secondPlanet) {
      resultsPanel.innerHTML = "<p>Please choose two different planets for a clearer comparison.</p>";
      return;
    }

    const first = planetData[firstPlanet];
    const second = planetData[secondPlanet];
    const metrics = [
      {
        label: "Diameter",
        key: "diameter",
        unit: "km",
        maximum: 139820
      },
      {
        label: "Average distance from Sun",
        key: "distance",
        unit: "million km",
        maximum: 4495.1
      },
      {
        label: "Known moons",
        key: "moons",
        unit: "",
        maximum: 274
      }
    ];

    const metricMarkup = metrics.map((metric) => {
      const firstValue = first[metric.key];
      const secondValue = second[metric.key];
      const firstWidth = getMetricWidth(firstValue, metric.maximum);
      const secondWidth = getMetricWidth(secondValue, metric.maximum);

      return `
        <div class="comparison-metric">
          <span class="metric-label">${metric.label}</span>
          <div class="metric-bars">
            ${createMetricBar(firstPlanet, firstValue, metric.unit, firstWidth)}
            ${createMetricBar(secondPlanet, secondValue, metric.unit, secondWidth)}
          </div>
        </div>
      `;
    }).join("");

    resultsPanel.innerHTML = `
      <h3>${firstPlanet} vs ${secondPlanet}</h3>
      <div class="comparison-grid">
        ${metricMarkup}
      </div>
    `;
  };

  firstSelect.addEventListener("change", renderComparison);
  secondSelect.addEventListener("change", renderComparison);
  compareButton.addEventListener("click", renderComparison);
  renderComparison();
}

// Metric bars keep tiny values visible while preserving relative scale.
function getMetricWidth(value, maximum) {
  const percentage = (value / maximum) * 100;
  return `${Math.max(percentage, 4).toFixed(2)}%`;
}

// Creates one visual row inside the comparison panel.
function createMetricBar(planetName, value, unit, width) {
  const formattedValue = value.toLocaleString(undefined, {
    maximumFractionDigits: 1
  });
  const label = unit ? `${formattedValue} ${unit}` : formattedValue;

  return `
    <div class="metric-bar-row">
      <strong>${planetName}</strong>
      <span class="bar-track" aria-hidden="true">
        <span class="bar-fill" style="--bar-width: ${width};"></span>
      </span>
      <span>${label}</span>
    </div>
  `;
}

// Quiz logic handles rendering, instant feedback, scoring, and reset.
function initializeQuiz() {
  const quizContainer = document.querySelector("#quiz-container");
  const scoreCounter = document.querySelector("#score-counter");
  const tryAgainButton = document.querySelector("#try-again");

  if (!quizContainer || !scoreCounter || !tryAgainButton) {
    return;
  }

  let score = 0;
  const answeredQuestions = new Set();

  const renderQuiz = () => {
    score = 0;
    answeredQuestions.clear();
    scoreCounter.textContent = `Score: ${score} / ${quizQuestions.length}`;

    quizContainer.innerHTML = quizQuestions.map((question, questionIndex) => {
      const optionsMarkup = question.options.map((option) => `
        <button
          class="quiz-option"
          type="button"
          data-question-index="${questionIndex}"
          data-option="${option}"
          aria-label="Answer question ${questionIndex + 1} with ${option}">
          ${option}
        </button>
      `).join("");

      return `
        <article class="question-card" aria-labelledby="question-${questionIndex}">
          <h3 id="question-${questionIndex}">${questionIndex + 1}. ${question.question}</h3>
          <div class="option-grid">
            ${optionsMarkup}
          </div>
          <p class="feedback" id="feedback-${questionIndex}" aria-live="polite"></p>
        </article>
      `;
    }).join("");

    quizContainer.querySelectorAll(".quiz-option").forEach((button) => {
      button.addEventListener("click", handleQuizAnswer);
    });
  };

  const handleQuizAnswer = (event) => {
    const selectedButton = event.currentTarget;
    const questionIndex = Number(selectedButton.dataset.questionIndex);
    const selectedOption = selectedButton.dataset.option;
    const question = quizQuestions[questionIndex];
    const feedback = document.querySelector(`#feedback-${questionIndex}`);
    const optionButtons = quizContainer.querySelectorAll(`[data-question-index="${questionIndex}"]`);

    if (answeredQuestions.has(questionIndex)) {
      return;
    }

    answeredQuestions.add(questionIndex);
    optionButtons.forEach((button) => {
      button.disabled = true;

      if (button.dataset.option === question.answer) {
        button.classList.add("correct");
      }
    });

    if (selectedOption === question.answer) {
      score += 1;
      selectedButton.classList.add("correct");
      feedback.textContent = "Correct. Mission knowledge confirmed.";
    } else {
      selectedButton.classList.add("wrong");
      feedback.textContent = `Wrong. The correct answer is ${question.answer}.`;
    }

    scoreCounter.textContent = `Score: ${score} / ${quizQuestions.length}`;
  };

  tryAgainButton.addEventListener("click", renderQuiz);
  renderQuiz();
}

// Fact generator picks a random item and avoids repeating the previous fact.
function initializeFactGenerator() {
  const factButton = document.querySelector("#fact-button");
  const factOutput = document.querySelector("#fact-output");

  if (!factButton || !factOutput) {
    return;
  }

  let lastFactIndex = -1;

  factButton.addEventListener("click", () => {
    let factIndex = Math.floor(Math.random() * spaceFacts.length);

    if (spaceFacts.length > 1) {
      while (factIndex === lastFactIndex) {
        factIndex = Math.floor(Math.random() * spaceFacts.length);
      }
    }

    lastFactIndex = factIndex;
    factOutput.textContent = spaceFacts[factIndex];
  });
}

// Glossary accordion toggles definitions with aria-expanded state.
function initializeGlossary() {
  const triggers = document.querySelectorAll(".accordion-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = document.querySelector(`#${panelId}`);
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      if (!panel) {
        return;
      }

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });
}
