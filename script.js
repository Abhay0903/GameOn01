
let cart = [];

function saveCartToStorage() {
  localStorage.setItem('gameonCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
  const savedCart = localStorage.getItem('gameonCart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}

function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  saveCartToStorage();
  updateCartDisplay();
  alert(productName + " added to cart!");
}

function updateCartDisplay() {
  const cartSection = document.getElementById("cartSection");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartSection || !cartItems || !cartTotal) return;

  if (cart.length === 0) {
    cartSection.style.display = "none";
    return;
  }

  cartSection.style.display = "block";
  cartItems.innerHTML = "";

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const itemDiv = document.createElement("div");
    itemDiv.innerHTML = `<p>${item.name} - ₹${item.price} <button class="btn" onclick="removeFromCart(${index})">Remove</button></p>`;
    cartItems.appendChild(itemDiv);
  });

  let finalTotal = total;
  let discount = 0;
  if (total > 1000) {
    discount = total * 0.1;
    finalTotal = total - discount;
  }

  cartTotal.innerHTML = `
    <p><strong>Subtotal: ₹${total}</strong></p>
    ${discount > 0 ? `<p style="color: green;">Discount (10%): -₹${discount}</p>` : ''}
    <p><strong>Total: ₹${finalTotal}</strong></p>
  `;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCartToStorage();
  updateCartDisplay();
  displayCartItems();
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const finalTotal = total > 1000 ? (total * 0.9).toFixed(2) : total;
  alert("Checkout successful! Total amount: ₹" + finalTotal);
  cart = [];
  saveCartToStorage();
  updateCartDisplay();
  displayCartItems();
}

