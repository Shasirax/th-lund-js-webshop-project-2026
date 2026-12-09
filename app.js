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
	switch (sortSelect.value) {
		case "title-up":
			result.sort((a, b) => a.name.localeCompare(b.name, "sv"))
			break;
		case "title-down":
			result.sort((a, b) => b.name.localeCompare(a.name, "sv"))
			break;
		case "price-up":
			result.sort((a, b) => a.price - b.price)
			break;
		case "price-down":
			result.sort((a, b) => b.price - a.price)
			break;
		case "rating-up":
			result.sort((a, b) => a.rating - b.rating)
			break;
		case "rating-down":
			result.sort((a, b) => b.rating - a.rating)
			break;
		default:
			break;
	}
	
	render(result);
};

const cartItems = [];

const cartBtnEl = document.getElementById("cart-btn");
const cartCountEl = document.getElementById("cart-count");
const cartSidebarEl = document.getElementById("cart-sidebar");
const cartItemsEl = document.getElementById("cart-items");
const cartSummaryEl = document.getElementById("cart-summary");
const cartOrderBtn = document.getElementById("cart-order-btn");
const cartItemQuantityEl = document.getElementById("cart-item-quantity");

const renderCart = () => {
	cartItemsEl.innerHTML = "";
	cartCountEl.innerHTML = "";
	cartSummaryEl.innerHTML = "";
	let cartQuantity = 0;
	let cartTotal= 0;
	try {
		cartItems.forEach((item) => {
			item.totalPrice = item.price * item.quantity;
			cartTotal += item.totalPrice;
			cartQuantity += item.quantity;
			const card = document.createElement("div");
			card.classList.add("cartItem");
			card.innerHTML = `
				<img class="item-cart-image" alt="Picture of ${item.title}" src="${item.thumbnail}"></img>
        <div class="cart-title">
        	<p class="item-title">${item.title}</p> //Upper row
        </div>
        <div class="cart-under">
	        <p class="item-price">${item.price}</p> //Under price, to the left
	        <p class="item-total-price">${item.totalPrice}</p> //Lower row, to the left
        </div>
        <div class="cart-quantity-control">
        	<input
        	id="cart-item-quantity"
        	type="number"
        	class="quantity-input"
        	onchange="updateCartItem(${item.id})"
        	value="${item.quantity}"
        	min="0"
        	max="${item.stock}"/>
        	
	        <button class="item-trash-button">🗑️</button>
				</div>`;
			cartItemsEl.appendChild(card);
		})
		cartSummaryEl.textContent = cartTotal;
		cartCountEl.textContent = cartQuantity;
	} catch (e){
		console.error(e);
	}
}

const addToCart = (id) => {
	try {
		const item = arrayOfAllThing.find(e => e.id === id);
		const foundItemIndex = cartItems.indexOf(cartItems.find(item => item.id === id));
		
		if (foundItemIndex >= 0) {
			cartItems[foundItemIndex].quantity++;
		} else {
			const cartItem= {
				id: item.id,
				price: item.price,
				name: item.title,
				quantity: 1,
				thumbnail: item.thumbnail,
				stock: item.stock
			}
			cartItems.push(cartItem);
		}
		
	} catch (e) {
		console.error(e);
	}
}

const updateCartItem = (id, quantity) => {
	const item = cartItems
}

cartItemQuantityEl.addEventListener("change", (event) => {
	event.target
});


filterCategory.addEventListener("change", updateList);
inStock.addEventListener("change", updateList);
sortSelect.addEventListener("change", updateList);

updateList();