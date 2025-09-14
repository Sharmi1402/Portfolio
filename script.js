window.onload = function() {
  // Highlight active menu dynamically
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });

  // Dark/Light Mode Toggle
  const body = document.body;
  const toggleBtn = document.createElement("button");
  toggleBtn.innerText = "🌙 Dark Mode";
  toggleBtn.classList.add("toggle-btn");
  document.querySelector("header").appendChild(toggleBtn);

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    toggleBtn.innerText = "☀️ Light Mode";
  }

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    toggleBtn.innerText = body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
  });

  // Typing Animation
  const roles = ["Software Engineer", "Web Developer", "Data Enthusiast"];
  let i = 0, j = 0, isDeleting = false;
  const typingElement = document.getElementById("typing");

  function typeEffect() {
    if (!typingElement) return;
    let currentText = roles[i];
    typingElement.textContent = isDeleting
      ? currentText.substring(0, j--)
      : currentText.substring(0, j++);
    if (!isDeleting && j === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
    } else if (isDeleting && j === 0) {
      isDeleting = false;
      i = (i + 1) % roles.length;
      setTimeout(typeEffect, 500);
    } else {
      setTimeout(typeEffect, 150);
    }
  }
  typeEffect();

  // Contact Form Validation
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.querySelector("input[type='text']").value.trim();
      const email = form.querySelector("input[type='email']").value.trim();
      const message = form.querySelector("textarea").value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.match(emailPattern)) {
        alert("Enter a valid email.");
        return;
      }
      alert("Message sent successfully!");
      form.reset();
    });
  }

  // Scroll Fade-in Animation
  const faders = document.querySelectorAll(".fade-in");
  const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    });
  }, appearOptions);
  faders.forEach(fader => appearOnScroll.observe(fader));

  // Make hero visible immediately
  document.querySelectorAll('.hero').forEach(el => el.classList.add('show'));
};
