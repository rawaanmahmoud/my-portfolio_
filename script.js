// ===== Typing Animation =====
const texts = ["Front-End Developer", "UI/UX Designer", "Freelancer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".tagline").textContent = letter;
    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 1000); // delay before next word
    } else {
        setTimeout(type, 150);
    }
})();

// ===== Scroll Down Button =====
document.getElementById("scrollBtn").addEventListener("click", function() {
    document.querySelector("#about").scrollIntoView({
        behavior: "smooth"
    });
});

// ===== Reveal on Scroll =====
const sections = document.querySelectorAll("section");

const revealSection = () => {
    const triggerBottom = window.innerHeight * 0.85;
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerBottom) {
            section.classList.add("active");
        }
    });
};

window.addEventListener("scroll", revealSection);
revealSection();

// ===== Hover Glow Effect for Project Cards =====
const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {
    card.addEventListener("mousemove", e => {
        const { offsetX, offsetY } = e;
        const width = card.offsetWidth;
        const height = card.offsetHeight;
        const moveX = (offsetX / width) * 20 - 10;
        const moveY = (offsetY / height) * 20 - 10;

        card.style.transform = `rotateX(${moveY}deg) rotateY(${moveX}deg) scale(1.05)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
});






