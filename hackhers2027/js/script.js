const menu = document.querySelector("#site-menu-wrap");
const menuButton = document.querySelector("#menu-button");

function closeMenu() {
  menu.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menu.classList.toggle("is-open", !isOpen);
  menuButton.setAttribute("aria-expanded", String(!isOpen));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    menuButton.focus();
  }
});

document.querySelectorAll(".faq .question").forEach((question) => {
  question.addEventListener("click", () => {
    const item = question.closest("li");
    const shouldOpen = !item.classList.contains("active");

    document.querySelectorAll(".faq li").forEach((faqItem) => {
      faqItem.classList.remove("active");
      faqItem.querySelector(".question").setAttribute("aria-expanded", "false");
    });

    if (shouldOpen) {
      item.classList.add("active");
      question.setAttribute("aria-expanded", "true");
    }
  });
});
