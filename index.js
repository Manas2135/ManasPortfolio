// EmailJS (public key is safe to expose, restrict the domain in your EmailJS dashboard)
if (window.emailjs) emailjs.init("-nl6NdE5lpu3f4hKu");

function sendEmail() {
  const btn = document.getElementById("submitBtn");
  const status = document.getElementById("formStatus");
  const params = {
    from_name: document.getElementById("fname").value.trim(),
    reply_to: document.getElementById("femail").value.trim(),
    subject: document.getElementById("fsubject").value.trim(),
    message: document.getElementById("fmsg").value.trim(),
  };

  if (!params.from_name || !params.reply_to || !params.message) {
    status.textContent = "Please fill in all required fields.";
    status.className = "form-status err";
    return;
  }

  btn.disabled = true;
  btn.textContent = "Sending...";
  status.textContent = "";

  emailjs
    .send("service_vvcjdy5", "template_627c21o", params)
    .then(() => {
      status.textContent = "Message sent successfully!";
      status.className = "form-status ok";
      ["fname", "femail", "fsubject", "fmsg"].forEach(
        (id) => (document.getElementById(id).value = ""),
      );
    })
    .catch(() => {
      status.textContent = "Failed to send. Please email directly.";
      status.className = "form-status err";
    })
    .finally(() => {
      btn.textContent = "Send Message";
      btn.disabled = false;
    });
}

// Navbar background on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () =>
  navbar.classList.toggle("scrolled", window.scrollY > 40),
);

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  }),
);

// Scroll reveal
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        reveal.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

// Active nav link
const links = [...navLinks.querySelectorAll("a")];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) =>
          l.classList.toggle(
            "active",
            l.getAttribute("href") === "#" + e.target.id,
          ),
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
