const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => revealObserver.observe(item));

const typingText = document.getElementById("typing-text");
const phrases = [
  "Student of Computer Programming",
  "Builder of Real Ideas",
  "Frontend and Backend Learner",
  "Musician and Songwriter"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function animateTyping() {
  if (!typingText) {
    return;
  }

  const current = phrases[phraseIndex];
  typingText.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex += 1;
    setTimeout(animateTyping, 70);
    return;
  }

  if (!deleting && charIndex === current.length) {
    deleting = true;
    setTimeout(animateTyping, 1300);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(animateTyping, 40);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  setTimeout(animateTyping, 250);
}

animateTyping();

const interactiveCards = document.querySelectorAll(".interactive-card");

interactiveCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 920) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = ((y / rect.height) - 0.5) * -8;

    card.style.transform =
      "perspective(1000px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-6px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

const magneticButtons = document.querySelectorAll(".magnetic");

magneticButtons.forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    button.style.transform = "translate(" + (x * 0.08) + "px, " + (y * 0.12) + "px)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});
