const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(section => {
    const windowHeight = window.innerHeight;
    const elementTop = section.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      section.classList.add("opacity-100", "translate-y-0");
    }
  });
}

reveals.forEach(el => {
  el.classList.add("opacity-0", "translate-y-10", "transition", "duration-700");
});

window.addEventListener("scroll", revealOnScroll);
