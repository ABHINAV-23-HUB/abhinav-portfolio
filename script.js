
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// Dynamic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// Active navigation
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          const active =
            link.getAttribute("href") === "#" + entry.target.id;

          link.classList.toggle("active", active);
        });
      }
    });
  },
  { rootMargin: "-25% 0px -65% 0px" }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});

// Premium mouse-following 3D tilt
const tiltCards = document.querySelectorAll(
  ".project-card, .service-card, .skill-card, " +
  ".education-card, .timeline-card, .certificate-item"
);

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  tiltCards.forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 12;
      const rotateX = (0.5 - y) * 12;

      card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
}

// 3D profile image movement
const profileFrame = document.querySelector(".image-frame");

if (
  profileFrame &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  profileFrame.addEventListener("mousemove", event => {
    const rect = profileFrame.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    profileFrame.style.transform =
      `perspective(900px) rotateY(${(x - .5) * 15}deg) rotateX(${(.5 - y) * 15}deg)`;
  });

  profileFrame.addEventListener("mouseleave", () => {
    profileFrame.style.transform =
      "perspective(900px) rotateY(0) rotateX(0)";
  });
}
