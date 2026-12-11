const slides = [...document.querySelectorAll(".hero-slide")];
const heroImages = [...document.querySelectorAll(".hero-image")];
const dots = [...document.querySelectorAll(".dot")];
const heroRight = document.querySelector(".hero-right");
let active = 0;
let timer;

function showSlide(index) {
  active = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === active));
  heroImages.forEach((img, i) => img.classList.toggle("active", i === active));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === active));
  heroRight.classList.remove("slide-1", "slide-2", "slide-3");
  heroRight.classList.add(`slide-${active + 1}`);
}
function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(active + 1), 6000);
}
document.getElementById("prev").addEventListener("click", () => { showSlide(active - 1); restartTimer(); });
document.getElementById("next").addEventListener("click", () => { showSlide(active + 1); restartTimer(); });
dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartTimer(); }));
restartTimer();

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(opened));
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: opens the visitor's email app with the message filled in.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name");
  const email = form.get("email");
  const message = form.get("message");
  const subject = encodeURIComponent(`Website enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:info@example.com?subject=${subject}&body=${body}`;
});

// Experience Section - Animated Counters
const statNumbers = document.querySelectorAll(".stat strong[data-target]");
const statsSection = document.querySelector(".experience");

function animateCounter(element) {
    const target = Number(element.dataset.target);
    const duration = 1800;
    const startTime = performance.now();

    function updateCount(currentTime) {
        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        // Smooth animation
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentNumber = Math.floor(target * easedProgress);

        element.textContent = currentNumber.toLocaleString("en-IN");

        if (progress < 1) {
            requestAnimationFrame(updateCount);
        } else {
            element.textContent = target.toLocaleString("en-IN");
        }
    }

    requestAnimationFrame(updateCount);
}

// Start animation when Experience section becomes visible
if (statsSection && statNumbers.length) {

    statNumbers.forEach(number => {
        number.textContent = "0";
    });

    const statsObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                statNumbers.forEach(number => {
                    animateCounter(number);
                });

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.35
    });

    statsObserver.observe(statsSection);
}