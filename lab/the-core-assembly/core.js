(() => {
  const root = document.documentElement;
  const switcher = document.querySelector(".language-switch");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setLanguage(language) {
    const next = language === "en" ? "en" : "it";
    root.lang = next;
    document.querySelectorAll("[data-it][data-en]").forEach((element) => {
      const value = element.dataset[next];
      if (value !== undefined) element.innerHTML = value;
    });
    switcher.textContent = next === "it" ? "EN" : "IT";
    switcher.setAttribute("aria-label", next === "it" ? "Switch to English" : "Passa all'italiano");
    document.title = next === "it" ? "THE CORE — Marco Fabroni" : "THE CORE — Marco Fabroni";
  }

  switcher.addEventListener("click", () => {
    setLanguage(root.lang === "it" ? "en" : "it");
  });

  if (reducedMotion) {
    root.dataset.phase = "assembled";
  } else {
    window.setTimeout(() => {
      root.dataset.phase = "assembled";
    }, 2450);
  }
})();
