const API = "http://localhost:5000";

function customerLogin() {
    fetch(API + "/customer-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
    }).then(() => {
        window.location.href = "menu.html";
    });
}

function adminLogin() {
    const username = document.getElementById("auser").value;
    const password = document.getElementById("apass").value;

    fetch(API + "/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("Admin Login Successful");
        } else {
            alert("Invalid Credentials");
        }
    });
}

if (document.getElementById("menu")) {
    fetch(API + "/foods")
    .then(res => res.json())
    .then(data => {
        const menu = document.getElementById("menu");
        data.forEach(food => {
            menu.innerHTML += `
                <div class="card">
                    <img src="${food.image}">
                    <div class="card-content">
                        <h3>${food.name}</h3>
                        <p class="price">₦${food.price}</p>
                        <button onclick="book(${food.id})">Book</button>
                    </div>
                </div>
            `;
        });
    });
}

function book(id) {
    fetch(API + "/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodId: id })
    }).then(() => alert("Order Booked!"));
}
