const text = {
  uz: {
    home: "Bosh sahifa",
    products: "Mahsulotlar",
    why: "Nega biz ?",
    order: "Buyurtma",
    product001: "Slays",
btn001: "savatga",

product002: "Bo'yin",
btn002: "savatga",

product003: "Shapog‘",
btn003: "savatga",

product004: "Yuz qismi",
btn004: "savatga",

product005: "Til",
btn005: "savatga",

product006: "Bon file",
btn006: "savatga",

product007: "Ichki son",
btn007: "savatga",

product008: "Yablochko",
btn008: "savatga",

product009: "Tashqi son",
btn009: "savatga",

product010: "Son tepa qismi",
btn010: "savatga",

product011: "Kontr file",
btn011: "savatga",

product012: "Kachalka",
btn012: "savatga",

product013: "Ko‘krak",
btn013: "savatga",

product014: "Sarpanja",
btn014: "savatga",

product015: "Qo‘l",
btn015: "savatga",

product016: "Trimming",
btn016: "savatga",

product017: "Ribay",
btn017: "savatga",

product018: "Qovurg‘a",
btn018: "savatga",

product019: "Qo‘l son",
btn019: "savatga",

product020: "Butun son",
btn020: "savatga",

product021: "Til (Braziliya)",
btn021: "savatga",

product022: "O‘rdak go‘shti",
btn022: "savatga",

  
f1: "Halol Go‘sht",
f2: "Sifatli va halol mahsulotlar. Tezkor yetkazib berish 🚚",
f3: "Menyu",
f4: "Bosh sahifa",
f5: "Mahsulotlar",
f6: "Buyurtma",
f7: "Aloqa",
f8: "📞 +998 90 827 82 88",
f9: "📍 Toshkent",
f10: "📩 Telegram: @masterbek",
f11: "© 2026 Halol Go‘sht | Barcha huquqlar himoyalangan"


    
 
  },
  ru: {
    home: "Главная",
    products: "Продукты",
    why: "Почему мы?",
    order: "Заказать",
    product001: "Лопатка",
btn001: "в корзину",

product002: "Шея",
btn002: "в корзину",

product003: "Шапог",
btn003: "в корзину",

product004: "Лицевая часть",
btn004: "в корзину",

product005: "Язык",
btn005: "в корзину",

product006: "Бон-филе",
btn006: "в корзину",

product007: "Внутренняя часть бедра",
btn007: "в корзину",

product008: "Яблочко",
btn008: "в корзину",

product009: "Наружная часть бедра",
btn009: "в корзину",

product010: "Верхняя часть бедра",
btn010: "в корзину",

product011: "Контр-филе",
btn011: "в корзину",

product012: "Качалка",
btn012: "в корзину",

product013: "Грудинка",
btn013: "в корзину",

product014: "Сарпанжа",
btn014: "в корзину",

product015: "Передняя часть",
btn015: "в корзину",

product016: "Обрезки (тримминг)",
btn016: "в корзину",

product017: "Рибай",
btn017: "в корзину",

product018: "Рёбра",
btn018: "в корзину",

product019: "Плечевая часть",
btn019: "в корзину",

product020: "Целое бедро",
btn020: "в корзину",

product021: "Язык (Бразилия)",
btn021: "в корзину",

product022: "Утиное мясо",
btn022: "в корзину",

f1: "Халяль Мясо",
f2: "Качественная и халяль продукция. Быстрая доставка 🚚",
f3: "Меню",
f4: "Главная",
f5: "Продукты",
f6: "Заказ",
f7: "Контакты",
f8: "📞 +998 90 827 82 88",
f9: "📍 Ташкент",
f10: "📩 Telegram: @masterbek",
f11: "© 2026 Халяль Мясо | Все права защищены"


   
  },
  en: {
    home: "Home",
    products: "Products",
    why: "Why us?",
    order: "Order",
    product001: "Chuck",
btn001: "add to cart",

product002: "Neck",
btn002: "add to cart",

product003: "Shapog",
btn003: "add to cart",

product004: "Face Cut",
btn004: "add to cart",

product005: "Tongue",
btn005: "add to cart",

product006: "Tenderloin",
btn006: "add to cart",

product007: "Inside Round",
btn007: "add to cart",

product008: "Knuckle",
btn008: "add to cart",

product009: "Outside Round",
btn009: "add to cart",

product010: "Top Round",
btn010: "add to cart",

product011: "Sirloin",
btn011: "add to cart",

product012: "Kachalka",
btn012: "add to cart",

product013: "Brisket",
btn013: "add to cart",

product014: "Sarpanja",
btn014: "add to cart",

product015: "Foreleg",
btn015: "add to cart",

product016: "Trimming",
btn016: "add to cart",

product017: "Ribeye",
btn017: "add to cart",

product018: "Ribs",
btn018: "add to cart",

product019: "Shoulder Cut",
btn019: "add to cart",

product020: "Whole Thigh",
btn020: "add to cart",

product021: "Tongue (Brazil)",
btn021: "add to cart",

product022: "Duck Meat",
btn022: "add to cart",
f1: "Halal Meat",
f2: "High quality halal products. Fast delivery 🚚",
f3: "Menu",
f4: "Home",
f5: "Products",
f6: "Order",
f7: "Contact",
f8: "📞 +998 90 827 82 88",
f9: "📍 Tashkent",
f10: "📩 Telegram: @masterbek",
f11: "© 2026 Halal Meat | All rights reserved"

    
  }
};
/* ====== TIL ====== */
function setLang(lang) {
  document.getElementById("siteName").innerText = text[lang].siteName;

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (text[lang][key]) {
      el.innerText = text[lang][key];
    }
  });
}


