/* =========================================
   SLICE HOUSE
   CART & ORDER SYSTEM
========================================= */


// =========================================
// CART DATA
// =========================================

let cart = [];


// =========================================
// GET HTML ELEMENTS
// =========================================

const cartButton =
    document.getElementById("cartButton");

const cartPanel =
    document.getElementById("cartPanel");

const cartOverlay =
    document.getElementById("cartOverlay");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutButton =
    document.getElementById("checkoutButton");

const orderModal =
    document.getElementById("orderModal");

const closeModal =
    document.getElementById("closeModal");

const orderForm =
    document.getElementById("orderForm");


// =========================================
// OPEN CART
// =========================================

function openCart() {

    cartPanel.classList.add("show");

    cartOverlay.classList.add("show");

}


// =========================================
// CLOSE CART
// =========================================

function closeCartPanel() {

    cartPanel.classList.remove("show");

    cartOverlay.classList.remove("show");

}


// =========================================
// ADD ITEM TO CART
// =========================================

function addToCart(name, price) {

    const existingItem =
        cart.find(item => item.name === name);


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: name,

            price: Number(price),

            quantity: 1

        });

    }


    updateCart();

    openCart();

}


// =========================================
// UPDATE CART
// =========================================

function updateCart() {

    cartItems.innerHTML = "";


    // Empty cart

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

        cartCount.textContent = "0";

        cartTotal.textContent = "₹0";

        return;

    }


    let totalItems = 0;

    let totalPrice = 0;


    // Display cart items

    cart.forEach((item, index) => {


        totalItems += item.quantity;


        totalPrice +=
            item.price * item.quantity;


        const cartItem =
            document.createElement("div");


        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <p>
                    ₹${item.price}
                </p>

            </div>


            <div class="quantity-controls">

                <button
                    class="decrease-button"
                    data-index="${index}">
                    -
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    class="increase-button"
                    data-index="${index}">
                    +
                </button>

            </div>

        `;


        cartItems.appendChild(cartItem);

    });


    cartCount.textContent =
        totalItems;


    cartTotal.textContent =
        `₹${totalPrice}`;


    // Quantity buttons

    document
        .querySelectorAll(".decrease-button")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    changeQuantity(
                        Number(button.dataset.index),
                        -1
                    );

                }
            );

        });


    document
        .querySelectorAll(".increase-button")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    changeQuantity(
                        Number(button.dataset.index),
                        1
                    );

                }
            );

        });

}


// =========================================
// CHANGE QUANTITY
// =========================================

function changeQuantity(index, amount) {

    cart[index].quantity += amount;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    updateCart();

}


// =========================================
// ADD BUTTONS
// =========================================

const addButtons =
    document.querySelectorAll(".add-button");


addButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const name =
                button.dataset.name;

            const price =
                button.dataset.price;


            addToCart(name, price);

        }
    );

});


// =========================================
// CART BUTTON EVENTS
// =========================================

cartButton.addEventListener(
    "click",
    openCart
);


closeCart.addEventListener(
    "click",
    closeCartPanel
);


cartOverlay.addEventListener(
    "click",
    closeCartPanel
);


// =========================================
// CATEGORY FILTER
// =========================================

const categoryButtons =
    document.querySelectorAll(
        ".category-button"
    );


const foodCards =
    document.querySelectorAll(
        ".food-card"
    );


categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {


            // Remove active state

            categoryButtons.forEach(
                item => {

                    item.classList.remove(
                        "active"
                    );

                }
            );


            // Add active state

            button.classList.add(
                "active"
            );


            // Selected category

            const category =
                button.dataset.category;


            // Filter cards

            foodCards.forEach(card => {


                if (
                    category === "all" ||
                    card.dataset.category === category
                ) {

                    card.style.display =
                        "";

                } else {

                    card.style.display =
                        "none";

                }

            });

        }
    );

});


// =========================================
// CHECKOUT
// =========================================

checkoutButton.addEventListener(
    "click",
    () => {


        // Don't allow empty orders

        if (cart.length === 0) {

            alert(
                "Please add some food to your cart first."
            );

            return;

        }


        closeCartPanel();


        orderModal.classList.add(
            "show"
        );

    }
);


// =========================================
// CLOSE ORDER MODAL
// =========================================

closeModal.addEventListener(
    "click",
    () => {

        orderModal.classList.remove(
            "show"
        );

    }
);


// =========================================
// CLICK OUTSIDE MODAL
// =========================================

orderModal.addEventListener(
    "click",
    event => {

        if (
            event.target === orderModal
        ) {

            orderModal.classList.remove(
                "show"
            );

        }

    }
);


// =========================================
// ORDER FORM
// =========================================

orderForm.addEventListener(
    "submit",
    event => {


        // Stop page refresh

        event.preventDefault();


        const name =
            document.getElementById(
                "customerName"
            ).value.trim();


        const phone =
            document.getElementById(
                "customerPhone"
            ).value.trim();


        const address =
            document.getElementById(
                "customerAddress"
            ).value.trim();


        // Basic validation

        if (
            !name ||
            !phone ||
            !address
        ) {

            alert(
                "Please fill in all the fields."
            );

            return;

        }


        // Success message

        alert(
            `Thank you, ${name}! Your Slice House order has been received.`
        );


        // Clear cart

        cart = [];


        updateCart();


        // Clear form

        orderForm.reset();


        // Close modal

        orderModal.classList.remove(
            "show"
        );

    }
);


// =========================================
// INITIAL CART
// =========================================

updateCart();