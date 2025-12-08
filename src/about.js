export const loadAbout = () => {
  const container = document.querySelector("#content");
  const about = document.createElement("p");
  about.textContent = "Julio's been around for a long time, ja feel";
  container.appendChild(about);
};
