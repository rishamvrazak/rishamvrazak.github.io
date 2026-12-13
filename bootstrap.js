document.documentElement.classList.add("js");

const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
menu.addEventListener("click", () => {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
});

const reveal = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      reveal.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    menu.querySelectorAll("a").forEach(a =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section").forEach(s => spy.observe(s));

const form = document.getElementById("contact-form");
const statusText = document.getElementById("status");
if (window.emailjs) emailjs.init("ly_0E1WEvdkvAxJed");

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!window.emailjs) {
    statusText.textContent = "❌ Failed to send message!";
    return;
  }
  statusText.textContent = "Sending...";
  emailjs.send("service_1i797y5", "template_weotegh", {
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    message: document.getElementById("message").value
  }).then(() => {
    statusText.textContent = "✅ Message sent successfully!";
    form.reset();
  }).catch(err => {
    statusText.textContent = "❌ Failed to send message!";
    console.error(err);
  });
});
