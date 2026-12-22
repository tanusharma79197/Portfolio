// SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(function (element) {
    observer.observe(element);
});

// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(248, 246, 240, 0.94)";
        navbar.style.backdropFilter = "blur(12px)";
    } else {
        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "none";
    }
});

// SKILL ROW ANIMATION
const skillRows = document.querySelectorAll(".skill-row");

skillRows.forEach(function (row, index) {
    row.style.transitionDelay = (index * 0.08) + "s";
});