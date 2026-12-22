// Preloader hide after page load
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 1900);
});

// Scroll Reveal Animation (smooth iOS feel)
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // ek baar animate hone ke baad ruk jaye
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

reveals.forEach((el) => observer.observe(el));
// Liquid glass subtle parallax on scroll
const navGlass = document.querySelector('.nav-glass');
const gloss = document.querySelector('.glass-gloss');
const droplets = document.querySelector('.glass-droplets');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (navGlass) {
    // content behind changes, refraction shifts slightly
    navGlass.style.background = `rgba(255, 255, 255, ${0.06 + Math.min(y / 3000, 0.05)})`;
  }
  if (gloss) {
    gloss.style.transform = `translateY(${Math.min(y / 60, 3)}px)`;
  }
  if (droplets) {
    droplets.style.transform = `translate(${Math.sin(y / 200) * 2}px, ${Math.cos(y / 200) * 1.5}px)`;
  }
});