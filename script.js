const ctaButton = document.querySelector(".hero__cta");
const projectSection = document.querySelector("#projetos");

if (ctaButton && projectSection) {
  ctaButton.addEventListener("click", (event) => {
    event.preventDefault();
    projectSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
