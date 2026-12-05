"use strict";

// add revealing functionality of function

const allSection = document.querySelectorAll(".section");

const revealSection = function (entries, observer) {
    entries.forEach(entry => {


        if (!entry.isIntersecting) return;

        entry.target.classList.remove("section-hidden");

        observer.unobserve(entry.target);
    });
};

const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,
    threshold: 0,
});

allSection.forEach(section => {
    sectionObserver.observe(section);
    section.classList.add("section-hidden");
});


// fading animation to top bar
const nav = document.querySelector(".nav-links");
const siblingOfCurrentLink = document.querySelectorAll(".link");
const logo = document.querySelector(".nav-img");
const navButton = document.querySelector(".btn");


const toggleNavAnimation = function (e, opacity) {
    const currentLink = e.target.closest(".link");

    if (!currentLink) return;

    siblingOfCurrentLink.forEach(el => {
        if (el !== currentLink) {
            el.style.opacity = opacity;
        }
    });

    logo.style.opacity = opacity;
    navButton.style.opacity = opacity;
};

nav.addEventListener("mouseover", function (e) {
    toggleNavAnimation(e, 0.6);
});

nav.addEventListener("mouseout", function (e) {
    toggleNavAnimation(e, 1);
});