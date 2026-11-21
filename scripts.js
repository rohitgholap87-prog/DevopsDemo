
// ==========================================
// TASTYBITE - FOOD WEBSITE JAVASCRIPT
// ==========================================

// Food Menu Data

const foodItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "pizza",
        price: 299,
        rating: "4.9",
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600&auto=format&fit=crop&q=80",
        description: "Classic cheese pizza with fresh basil and tomato."
    },
    {
        id: 2,
        name: "Cheese Burger",
        category: "burger",
        price: 199,
        rating: "4.8",
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
        description: "Juicy burger with cheese, lettuce and fresh vegetables."
    },
    {
        id: 3,
        name: "Creamy Pasta",
        category: "pasta",
        price: 249,
        rating: "4.9",
        tag: "Chef's Choice",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&auto=format&fit=crop&q=80",
        description: "Delicious creamy pasta with herbs and parmesan."
    },
    {
        id: 4,
        name: "Healthy Salad",
        category: "salad",
        price: 179,
        rating: "4.7",
        tag: "Healthy",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80",
        description: "Fresh greens, avocado, tomatoes and olive oil."
    },
    {
        id: 5,
        name: "Pepperoni Pizza",
        category: "pizza",
        price: 349,
        rating: "4.9",
        tag: "Hot Favourite",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&auto=format&fit=crop&q=80",
        description: "Loaded with cheese and delicious pepperoni."
    },
    {
        id: 6,
        name: "Classic Burger",
        category: "burger",
        price: 229,
        rating: "4.8",
        tag: "Must Try",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80",
        description: "A delicious grilled burger with signature sauce."
    }
];


// ==========================================
// DISPLAY FOOD ITEMS
// ==========================================

const foodGrid = document.getElementById("foodGrid");

function displayFood(items) {

    foodGrid.innerHTML = "";

    items.forEach(food => {

        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <div class="food-image">
                <img src="${food.image}" alt="${food.name}" loading="lazy">
                <span class="food-tag">${food.tag}</span>
            </div>

            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>

                <div class="food-bottom">
                    <div>
                        <div class="food-price">₹${food.price}</div>
                        <small>⭐ ${food.rating}</small>
                    </div>

                    <button class="add-cart" data-id="${food.id}">
                        + Add to Cart
                    </button>
                </div>
            </div>
        `;

        foodGrid.appendChild(card);
    });
}


// ==========================================
// FILTER FOOD BY CATEGORY
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        const filteredFood = category === "all"
            ? foodItems
            : foodItems.filter(food => food.category === category);

        displayFood(filteredFood);
    });
});


// ==========================================
// SHOPPING CART
// ==========================================

let cart = [];

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");


// Open Cart

function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
}

// Close Cart

function hideCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);


// Add Food to Cart

foodGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    const foodId = Number(button.dataset.id);

    const selectedFood = foodItems.find(food => food.id === foodId);

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedFood,
            quantity: 1
        });
    }

    updateCart();

    button.textContent = "✓ Added!";

    setTimeout(() => {
        button.textContent = "+ Add to Cart";
    }, 900);
});


// Update Cart

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add something delicious!
            </p>
        `;
    }

    let total = 0;
    let totalQuantity = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        totalQuantity += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price * item.quantity}</p>

                <div class="quantity-controls">
                    <button data-action="decrease" data-id="${item.id}">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="increase" data-id="${item.id}">+</button>
                </div>
            </div>

            <button class="remove-item" data-action="remove" data-id="${item.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = "₹" + total;
}


// Change Quantity / Remove Product

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const foodId = Number(button.dataset.id);

    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== foodId);
        }
    }

    if (action === "remove") {
        cart = cart.filter(item => item.id !== foodId);
    }

    updateCart();
});


// ==========================================
// CHECKOUT
// ==========================================

document.getElementById("checkoutButton").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add some food first.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "Thank you for choosing TastyBite! 🍕\n\n" +
        "Your order total is ₹" + total +
        "\n\nThis is a demo checkout. Online payment and order processing are not connected yet."
    );

    cart = [];
    updateCart();
    hideCart();
});


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });

});


// ==========================================
// COPY COUPON CODE
// ==========================================

document.getElementById("copyCoupon").addEventListener("click", async () => {

    const coupon = document.getElementById("couponCode").textContent;

    try {
        await navigator.clipboard.writeText(coupon);
        alert("Coupon code " + coupon + " copied successfully!");
    } catch (error) {
        alert("Your coupon code is: " + coupon);
    }
});


// ==========================================
// NEWSLETTER SUBSCRIPTION
// ==========================================

document.getElementById("newsletterForm").addEventListener("submit", event => {

    event.preventDefault();

    const email = document.getElementById("emailInput").value;

    const message = document.getElementById("newsletterMessage");

    message.textContent = "Thank you! Your email has been submitted: " + email;

    message.style.color = "#269b55";

    document.getElementById("newsletterForm").reset();
});


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayFood(foodItems);

updateCart();

console.log("TastyBite Website Loaded Successfully!");
