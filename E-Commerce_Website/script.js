// Product Details
const products = [
    {
        id: 1,
        name: "Smart Watch",
        price: 1500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 2,
        name: "Headphones",
        price: 2000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 3,
        name: "Shoes",
        price: 1200,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Handbag",
        price: 1800,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 5,
        name: "Camera",
        price: 2500,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 900,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];

// Shopping Cart
let cart = [];

// Display Products
function displayProducts(productArray) {

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    productArray.forEach(product => {

        productList.innerHTML += `
            <div class="col-md-4 col-sm-6">

                <div class="card product-card">

                    <img src="${product.image}"
                         class="card-img-top"
                         alt="${product.name}">

                    <div class="card-body">

                        <h5 class="card-title">
                            ${product.name}
                        </h5>

                        <p class="text-success fw-bold">
                            ₹${product.price}
                        </p>

                        <button class="btn btn-primary"
                            onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>
        `;
    });
}

// Add Product to Cart
function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to cart!");
}

// Update Cart
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="border-bottom py-3">

                <h6>${item.name}</h6>

                <p>Price: ₹${item.price}</p>

                <button class="btn btn-sm btn-danger"
                    onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <span class="mx-2">${item.quantity}</span>

                <button class="btn btn-sm btn-success"
                    onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

            </div>
        `;
    });

    document.getElementById("totalPrice").innerText = total;

    document.getElementById("cartCount").innerText = count;
}

// Change Quantity
function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// Search Products
document.getElementById("searchInput")
    .addEventListener("input", function() {

        const searchValue = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        );

        displayProducts(filteredProducts);
    });

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with ShopEase!");

    cart = [];

    updateCart();

}

// Initial Display
displayProducts(products);
updateCart();