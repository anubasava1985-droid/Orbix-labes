/*==========================================
        ORBIX LABES - SCRIPT.JS
==========================================*/
"use strict";

/*==========================
      Element Selection
===========================*/
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelectorAll(".sidebar nav a");
const sections = document.querySelectorAll("section");
const revealElements = document.querySelectorAll(".glass,.glass-card,.developer-card,.project-card,.setting-card");
const themeButtons = document.querySelectorAll(".theme-btn");

/*==========================
      Mobile Sidebar
===========================*/
menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    const icon = menuBtn.querySelector("i");
    if (sidebar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

/*==========================
 Close Sidebar On Link Click
===========================*/
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("active");
        const icon = menuBtn.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

/*==========================
 Smooth Button Scrolling
===========================*/
const exploreBtn = document.querySelector(".primary");
if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    });
}

const learnBtn = document.querySelector(".secondary");
if (learnBtn) {
    learnBtn.addEventListener("click", () => {
        document.getElementById("about").scrollIntoView({ behavior: "smooth" });
    });
}

/*==========================
    Active Navigation Link
===========================*/
const activateNav = () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
};

window.addEventListener("scroll", activateNav);

/*==========================
      Scroll Reveal
===========================*/
const revealOnScroll = () => {
    revealElements.forEach(element => {
        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;
        if (revealTop < windowHeight - revealPoint) {
            element.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);

/*==========================
    Initial Load Effects
===========================*/
window.addEventListener("load", () => {
    activateNav();
    revealOnScroll();
});

/*==========================
     Header Fade Animation
===========================*/
const hero = document.querySelector(".hero");
window.addEventListener("scroll", () => {
    if (!hero) return;
    const value = window.scrollY;
    hero.style.opacity = Math.max(1 - value / 700, 0);
});

/*==========================
      Theme Functions
===========================*/
const body = document.body;

function setTheme(theme) {
    if (theme === "light") {
        body.classList.add("light");
    } else {
        body.classList.remove("light");
    }
    localStorage.setItem("orbix-theme", theme);
    updateThemeButtons(theme);
}

function updateThemeButtons(theme) {
    themeButtons.forEach(btn => {
        btn.classList.remove("active");
    });
    if (theme === "light") {
        themeButtons[1].classList.add("active");
    } else {
        themeButtons[0].classList.add("active");
    }
}

const savedTheme = localStorage.getItem("orbix-theme");
if (savedTheme) {
    setTheme(savedTheme);
} else {
    setTheme("dark");
}

themeButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        if (index === 0) {
            setTheme("dark");
        } else if (index === 1) {
            setTheme("light");
        } else {
            const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
            setTheme(prefersLight ? "light" : "dark");
        }
    });
});

window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    const selected = localStorage.getItem("orbix-theme");
    if (selected === "system") {
        setTheme(e.matches ? "light" : "dark");
    }
});

/*==========================
      Card Hover Effect
===========================*/
const cards = document.querySelectorAll(".glass-card,.developer-card,.project-card,.setting-card");

cards.forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.background = `
        radial-gradient(
            circle at ${x}px ${y}px,
            rgba(56,189,248,.18),
            rgba(255,255,255,.05) 65%
        )`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.background = "rgba(255,255,255,.05)";
    });
});

/*==========================
      Console Message
===========================*/
console.clear();
console.log("%cORBIX LABES", "font-size:32px;font-weight:bold;color:#38bdf8;");
console.log("%cWhere Innovation Shapes the Future.", "font-size:14px;color:#ffffff;");
console.log("%cBuilt with HTML, CSS & JavaScript.", "color:#06b6d4;");

/*==========================
      Footer Year
===========================*/
const yearElement = document.querySelector(".copyright");
if (yearElement) {
    const year = new Date().getFullYear();
    yearElement.innerHTML = `© ${year} Orbix Labes. All Rights Reserved.`;
}

/*==========================
      Initialize
===========================*/
document.addEventListener("DOMContentLoaded", () => {
    activateNav();
    revealOnScroll();
});

console.log("Orbix Labes initialized successfully.");
