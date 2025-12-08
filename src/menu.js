export const loadMenu = (container) => {
  const menuList = document.createElement("ul");
  container.appendChild(menuList);
  const menuItems = [
    "Rigatoni alla Vodka",
    "Pepperoni Pizza",
    "Hoagie",
    "Brie Cheese",
    "Aroncini (?)",
    "Parmesan",
    "Brick Chicken",
    "Affogato",
  ];
  menuItems.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    menuList.appendChild(listItem);
  });
};
