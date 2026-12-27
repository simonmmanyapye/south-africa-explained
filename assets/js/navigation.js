
// ========================================
// WEBSITE HEADER SCROLL BEHAVIOUR
// ========================================

const siteHeader = document.querySelector(".site-header");

let previousScrollPosition = window.scrollY;

window.addEventListener("scroll", () => {

    const currentScrollPosition = window.scrollY;

    // Always show navigation at the top of the page
    if (currentScrollPosition <= 100) {
        siteHeader.classList.remove("header-hidden");
    }

    // Hide navigation when scrolling down
    else if (currentScrollPosition > previousScrollPosition) {
        siteHeader.classList.add("header-hidden");
    }

    // Show navigation when scrolling up
    else if (currentScrollPosition < previousScrollPosition) {
        siteHeader.classList.remove("header-hidden");
    }

    previousScrollPosition = currentScrollPosition;

}, { passive: true });


// ========================================
// MOBILE SLIDE-OUT NAVIGATION
// ========================================

const menuToggle = document.querySelector(".mobile-menu-toggle");
const menuClose = document.querySelector(".mobile-menu-close");
const mobileNav = document.querySelector(".mobile-nav");
const menuOverlay = document.querySelector(".mobile-menu-overlay");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-list a");


// Open mobile menu
function openMobileMenu() {

    document.body.classList.add("mobile-menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");

    mobileNav.setAttribute("aria-hidden", "false");

    menuClose.focus();

}


// Close mobile menu
function closeMobileMenu() {

    document.body.classList.remove("mobile-menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    mobileNav.setAttribute("aria-hidden", "true");

    menuToggle.focus();

}


// Hamburger button
menuToggle.addEventListener("click", () => {

    const menuIsOpen = document.body.classList.contains("mobile-menu-open");

    if (menuIsOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }

});


// Close button
menuClose.addEventListener("click", closeMobileMenu);


// Close when clicking the dark overlay
menuOverlay.addEventListener("click", closeMobileMenu);


// Close after selecting a navigation link
mobileNavLinks.forEach(link => {

    link.addEventListener("click", () => {
        closeMobileMenu();
    });

});


// Close menu using Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        document.body.classList.contains("mobile-menu-open")) {

        closeMobileMenu();

    }

});
