const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const source = new URLSearchParams(window.location.search).get("from");
if (source === "commerce") {
  const backLink = document.querySelector(".back-link");
  const wordmark = document.querySelector(".project-header .wordmark");
  if (backLink) {
    backLink.href = "../commerce/index.html#work";
    backLink.innerHTML = '<span aria-hidden="true">←</span> Commerce AI projects';
  }
  if (wordmark) {
    wordmark.href = "../commerce/index.html";
    wordmark.innerHTML = '최세훈 <span>/ Commerce AI Portfolio</span>';
  }
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelector(".floating-top")?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reducedMotion.matches ? "auto" : "smooth",
  });
});
