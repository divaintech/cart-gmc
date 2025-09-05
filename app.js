// ===== SELECT ELEMENTS =====
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const totalPrice = document.querySelector(".total");

// ===== UPDATE TOTAL =====
function updateTotal() {
  const quantities = document.querySelectorAll(".quantity");
  const unitPrices = document.querySelectorAll(".unit-price");
  let total = 0;

  quantities.forEach((q, i) => {
    total += parseInt(q.innerText) * parseInt(unitPrices[i].innerText);
  });

  totalPrice.innerText = total + " $";

  // Highlight animation on update
  totalPrice.style.transition = "all 0.3s ease";
  totalPrice.style.color = "#28a745";
  totalPrice.style.transform = "scale(1.2)";
  setTimeout(() => {
    totalPrice.style.color = "black";
    totalPrice.style.transform = "scale(1)";
  }, 300);

  if (total === 0) {
    totalPrice.innerText = "Cart Empty 🛒";
  }
}

// ===== INCREASE QUANTITY =====
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = btn.nextElementSibling;
    quantity.innerText++;

    // Animate quantity bump
    quantity.style.transition = "all 0.2s";
    quantity.style.transform = "scale(1.3)";
    setTimeout(() => (quantity.style.transform = "scale(1)"), 200);

    updateTotal();
  });
});

// ===== DECREASE QUANTITY =====
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = btn.previousElementSibling;
    if (quantity.innerText > 0) {
      quantity.innerText--;

      // Animate quantity shrink
      quantity.style.transition = "all 0.2s";
      quantity.style.transform = "scale(0.8)";
      setTimeout(() => (quantity.style.transform = "scale(1)"), 200);

      updateTotal();
    }
  });
});

// ===== DELETE PRODUCT =====
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card-body");

    // Fade-out animation
    card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
      card.remove();
      updateTotal();
    }, 500);
  });
});

// ===== LIKE (HEART TOGGLE WITH BOUNCE) =====
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger");
    btn.style.transition = "transform 0.3s";
    btn.style.transform = "scale(1.5)";
    setTimeout(() => (btn.style.transform = "scale(1)"), 300);
  });
});
