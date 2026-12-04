// ===================================
// 1. PRODUCT DATA
// ===================================

const products = [
    {
        id: 1,
        name: "Oversized Black T-Shirt",
        price: 799,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 2,
        name: "Urban Street Hoodie",
        price: 1499,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    },
    {
        id: 3,
        name: "Classic Denim Jacket",
        price: 1899,
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
    },
    {
        id: 4,
        name: "Street Cargo Pants",
        price: 1299,
        image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600"
    },
    {
        id: 5,
        name: "Casual White T-Shirt",
        price: 699,
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600"
    },
    {
        id: 6,
        name: "Urban Fashion Jacket",
        price: 2199,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    }
];


// ===================================
// 2. DISPLAY PRODUCTS
// ===================================

const productContainer =
    document.getElementById("product-container");

function displayProducts() {

    products.forEach(function(product) {

        const productCard = document.createElement("figure");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <figcaption>
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button class="add-btn"
                    onclick="addToCart(${product.id})">
                    ADD TO CART
                </button>
            </figcaption>
        `;

        productContainer.appendChild(productCard);

    });
}

displayProducts();


// ===================================
// 3. SHOPPING CART ARRAY
// ===================================

let cart = [];


// ===================================
// 4. ADD PRODUCTS TO CART
// ===================================

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });

    }

    displayCart();
}


// ===================================
// 5. DISPLAY CART ITEMS
// ===================================



function displayCart() {

    const cartContainer = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");
    const cartCount = document.getElementById("cart-count");

    cartContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartContainer.innerHTML =
            "<p>Your cart is currently empty.</p>";

    } else {

        cart.forEach(function(item) {

            const itemTotal = item.price * item.quantity;

            total += itemTotal;

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <h3>${item.name}</h3>

                <p>₹${item.price} × ${item.quantity}</p>

                <p>Subtotal: ₹${itemTotal}</p>

                <button onclick="changeQuantity(${item.id}, -1)">-</button>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <button onclick="removeFromCart(${item.id})">REMOVE</button>
            `;

            cartContainer.appendChild(cartItem);

        });

    }

    totalPrice.textContent = total;

    cartCount.textContent = cart.reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0);

}

// CHANGE PRODUCT QUANTITY

function changeQuantity(productId, change) {

    const item = cart.find(function(item) {
        return item.id === productId;
    });

    if (item) {

        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }

    }

    displayCart();
}


// REMOVE PRODUCT FROM CART

function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    displayCart();
}

 
