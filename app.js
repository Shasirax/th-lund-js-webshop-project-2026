const cardContainer = document.querySelector("#card-container");
const filterCategory = document.getElementById("filter-category");
const inStock = document.getElementById("in-stock");
const sortSelect = document.getElementById("sort-items");
const searchInput = document.getElementById("search-input");
const cartBtnEl = document.getElementById("cart-btn");
const cartCountEl = document.getElementById("cart-count");
const cartSidebarEl = document.getElementById("cart-sidebar");
const cartItemsEl = document.getElementById("cart-items");
const cartSummaryEl = document.getElementById("cart-summary");
const cartOrderBtn = document.getElementById("cart-order-btn");
const closeCart = document.getElementById("close-cart");
const cartOverlay = document.getElementById("cart-overlay");
const orderPopup = document.querySelector(".order-popup");
const productsFoundEl = document.getElementById("products-found");
const errorMessageFoundEl = document.getElementById("error-message-found");
const loaderEl = document.getElementById("loader");
const orderFailedPopup = document.querySelector(".order-failed-popup")

let allProducts = [];

const getData = async (url) => {
  loaderEl.classList.remove("modal-hidden");
  
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    
    return data.products;
    
  } catch (e) {
    console.error(e);
  } finally {
    loaderEl.classList.add("modal-hidden");
  }
};

const pairButtons = (buttonList) => {
  buttonList.forEach((button) => {
    button.addEventListener("click", (event) => {
      let id = event.target.value;
      let modal = Array.from(document.querySelectorAll(".modal-overlay")).find(
        (modal) => modal.accessKey === id,
      );
      modal.classList.toggle("modal-hidden");
    });
  });
};

const renderItems = (list) => {
  try {
    cardContainer.replaceChildren();
    list.forEach((product) => {
      let card = document.createElement("div");
      let inStock = product.stock > 0;

      /*
            ternary operator:
            condition ? ifTrue : ifFalse
            exempel:
    
            inStock = true
            inStock ? console.log("True :)") : console.log("False :(")
            
            koden ovan hade loggat "True :)"
    
            ternary operators returnar värdet utan ett return statement;
    
            let message = inStock ? "True :)" : "False :("
            
            "console.log(message)" hade loggat "True :)"
            */
      card.innerHTML = `
                <div class="small-card">
                    <img class="small-card-image" src="${product.thumbnail}" alt="Product image">
                    <div class="small-card-content">
                        <h3 class="small-card-title">${product.title}</h3>
                        <p class="small-card-price">${product.price}$</p>
                        <P class="small-card-stock">In stock: ${inStock ? "✅" : "❌"}</p>
                        <div class="small-card-button-container">
                            <button class="small-card-button card-button" value=${product.id}>View details</button>
                            <button class="small-cart-button card-button" onclick="addToCart(${product.id})">Add To Cart</button>
                        </div>
                    </div>
                </div>
    
                <div class="modal-overlay modal-hidden" accessKey=${product.id}>
                    <div class="large-card">
                        <button class="modal-close" value=${product.id}>&times;</button>
                        <img class="large-card-image" src="${product.thumbnail}" alt="Product image">
                        <div class="large-card-content">
                            <h2 class="large-card-title">${product.title}</h2>
                            <p class="large-card-brand">${product.brand !== undefined ? product.brand : "Unbranded"}</p>
                            <p class="large-card-description">${product.description}</p>
                            <p class="large-card-price">${product.price}$</p>
                            <p class="large-card-stock">Stock: ${product.stock}</p>
                            <p class="large-card-rating">Rating: ${product.rating}</p>
                            <p class="large-card-sku">SKU: ${product.sku}</p>
                            <button class="large-card-order card-button ${inStock ? "" : "disabled"}" value=${product.id} onclick="addToCart(${product.id})">Add To Cart</button>
                        </div>
                    </div>
                </div>`;
      cardContainer.appendChild(card);
    });

    const buttonsSmall = document.querySelectorAll(".small-card-button");
    const buttonsModal = document.querySelectorAll(".modal-close");
    pairButtons(buttonsSmall);
    pairButtons(buttonsModal);
  } catch (error) {
    console.error(error);
  }
};

