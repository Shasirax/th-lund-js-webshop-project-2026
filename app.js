const cardContainer = document.querySelector("#card-container")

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