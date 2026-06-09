const scenes = Array.from(document.querySelectorAll(".scene"));
const dots = Array.from(document.querySelectorAll(".step-dot"));
const prevButton = document.querySelector("#prevStep");
const nextButton = document.querySelector("#nextStep");
const playButton = document.querySelector("#togglePlay");
const cursorLight = document.querySelector(".cursor-light");

let currentStep = 0;
let isPlaying = true;
let playTimer = window.setInterval(nextStep, 6200);

function setStep(step) {
  currentStep = (step + scenes.length) % scenes.length;

  scenes.forEach((scene, index) => {
    const isActive = index === currentStep;
    scene.classList.toggle("is-active", isActive);
    scene.setAttribute("aria-hidden", String(!isActive));
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentStep);
  });
}

function nextStep() {
  setStep(currentStep + 1);
}

function prevStep() {
  setStep(currentStep - 1);
}

function restartAutoplay() {
  window.clearInterval(playTimer);
  if (isPlaying) {
    playTimer = window.setInterval(nextStep, 6200);
  }
}

function setPlaying(value) {
  isPlaying = value;
  playButton.textContent = isPlaying ? "暂停" : "播放";
  restartAutoplay();
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    setStep(Number(dot.dataset.go));
    restartAutoplay();
  });
});

prevButton.addEventListener("click", () => {
  prevStep();
  restartAutoplay();
});

nextButton.addEventListener("click", () => {
  nextStep();
  restartAutoplay();
});

playButton.addEventListener("click", () => {
  setPlaying(!isPlaying);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    nextStep();
    restartAutoplay();
  }

  if (event.key === "ArrowLeft") {
    prevStep();
    restartAutoplay();
  }

  if (event.key === " ") {
    event.preventDefault();
    setPlaying(!isPlaying);
  }
});

document.addEventListener("pointermove", (event) => {
  cursorLight.style.opacity = "1";
  cursorLight.style.left = `${event.clientX}px`;
  cursorLight.style.top = `${event.clientY}px`;
});

document.addEventListener("pointerleave", () => {
  cursorLight.style.opacity = "0";
});

function highlightLinked(link, active) {
  if (!link) return;

  document.querySelectorAll(`[data-link="${link}"]`).forEach((node) => {
    if (node.classList.contains("map-line")) {
      node.classList.toggle("is-focus", active);
    } else if (node.classList.contains("tree-branch")) {
      node.classList.toggle("is-focus", active);
    } else if (node.classList.contains("file-row")) {
      node.classList.toggle("is-focus", active);
    } else {
      node.classList.toggle("is-focus", active);
    }
  });
}

document.querySelectorAll("[data-link]").forEach((node) => {
  node.addEventListener("mouseenter", () => highlightLinked(node.dataset.link, true));
  node.addEventListener("mouseleave", () => highlightLinked(node.dataset.link, false));
  node.addEventListener("focus", () => highlightLinked(node.dataset.link, true));
  node.addEventListener("blur", () => highlightLinked(node.dataset.link, false));

  node.addEventListener("click", () => {
    node.classList.remove("is-pulse");
    void node.offsetWidth;
    node.classList.add("is-pulse");
  });
});

document.querySelectorAll(".skill-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    card.classList.remove("is-pulse");
    void card.offsetWidth;
    card.classList.add("is-pulse");

    if (index === 0) {
      window.setTimeout(() => {
        setStep(1);
        restartAutoplay();
      }, 260);
    }
  });
});

document.querySelectorAll(".open-skill-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    window.setTimeout(() => {
      setStep(4);
      restartAutoplay();
    }, 180);
  });
});
