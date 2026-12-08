const filterCategory = document.getElementById("filter-category");
const inStock = document.getElementById("in-stock");
const sortSelect = document.getElementById("sort-items")

const updateList = () => {
  let result = [...items];

  //Filtrering
  result = result.filter((item) => {
    const filtered =
      filterCategory.value === item.category || filterCategory.value === "All";
    const stocked = !inStock.checked || item.inStock;

    return filtered && stocked;
  });

  //Sortering
  if (sortSelect.value === "title-up") {
    result.sort((a, b) => a.name.localeCompare(b.name, "sv"))
  }
  else if (sortSelect.value === "title-down") {
    result.sort((a, b) => b.name.localeCompare(a.name, "sv"))
  }
  else if (sortSelect.value === "price-up") {
    result.sort((a,b) => a.price - b.price)
  }
  else if (sortSelect.value === "price-down") {
    result.sort((a,b) => b.price - a.price)
  }
  else if (sortSelect.value === "rating-up") {
    result.sort((a,b) => a.rating - b.rating)
  }
  else if (sortSelect.value === "rating-down") {
    result.sort((a,b) => b.rating - a.rating)
  }

  render(result);
};

filterCategory.addEventListener("change", updateList);
inStock.addEventListener("change", updateList);
sortSelect.addEventListener("change", updateList);

updateList();