/* ====== HEADER SELECT ULASH ====== */
const langSelect = document.getElementById("languageSelect");

if (langSelect) {

  // Sahifa ochilganda saqlangan til
  const savedLang = localStorage.getItem("siteLang") || "uz";
  langSelect.value = savedLang;
  setLang(savedLang);

  // Select o'zgarganda
  langSelect.addEventListener("change", function () {
    const selectedLang = this.value;
    localStorage.setItem("siteLang", selectedLang);
    setLang(selectedLang);
  });
}


/* ====== MENU ====== */
function toggleMenu() {
  document.querySelector('.nav').classList.toggle('show');
}

/* ====== CARD ANIMATION ====== */
const productCards = document.querySelectorAll('.product-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.25 });

productCards.forEach(card => observer.observe(card));

/* ====== CART ====== */
let cart = JSON.parse(localStorage.getItem('cart')) || [];
updateCartCount();

/* ====== QTY +/- ====== */
function changeQty(btn, step) {
  const input = btn.parentElement.querySelector('.qty-input');
  let value = parseInt(input.value) || 1;
  value += step;
  if (value < 1) value = 1;
  input.value = value;
}

/* ====== ADD TO CART ====== */
function addToCart(btn, name, price) {
  const card = btn.closest('.product-card');
  const qtyInput = card.querySelector('.qty-input');
  const qty = qtyInput ? parseInt(qtyInput.value) : 1;

  cart.push({
    name,
    price,
    qty,
    total: price * qty
  });

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();

  flyToCart(card);
}

/* ====== FLY TO CART ====== */
function flyToCart(card) {
  const img = card.querySelector('.product-img');
  const cartIcon = document.querySelector('.cart-icon');
  if (!img || !cartIcon) return;

  const flyImg = img.cloneNode(true);
  flyImg.className = 'fly-img';

  const imgRect = img.getBoundingClientRect();
  const cartRect = cartIcon.getBoundingClientRect();

  flyImg.style.position = "fixed";
  flyImg.style.top = imgRect.top + "px";
  flyImg.style.left = imgRect.left + "px";
  flyImg.style.width = imgRect.width + "px";
  flyImg.style.height = imgRect.height + "px";
  flyImg.style.zIndex = "9999";
  flyImg.style.transition = "all 0.8s ease";

  document.body.appendChild(flyImg);

  requestAnimationFrame(() => {
    flyImg.style.top = cartRect.top + "px";
    flyImg.style.left = cartRect.left + "px";
    flyImg.style.transform = "scale(0.2)";
    flyImg.style.opacity = "0";
  });

  flyImg.addEventListener('transitionend', () => {
    flyImg.remove();
  });
}

/* ====== CART COUNT ====== */
function updateCartCount() {
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  document.getElementById('cartCount').innerText = totalQty;
}





// Qidiruv inputini olamiz
const searchInput = document.getElementById("productSearch");

searchInput.addEventListener("input", function() {
    const query = this.value.toLowerCase(); // kichik harflarga o'giramiz

    productCards.forEach(card => {
        const titleEl = card.querySelector("h3");
        const title = titleEl ? titleEl.innerText.toLowerCase() : "";

        if (title.includes(query)) {
            card.style.display = "block"; // ko'rsatish
        } else {
            card.style.display = "none"; // yashirish
        }
    });
});