const updateProducts = () => {
  let result = [...allProducts];

  //Filter
  result = result.filter((item) => {
    const filtered =
      filterCategory.value === item.category || filterCategory.value === "all";
    const stocked = !inStock.checked || item.stock;

    return filtered && stocked;
  });

  //Sort
  switch (sortSelect.value) {
    case "title-up":
      result.sort((a, b) => a.title.localeCompare(b.title, "sv"));
      break;
    case "title-down":
      result.sort((a, b) => b.title.localeCompare(a.title, "sv"));
      break;
    case "price-up":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-down":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating-up":
      result.sort((a, b) => a.rating - b.rating);
      break;
    case "rating-down":
      result.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  //Search
  const searchFilter = searchInput.value.toLowerCase().trim();

  result = result.filter((item) => {
    const matches = item.title.toLowerCase().includes(searchFilter);
    return matches;
  });

  foundAmount(result);

  renderItems(result);
};

const foundAmount = (result) => {
  if (result.length > 0) {
    productsFoundEl.textContent = `Products found: ${result.length}`;
  } else {
    productsFoundEl.textContent = `No products found`;
  }
}

let cartItems = [];

const renderCart = () => {
  cartItemsEl.innerHTML = "";
  cartCountEl.innerHTML = "";
  cartSummaryEl.innerHTML = "";
  let cartQuantity = 0;
  let cartTotal = 0;
  try {
    cartItems.forEach((item) => {
      item.totalPrice = item.price * item.quantity;
      cartTotal += Number(item.totalPrice);
      cartQuantity += item.quantity;
      const card = document.createElement("div");
      card.classList.add("cartItem");
      card.innerHTML = `
				<img class="item-cart-image" alt="Picture of ${item.title}" src="${item.thumbnail}">
        <div class="cart-title">
        	<p class="item-title">${item.title}</p> <!-- Upper row -->
        </div>
        <div class="cart-under">
	        <p class="item-price">Price: ${item.price}</p> <!-- Under price, to the left -->
	        <p class="item-total-price">Item total: ${item.totalPrice.toFixed(2)}</p> <!-- Lower row, to the left -->
        </div>
        <div class="cart-quantity-control">
        	<button class="item-minus-button" data-id="${item.id}" type="button">-</button>
        	<span class="item-quantity">${item.quantity}</span> <!-- Quantity -->
        	<button class="item-plus-button" data-id="${item.id}" type="button">+</button>
	        <button class="item-trash-button" data-id="${item.id}" type="button">🗑️</button>
				</div>`;
      cartItemsEl.appendChild(card);
    });
    cartSummaryEl.textContent = `Cart total: ${cartTotal.toFixed(2)}`;
    cartCountEl.textContent = cartQuantity;
  } catch (e) {
    console.error(e);
  }
};

const showStockError = (title) => {
  alert(`"${title}" is out of stock.`);
};

const addToCart = (id) => {
  try {
    const foundItem = cartItems.find((item) => item.id === id);

    if (foundItem) {
      if (foundItem.quantity >= foundItem.stock) {
        showStockError(foundItem.title);
        return;
      }

      foundItem.quantity++;
    } else {
      const item = allProducts.find((e) => e.id === id);
      const cartItem = {
        id: item.id,
        price: item.price,
        title: item.title,
        quantity: 1,
        thumbnail: item.thumbnail,
        stock: item.stock,
      };
      cartItems.push(cartItem);
    }
  } catch (e) {
    console.error(e);
  } finally {
    renderCart();
    syncLocalstorage("set");
  }
};

const orderAlert = () => {
  if(cartItems.length < 1) {
    orderFailedPopup.classList.add("is-visible")
      setTimeout(() => {
    orderFailedPopup.classList.remove("is-visible");
  }, 4000);
  return
    }
  orderPopup.classList.add("is-visible");
  cartItems.length = 0
  syncLocalstorage("set")
  renderCart()
  setTimeout(() => {
    orderPopup.classList.remove("is-visible");
  }, 4000);
  
};

const syncLocalstorage = (mode) => {
  switch (mode) {
    case "get":
      let loadedCartData = localStorage.getItem("cart");
      const parsedCart = loadedCartData ? JSON.parse(loadedCartData) : [];

      cartItems = Array.isArray(parsedCart) ? parsedCart : [];
      break;
    case "set":
      localStorage.setItem("cart", JSON.stringify(cartItems));
      break;
    default:
      break;
  }
};

window.addEventListener("load", async () => {
  try {
    syncLocalstorage("get");
    renderCart();
    allProducts = await getData("https://dummyjson.com/products");
    foundAmount(allProducts);
    renderItems(allProducts);
    updateProducts();
  } catch (e) {
    console.error(e);
  }
});

filterCategory.addEventListener("change", updateProducts);
inStock.addEventListener("change", updateProducts);
sortSelect.addEventListener("change", updateProducts);
searchInput.addEventListener("input", updateProducts);

// Öppna varukorgen med eventlistener på cartToggle, lägg till klassen "active" på cartSection och cartOverlay
cartBtnEl.addEventListener("click", () => {
  cartSidebarEl.classList.toggle("modal-hidden");
  cartOverlay.classList.toggle("modal-hidden");
});
// Stäng varukorgen med eventlistener på closeCart, ta bort klassen "active" på cartSection och cartOverlay
closeCart.addEventListener("click", () => {
  cartSidebarEl.classList.toggle("modal-hidden");
  cartOverlay.classList.toggle("modal-hidden");
});
// Stäng genom att klicka utanför  med eventlistener på cartOverlay, ta bort klassen "active" på cartSection och cartOverlay
cartOverlay.addEventListener("click", () => {
  cartSidebarEl.classList.toggle("modal-hidden");
  cartOverlay.classList.toggle("modal-hidden");
});

cartItemsEl.addEventListener("click", (event) => {
  const itemId = Number(event.target.dataset.id);

  if (
    !event.target.classList.contains("item-plus-button") &&
    !event.target.classList.contains("item-minus-button") &&
    !event.target.classList.contains("item-trash-button")
  ) {
    return;
  }

  const item = cartItems.find((item) => item.id === itemId);

  if (event.target.classList.contains("item-minus-button")) {
    item.quantity--;

    if (item.quantity <= 0) {
      cartItems.splice(cartItems.indexOf(item), 1);
    }
  } else if (event.target.classList.contains("item-plus-button")) {
    if (item.quantity >= item.stock) {
      showStockError(item.title);
      return;
    }

    item.quantity++;
  } else if (event.target.classList.contains("item-trash-button")) {
    cartItems.splice(cartItems.indexOf(item), 1);
  }

  renderCart();
  syncLocalstorage("set");
});

// Mörkt läge: växla klassen "dark" på <html> och spara valet i localStorage
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
}

themeBtn.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
