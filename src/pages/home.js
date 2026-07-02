export default function loadHome() {
  const content = document.getElementById("content");

  const home = document.createElement("div");
  home.classList.add("home");

  const title = document.createElement("h1");
  title.textContent = "La Bella Pasta";

  const description = document.createElement("p");
  description.textContent =
    "Authentic Italian cuisine prepared with fresh ingredients every day.";

  home.append(title, description);

  content.appendChild(home);
}