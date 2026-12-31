// Mobile menu
const list = document.querySelector(".navlist");
const hamburger = document.querySelector(".fa-bars");
hamburger.addEventListener("click", () => {
  list.classList.toggle("navlist-active");
  hamburger.classList.toggle("fa-xmark");
});

// Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const bag = document.querySelector(".fa-bag-shopping").closest("a");
const count = document.createElement("small");
bag.append(count);
const showCount = () => (count.textContent = cart.length || "");
showCount();

document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const name = card.querySelector(".title").textContent.trim();
    const price = card.querySelector(".amount").textContent.trim();
    cart.push(name + " - " + price);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCount();
  });
});

bag.addEventListener("click", (e) => {
  e.preventDefault();
  if (!cart.length) return alert("Your cart is empty");
  if (confirm(cart.join("\n") + "\n\nPress OK to empty the cart")) {
    cart = [];
    localStorage.removeItem("cart");
    showCount();
  }
});

// Search
const search = document.querySelector(".fa-magnifying-glass").closest("a");
search.addEventListener("click", (e) => {
  e.preventDefault();
  const text = (prompt("Search product (leave empty to show all)") || "").toLowerCase();
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    const card = btn.closest(".card");
    const name = card.querySelector(".title").textContent.toLowerCase();
    card.style.display = name.includes(text) ? "" : "none";
  });
});



