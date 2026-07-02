import "./styles.css";

import loadHome from "./pages/home";
import loadMenu from "./pages/menu";
import loadContact from "./pages/contact";

function clearContent() {
  const content = document.getElementById("content");
  content.innerHTML = "";
}

function loadPage(pageFunction) {
  clearContent();
  pageFunction();
}

document.addEventListener("DOMContentLoaded", () => {
  loadHome();

  document
    .getElementById("home-btn")
    .addEventListener("click", () => loadPage(loadHome));

  document
    .getElementById("menu-btn")
    .addEventListener("click", () => loadPage(loadMenu));

  document
    .getElementById("contact-btn")
    .addEventListener("click", () => loadPage(loadContact));
});