export const loadHome = () => {
  const container = document.querySelector("#content");
  const restaurantName = document.createElement("p");
  restaurantName.textContent = "Julio's";
  const descriptor = document.createElement("p");
  descriptor.textContent = "Come get ya stuff";
  container.appendChild(restaurantName);
  container.appendChild(descriptor);
};
