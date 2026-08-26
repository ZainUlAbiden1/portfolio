const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const navSections = [...document.querySelectorAll("main section[id]")];
const navLinkFor = new Map(
  [...document.querySelectorAll(".nav-links a")].map(a => [a.getAttribute("href").slice(1), a])
);

function syncActiveLink() {
  const offset = (document.querySelector(".site-header")?.offsetHeight || 0) + 40;
  let current = "";
  navSections.forEach(section => {
    if (section.getBoundingClientRect().top - offset <= 0) current = section.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = navSections[navSections.length - 1]?.id ?? current;
  }
  navLinkFor.forEach((link, id) => link.classList.toggle("active", id === current));
}

let navTicking = false;
window.addEventListener("scroll", () => {
  if (navTicking) return;
  navTicking = true;
  requestAnimationFrame(() => { syncActiveLink(); navTicking = false; });
}, { passive: true });
window.addEventListener("resize", syncActiveLink);
syncActiveLink();
