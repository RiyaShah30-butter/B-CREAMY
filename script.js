const menuOpenButton = document.querySelector
("#menu-open-button"); // Corrected selector
const menuCloseButton = document.querySelector
("#menu-close-button"); // You should add this too

menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});