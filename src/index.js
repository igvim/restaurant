import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

const homeButton = document.querySelector("#home");
const menuButton = document.querySelector("#menu");
const aboutButton = document.querySelector("#about");
const content = document.querySelector("#content");

homeButton.addEventListener("click", () => {
  content.innerHTML = "";
  loadHome(content);
});

menuButton.addEventListener("click", () => {
  content.innerHTML = "";
  loadMenu(content);
});

aboutButton.addEventListener("click", () => {
  content.innerHTML = "";
  loadAbout(content);
});
