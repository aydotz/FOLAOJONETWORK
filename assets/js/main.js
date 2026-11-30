const navItems = [
  ["Home", "index.html"], ["About us", "about.html"], ["Programmes", "programmes.html"], ["Media", "media.html"], ["Contact", "contact.html"]
];
const currentPage = location.pathname.split("/").pop() || "index.html";
const header = document.querySelector("[data-site-header]");
const footer = document.querySelector("[data-site-footer]");

if (header) {
  header.innerHTML = `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="container header-inner"><a class="brand" href="index.html" aria-label="The Fola Ojo Network home"><span class="brand-mark">F<span>.</span></span><span class="brand-name">THE FOLA OJO<br><b>NETWORK</b></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation"><span></span><span></span></button><nav id="primary-nav" class="primary-nav" aria-label="Main navigation">${navItems.map(([label, url]) => `<a href="${url}"${currentPage === url ? ' aria-current="page" class="active"' : ""}>${label}</a>`).join("")}<a class="nav-cta" href="contact.html">Let’s connect <span>↗</span></a></nav></div></header>`;
  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".primary-nav");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  nav.addEventListener("click", e => {
    if (e.target.closest("a")) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      document.body.classList.remove("menu-open");
    }
  });
}

if (footer) {
  footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-top"><div><a class="brand brand-footer" href="index.html"><span class="brand-mark">F<span>.</span></span><span class="brand-name">THE FOLA OJO<br><b>NETWORK</b></span></a><p class="footer-motto">Inspiring purpose.<br>Transforming lives.</p></div><div class="footer-nav"><span class="eyebrow light">Explore</span>${navItems.map(([label, url]) => `<a href="${url}">${label}</a>`).join("")}</div><div class="footer-contact"><span class="eyebrow light">Get in touch</span><a href="tel:+2348109402836">+234 810 940 2836</a><a href="mailto:FOLASHADEOJO44@GMAIL.COM">FOLASHADEOJO44@GMAIL.COM</a><span>Ado-Ekiti, Ekiti State, Nigeria</span></div><div class="footer-follow"><span class="eyebrow light">Follow us</span><a href="https://www.instagram.com/thefolaojo__/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.facebook.com/folashade.precious.167" target="_blank" rel="noopener noreferrer">Facebook ↗</a><a href="https://www.tiktok.com/@thefolaojonetwork" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} The Fola Ojo Network</span><span>Faith · Purpose · People</span><a href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false">Back to top ↑</a></div></div></footer>`;
}

const form = document.querySelector(".contact-form");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  form.querySelector(".form-feedback").textContent = "This form does not transmit messages. Please contact us by phone or email.";
});

document.querySelectorAll(".founder-photo").forEach(image => {
  image.addEventListener("error", () => image.remove());
});
