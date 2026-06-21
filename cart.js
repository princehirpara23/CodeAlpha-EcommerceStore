let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let cartItems =
document.getElementById("cart-items");

let total = 0;

cart.forEach(item => {

    total += item.price;

    cartItems.innerHTML += `
    <div class="cart-item">
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
    </div>
    `;
});

document.getElementById("total").innerText = total;
