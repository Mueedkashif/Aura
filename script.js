
// AURA WEBSITE JAVASCRIPT

// 1. Mouse Aura Effect
const mouseAura = document.createElement("div");

mouseAura.className = "mouse-aura";
document.body.appendChild(mouseAura);

document.addEventListener("mousemove", (e) => {
    mouseAura.style.left = e.clientX + "px";
    mouseAura.style.top = e.clientY + "px";
});

// 2. Scroll Reveal Animation
const sections = document.querySelectorAll(".section");

sections.forEach(section => {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});

// 3. Dynamic Footer Year
const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} AURA. All Rights Reserved.`;
}

// 4. Console Welcome
console.log("Welcome to AURA - Beyond What Eyes Can See.");