function displayCartItems() {
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalSection = document.getElementById("cartTotalSection");
  const emptyCart = document.getElementById("emptyCart");

  if (!cartItemsList) return;

  if (cart.length === 0) {
    cartItemsList.innerHTML = "";
    if (emptyCart) emptyCart.style.display = "block";
    if (cartTotalSection) cartTotalSection.style.display = "none";
    return;
  }

  if (emptyCart) emptyCart.style.display = "none";
  if (cartTotalSection) cartTotalSection.style.display = "block";

  cartItemsList.innerHTML = "";

  cart.forEach((item, index) => {
    const itemCard = document.createElement("div");
    itemCard.className = "card";
    itemCard.innerHTML = `
      <div style="width: 100%; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h4>${item.name}</h4>
          <p><strong>Price: ₹${item.price}</strong></p>
        </div>
        <button class="btn" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
    cartItemsList.appendChild(itemCard);
  });

  const cartTotal = document.getElementById("cartTotal");
  if (cartTotal) {
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let finalTotal = total;
    let discount = 0;

    if (total > 1000) {
      discount = total * 0.1;
      finalTotal = total - discount;
    }

    cartTotal.innerHTML = `
      <p><strong>Subtotal: ₹${total}</strong></p>
      ${discount > 0 ? `<p style="color: green;">Discount (10%): -₹${discount.toFixed(2)}</p>` : ''}
      <p><strong style="font-size: 18px;">Total: ₹${finalTotal.toFixed(2)}</strong></p>
    `;
  }
}

function goToLogin() {
  window.location.href = "login.html";
}

function goToFeedback() {
  window.location.href = "feedback.html";
}

function goToProducts() {
  window.location.href = "products.html";
}

function goToCart() {
  window.location.href = "cart.html";
}

function goToSlots(courtName) {
  const encoded = encodeURIComponent(courtName);
  window.location.href = "slots.html?court=" + encoded;
}

function getCourtFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("court") || "Court";
}

window.addEventListener("DOMContentLoaded", function () {
  const title = document.getElementById("slotTitle");
  const dateInput = document.getElementById("dateInput");

  if (title) {
    const court = getCourtFromUrl();
    title.textContent = "Booking for " + court;
    window.currentCourt = court;
  }

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
    dateInput.min = today;
  }

  loadCartFromStorage();

  if (cart.length > 0) {
    updateCartDisplay();
  }

  const currentUser = getCurrentUser();
  if (currentUser) {
    const header = document.querySelector('.header h1');
    if (header) {
      header.textContent = "GameOn - " + currentUser.username;
    }
  }
});

function confirmSlotPage() {
  const select = document.getElementById("slotSelect");
  const msg = document.getElementById("bookingMessage");
  const dateInput = document.getElementById("dateInput");

  if (!select || !msg || !dateInput) return;

  const slot = select.value;
  const date = dateInput.value;

  if (!date) {
    msg.style.color = "red";
    msg.textContent = "Please select a date.";
    return;
  }

  if (!slot) {
    msg.style.color = "red";
    msg.textContent = "Please select a time slot.";
    return;
  }

  msg.style.color = "green";
  msg.textContent =
    "Booking confirmed for " + window.currentCourt +
    " on " + date + " at " + slot + ".";
}

function handleLogin(event) {
  event.preventDefault();

  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("loginMsg");

  if (!user || !pass) {
    msg.style.color = "red";
    msg.textContent = "Please fill both fields.";
    return false;
  }

  const loginData = {
    username: user,
    timestamp: new Date().toISOString()
  };

  const loginHistory = JSON.parse(localStorage.getItem('gameonLoginHistory') || '[]');
  loginHistory.push(loginData);
  localStorage.setItem('gameonLoginHistory', JSON.stringify(loginHistory));

  localStorage.setItem('gameonCurrentUser', JSON.stringify({
    username: user,
    loginTime: new Date().toISOString()
  }));

  msg.style.color = "green";
  msg.textContent = "Login successful!";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);

  return false;
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateMobile(mobile) {
  const mobileRegex = /^[6-9]\d{9}$/;
  return mobileRegex.test(mobile);
}

function handleFeedback(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email") ? document.getElementById("email").value.trim() : "";
  const mobile = document.getElementById("mobile") ? document.getElementById("mobile").value.trim() : "";
  const comment = document.getElementById("comment").value.trim();
  const msg = document.getElementById("feedbackMsg");

  if (email && !validateEmail(email)) {
    msg.style.color = "red";
    msg.textContent = "Please enter a valid email address.";
    return false;
  }

  if (mobile && !validateMobile(mobile)) {
    msg.style.color = "red";
    msg.textContent = "Please enter a valid 10-digit mobile number starting with 6-9.";
    return false;
  }

  if (!comment) {
    msg.style.color = "red";
    msg.textContent = "Please enter your comment.";
    return false;
  }

  const feedbackData = {
    name: name,
    email: email,
    mobile: mobile,
    comment: comment,
    timestamp: new Date().toISOString()
  };

  saveFeedbackLocal(feedbackData);

  msg.style.color = "green";
  msg.textContent =
    "Thank you" + (name ? ", " + name : "") + " for your feedback!";

  document.getElementById("comment").value = "";
  return false;
}

function saveFeedbackLocal(data) {
  const successCode = "FB" + Date.now().toString().slice(-6);
  data.successCode = successCode;

  const feedbackHistory = JSON.parse(localStorage.getItem('gameonFeedbackHistory') || '[]');
  feedbackHistory.push(data);
  localStorage.setItem('gameonFeedbackHistory', JSON.stringify(feedbackHistory));

  const msg = document.getElementById("feedbackMsg");
  if (msg) {
    setTimeout(() => {
      msg.innerHTML += `<br><strong>Success Code: ${successCode}</strong>`;
    }, 500);
  }
}

function getFeedbackHistory() {
  return JSON.parse(localStorage.getItem('gameonFeedbackHistory') || '[]');
}

function getLoginHistory() {
  return JSON.parse(localStorage.getItem('gameonLoginHistory') || '[]');
}

function getCurrentUser() {
  const userData = localStorage.getItem('gameonCurrentUser');
  return userData ? JSON.parse(userData) : null;
}

function clearFeedbackForm() {
  document.getElementById("name").value = "";
  if (document.getElementById("email")) document.getElementById("email").value = "";
  if (document.getElementById("mobile")) document.getElementById("mobile").value = "";
  document.getElementById("comment").value = "";

  const msg = document.getElementById("feedbackMsg");
  msg.style.color = "green";
  msg.textContent = "Thank you! Form cleared successfully.";

  setTimeout(() => {
    msg.textContent = "";
  }, 3000);
}

function toggleOffersSection() {
  const offersSection = document.getElementById("offersSection");
  if (offersSection) {
    if (offersSection.style.display === "none") {
      offersSection.style.display = "block";
    } else {
      offersSection.style.display = "none";
    }
  }
}
