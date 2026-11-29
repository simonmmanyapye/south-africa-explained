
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
