// GET CART FROM BROWSER STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===============================
// ADD PRODUCTS TO CART
// ===============================

const addToCartButtons = document.querySelectorAll(".product-bottom button");

addToCartButtons.forEach((button, index) => {

    button.addEventListener("click", function () {

        let product;

        if (index === 0) {

            product = {
                name: "Red Chilli Powder",
                weight: "500 g",
                price: 310,
                image: "red-chilli.jpg.jpeg",
                quantity: 1
            };

        } else if (index === 1) {

            product = {
                name: "Turmeric Powder",
                weight: "100 g",
                price: 40,
                image: "turmeric.jpg.jpeg",
                quantity: 1
            };

        }


        // CHECK WHETHER PRODUCT ALREADY EXISTS

        const existingProduct = cart.find(
            item => item.name === product.name
        );


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push(product);

        }


        // SAVE CART

        localStorage.setItem("cart", JSON.stringify(cart));


        // SHOW MESSAGE

        alert(product.name + " added to your cart!");

    });

});


// ===============================
// DISPLAY PRODUCTS ON CART PAGE
// ===============================

const cartItemsContainer = document.getElementById("cart-items");

const cartTotalElement = document.getElementById("cart-total");


if (cartItemsContainer) {

    displayCart();

}


function displayCart() {

    if (!cartItemsContainer) {
        return;
    }


    cartItemsContainer.innerHTML = "";

    let total = 0;


    // IF CART IS EMPTY

    if (cart.length === 0) {

        cartItemsContainer.innerHTML =
            "<p>Your cart is empty.</p>";

        if (cartTotalElement) {
            cartTotalElement.textContent = "0.00";
        }

        return;
    }


    // DISPLAY EACH PRODUCT

    cart.forEach((product, index) => {

        total = total + (product.price * product.quantity);


        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <img src="${product.image}" alt="${product.name}">


            <div class="cart-item-info">

                <h3>${product.name}</h3>

                <p>Weight: ${product.weight}</p>

                <p>Price: ₹${product.price}</p>

                <p>Quantity: ${product.quantity}</p>


                <button onclick="removeFromCart(${index})">

                    Remove

                </button>

            </div>

        `;


        cartItemsContainer.appendChild(cartItem);

    });


    // DISPLAY TOTAL PRICE

    if (cartTotalElement) {

        cartTotalElement.textContent = total.toFixed(2);

    }

}


// ===============================
// REMOVE PRODUCT FROM CART
// ===============================

function removeFromCart(index) {

    cart.splice(index, 1);


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    displayCart();

}
// ===============================
// CHECKOUT ORDER SUMMARY
// ===============================

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

if (checkoutItems) {

    let total = 0;

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {

        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        cart.forEach((product) => {

            const itemTotal = product.price * product.quantity;

            total += itemTotal;

            const checkoutItem = document.createElement("div");

            checkoutItem.classList.add("checkout-item");

            checkoutItem.innerHTML = `
                <div>
                    <strong>${product.name}</strong>
                    <p>${product.weight} × ${product.quantity}</p>
                </div>

                <span>₹${itemTotal.toFixed(2)}</span>
            `;

            checkoutItems.appendChild(checkoutItem);

        });

    }

    checkoutTotal.textContent = total.toFixed(2);
}
// ===============================
// PLACE ORDER THROUGH WHATSAPP
// ===============================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customer-name").value;

        const customerPhone =
            document.getElementById("customer-phone").value;

        const customerAddress =
            document.getElementById("customer-address").value;

        const customerCity =
            document.getElementById("customer-city").value;

        const customerPincode =
            document.getElementById("customer-pincode").value;


        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;
        }


        let orderDetails = "";

        let total = 0;


        cart.forEach((product) => {

            const itemTotal =
                product.price * product.quantity;

            total += itemTotal;


            orderDetails +=
                "\n\nProduct: " + product.name +
                "\nWeight: " + product.weight +
                "\nQuantity: " + product.quantity +
                "\nPrice: ₹" + itemTotal.toFixed(2);

        });


        const message =

            "NEW ORDER - MARUTHI BRAND" +

            "\n\nCUSTOMER DETAILS" +

            "\nName: " + customerName +

            "\nPhone: " + customerPhone +

            "\nAddress: " + customerAddress +

            "\nCity: " + customerCity +

            "\nPincode: " + customerPincode +

            "\n\nORDER DETAILS" +

            orderDetails +

            "\n\nTOTAL AMOUNT: ₹" + total.toFixed(2);


        const whatsappNumber = "919148964039";


        const whatsappURL =

            "https://wa.me/" +

            whatsappNumber +

            "?text=" +

            encodeURIComponent(message);


        window.open(whatsappURL, "_blank");

    });

}