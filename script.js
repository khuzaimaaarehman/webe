/* --------------------
   Mobile Menu Toggle
-------------------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

/* --------------------
   Scroll Animation
-------------------- */
function revealOnScroll() {
  const elements = document.querySelectorAll(".animate");
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* --------------------
   Shopping Cart System
-------------------- */
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
  let cart = getCart();
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  saveCart(cart);
  alert(`${name} added to cart!`);
  displayCart();
}

function removeFromCart(name) {
  let cart = getCart().filter(item => item.name !== name);
  saveCart(cart);
  displayCart();
}

function displayCart() {
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");
  if (!cartItems || !totalPrice) return;

  let cart = getCart();
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    let div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name} (x${item.qty}) - $${(item.price * item.qty).toFixed(2)}</span>
      <button onclick="removeFromCart('${item.name}')">Remove</button>
    `;
    cartItems.appendChild(div);
    total += item.price * item.qty;
  });

  totalPrice.textContent = `Total: $${total.toFixed(2)}`;
}

function checkout() {
  if (getCart().length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your purchase! 🛒");
  localStorage.removeItem("cart");
  displayCart();
}

/* Run cart display if on cart.html */
document.addEventListener("DOMContentLoaded", displayCart);

/* --------------------
   Chatbot
-------------------- */
const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");

function toggleChat() {
  if (chatBody) {
    chatBody.style.display = chatBody.style.display === "block" ? "none" : "block";
  }
}

function sendMessage() {
  if (!chatInput || !chatBody) return;

  let msg = chatInput.value.trim();
  if (!msg) return;

  // Add user message
  let userDiv = document.createElement("div");
  userDiv.className = "user-msg";
  userDiv.textContent = msg;
  chatBody.appendChild(userDiv);

  chatInput.value = "";

  // Bot reply after 1 sec
  setTimeout(() => {
    let botDiv = document.createElement("div");
    botDiv.className = "bot-msg";
    botDiv.textContent = getBotReply(msg);
    chatBody.appendChild(botDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1000);
}

function getBotReply(msg) {
  msg = msg.toLowerCase();
  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hello! 👋 How can I assist you today?";
  } else if (msg.includes("product") || msg.includes("buy")) {
    return "You can browse our Products page 🛒 for great deals!";
  } else if (msg.includes("price")) {
    return "All prices are shown under each product. 💲";
  } else if (msg.includes("contact")) {
    return "Please visit our Contact page 📩 to reach us.";
  } else {
    return "I'm here to help! Please ask me about products, prices, or contact info.";
  }
}
