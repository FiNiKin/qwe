const ASSETS_BASE = (() => {
  const s = (document.currentScript || document.querySelector('script[src*="skript"]'))?.getAttribute?.('src') || '';
  return s.startsWith('../') ? '../' : './';
})();

const sections = document.querySelectorAll("section");
const dots = document.querySelectorAll(".page-indicator .dot");

const updateDots = () => {
  const sectionsWithId = Array.from(sections).filter(s => s.id);
  if (sectionsWithId.length === 0) return;

  let current = sectionsWithId[0].id;
  const marker = window.scrollY + window.innerHeight * 0.3;

  sectionsWithId.forEach(section => {
    if (marker >= section.offsetTop) current = section.id;
  });

  dots.forEach(dot => {
    dot.classList.remove("active");
    if (dot.getAttribute("href") === `#${current}`) {
      dot.classList.add("active");
    }
  });
};

window.addEventListener("scroll", updateDots);
window.addEventListener("load", updateDots);

const masks = document.querySelectorAll(".mask");
masks.forEach(mask => {
  const normalSrc = ASSETS_BASE + "assets/img/Mask.svg";
  const hoverSrc = ASSETS_BASE + "assets/img/Mask_2.svg";

  mask.addEventListener("mouseenter", () => {
    mask.setAttribute("src", hoverSrc);
  });

  mask.addEventListener("mouseleave", () => {
    mask.setAttribute("src", normalSrc);
  });
});
