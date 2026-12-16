const posterItems = document.querySelector(".poster-items");
const chair = posterItems.querySelector(".chair");

chair.addEventListener("click", () => {
  posterItems.classList.add("cue-dismissed");
  const isHandVisible = posterItems.classList.toggle("hand-visible");
  chair.setAttribute("aria-pressed", String(isHandVisible));
});
