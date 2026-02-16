/* ===== TELEGRAM SOZLAMALAR ===== */
const BOT_TOKEN = "8537829456:AAHIBv4Ir872KLJigR2emSUrQmzQW3SVlEg";
const CHAT_ID = "8474501320";

/* ===== SAVATCHA ===== */
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const orderList = document.getElementById('orderList');

renderOrder();

/* ===== SAVATCHANI CHIQARISH ===== */
function renderOrder() {
  orderList.innerHTML = "";

  if (cart.length === 0) {
    orderList.innerHTML = "<p>Savatcha bo‘sh 😕</p>";
    return;
  }

  let totalSum = 0;

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = "order-item";

    const itemTotal = item.price * item.qty;
    totalSum += itemTotal;

    div.innerHTML = `
      <div>
        ${item.name}
        <small>(${item.qty} kg)</small>
      </div>
      <span>${itemTotal.toLocaleString()} so‘m</span>
    `;

    orderList.appendChild(div);
  });

  const totalDiv = document.createElement('div');
  totalDiv.className = "order-item";
  totalDiv.innerHTML = `
    <b>Jami:</b>
    <b>${totalSum.toLocaleString()} so‘m</b>
  `;
  orderList.appendChild(totalDiv);
}

/* ===== SAVATCHANI TOZALASH ===== */
function clearCart() {
  if (!confirm("Savatchani tozalaysizmi?")) return;
  cart = [];
  localStorage.removeItem('cart');
  renderOrder();
  updateCartCount();
}

/* ===== BUYURTMA YUBORISH ===== */
function sendOrder() {
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !phone || cart.length === 0) {
    alert("Hamma maydonlarni to‘ldiring ❗");
    return;
  }

  /* ===== QAYTA BUYURTMA TEKSHIRISH ===== */
  const lastPhone = localStorage.getItem("lastPhone");
  const isRepeat = lastPhone === phone;

  let message = "";

  if (isRepeat) {
    message += "⚠️ QAYTA BUYURTMA\n\n";
  } else {
    message += "🛒 YANGI BUYURTMA\n\n";
  }

  message += `👤 Ism: ${name}\n`;
  message += `📞 Tel: ${phone}\n\n`;

  let total = 0;

  cart.forEach(item => {
    const sum = item.price * item.qty;
    total += sum;
    message += `• ${item.name} — ${item.qty} kg = ${sum.toLocaleString()} so‘m\n`;
  });

  message += `\n💰 Jami: ${total.toLocaleString()} so‘m`;

  fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: message
    })
  })
  .then(() => {
    alert("Buyurtma yuborildi ✅");

    localStorage.removeItem('cart');
    cart = [];
    updateCartCount();

    localStorage.setItem("lastPhone", phone);

    window.location.href = "/projecd/header/header.html";
  })
  .catch(() => alert("Xatolik ❌"));
}

/* ===== HEADER SAVATCHA SONI ===== */
function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) el.innerText = count;
}

 
 








 