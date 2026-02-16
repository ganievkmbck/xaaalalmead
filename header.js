
const text = {
  uz: {
    siteName: "Halol Go‘sht",
    home: "Bosh sahifa",
    products: "Mahsulotlar",
    why: "Nega biz?",
    order: "Buyurtma",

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
    siteName: "Халяль мясо",
    home: "Главная",

    products: "Продукты",
    why: "Почему мы?",
    order: "Заказать",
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
    siteName: "Halal Meat",
    home: "Home",
    products: "Products",
    why: "Why us?",
    order: "Order",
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

function setLang(lang) {
  document.getElementById("siteName").innerText = text[lang].siteName;
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    el.innerText = text[lang][key];
  });
}

function toggleMenu() {
  document.querySelector('.nav').classList.toggle('show');
}





// loading css js 
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 1000);
});






