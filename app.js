const cardContainer = document.querySelector("#card-container")
const filterCategory = document.getElementById("filter-category");
const inStock = document.getElementById("in-stock");
const sortSelect = document.getElementById("sort-items")
const cartBtnEl = document.getElementById("cart-btn");
const cartCountEl = document.getElementById("cart-count");
const cartSidebarEl = document.getElementById("cart-sidebar");
const cartItemsEl = document.getElementById("cart-items");
const cartSummaryEl = document.getElementById("cart-summary");
const cartOrderBtn = document.getElementById("cart-order-btn");

const getData = async (url) => {
	try {
		const response = await fetch(url);
		
		if (!response.ok) {
			throw new Error(`${response.status}: ${response.statusText}`);
		}
		
		const data = await response.json();
		return data;
		
	} catch (e) {
		console.error(e);
	}
}

const products = [
    {
        id: 1,
        title: "Wireless Headphones",
        brand: "SoundPro",
        description: "Premium wireless headphones with active noise cancellation,  Bluetooth 5.3, a comfortable over-ear design and up to 30 hours of battery life.",
        price: 89.99,
        stock: 15,
        review: 4.5,
        sku: "SP-HEAD-001",
        thumbnail: "https://placehold.co/600x400?text=Headphones",
        tags: ["Electronics", "Audio", "Popular"]
    },
    {
        id: 2,
        title: "Mechanical Keyboard",
        brand: "KeyMaster",
        description: "Mechanical keyboard featuring tactile switches, customizable RGB lighting, a durable aluminum frame and detachable USB-C cable.",
        price: 119.99,
        stock: 8,
        review: 4.8,
        sku: "KM-KEY-002",
        thumbnail: "https://placehold.co/600x400?text=Keyboard",
        tags: ["Electronics", "Accessories", "Gaming"]
    },
    {
        id: 3,
        title: "Gaming Mouse",
        brand: "ClickTech",
        description: "High precision gaming mouse with adjustable DPI, programmable buttons, ergonomic design and customizable RGB lighting.",
        price: 49.99,
        stock: 0,
        review: 4.2,
        sku: "CT-MOU-003",
        thumbnail: "https://placehold.co/600x400?text=Gaming+Mouse",
        tags: ["Electronics", "Gaming"]
    },
    {
        id: 4,
        title: "USB-C Hub",
        brand: "ConnectPlus",
        description: "Multiport USB-C hub with HDMI output, three USB ports, SD card reader and 100W power delivery passthrough.",
        price: 34.99,
        stock: 32,
        review: 4.6,
        sku: "CP-HUB-004",
        thumbnail: "https://placehold.co/600x400?text=USB-C+Hub",
        tags: ["Electronics", "Accessories", "Office"]
    },
    {
        id: 5,
        title: "Smart Watch",
        brand: "TimeTech",
        description: "Modern smartwatch with fitness tracking, heart rate monitoring, sleep tracking, GPS and water resistance.",
        price: 159.99,
        stock: 3,
        review: 4.7,
        sku: "TT-WAT-005",
        thumbnail: "https://placehold.co/600x400?text=Smart+Watch",
        tags: ["Electronics", "Wearables", "Trending"]
    },
    {
        id: 6,
        title: "Portable Bluetooth Speaker",
        brand: "BassBox",
        description: "Compact portable Bluetooth speaker with powerful bass, 360-degree sound, waterproof construction and up to 12 hours of playback.",
        price: 59.99,
        stock: 0,
        review: 4.3,
        sku: "BB-SPK-006",
        thumbnail: "https://placehold.co/600x400?text=Speaker",
        tags: ["Electronics", "Audio", "Portable"]
    }
];

const pairButtons = buttonList =>{
    buttonList.forEach(button => {
        button.addEventListener("click", (event) => {
            let id = event.target.value
            let modal = Array.from(document.querySelectorAll(".modal-overlay")).find(modal => modal.accessKey === id)
            modal.classList.toggle("modal-hidden")
        })
    })
}

const renderItems = list => {
    cardContainer.replaceChildren()
    list.forEach(product => {
        let card = document.createElement("div")
        let inStock = product.stock > 0
        
        /*
        ternary operator:
        condition ? ifTrue : ifFalse
        exempel:

        inStock = true
        inStock ? console.log("True :)") : console.log("False :(")
        
        koden ovan hade loggat "True :)"

        ternary operators returnar värdet untan ett return statement;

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
                    <button class="small-card-button card-button" value=${product.id}>View details</button>
                </div>
            </div>

            <div class="modal-overlay modal-hidden" accessKey=${product.id}>
                <div class="large-card">
                    <button class="modal-close" value=${product.id}>&times;</button>
                    <img class="large-card-image" src="${product.thumbnail}" alt="Product image">
                    <div class="large-card-content">
                        <h2 class="large-card-title">${product.title}</h2>
                        <p class="large-card-brand">${product.brand}</p>
                        <p class="large-card-description">${product.description}</p>
                        <p class="large-card-price">${product.price}$</p>
                        <p class="large-card-stock">Stock: ${product.stock}</p>
                        <p class="large-card-rating">Rating: ${product.review}</p>
                        <p class="large-card-sku">SKU: ${product.sku}</p>
                        <button class="large-card-order card-button ${inStock ? "" : "disabled"}" value=${product.id}>Add To Cart</button>
                    </div>
                </div>
            </div>`
        cardContainer.appendChild(card)
    });

    const buttonsSmall = document.querySelectorAll(".small-card-button")
    const buttonsModal = document.querySelectorAll(".modal-close")
    pairButtons(buttonsSmall)
    pairButtons(buttonsModal)
}

renderItems(products)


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
        	<button class="item-minus-button" data-id="${item.id}" type="button">-</button>
        	<p class="item-price">${item.price}</p> //Price
        	<button class="item-plus-button" data-id="${item.id}" type="button">+</button>
	        <button class="item-trash-button" data-id="${item.id}" type="button">🗑️</button>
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

//Button handling for item + and -, and trash button.
//Update item quantity, total and summary
//Create order confirmation pop-up or whatever with item handling.


filterCategory.addEventListener("change", updateList);
inStock.addEventListener("change", updateList);
sortSelect.addEventListener("change", updateList);

updateList();