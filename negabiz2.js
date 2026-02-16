const translations = {
  uz: {
    realname1: "8+ yil tajriba",
    realname2: "NEGA BIZ",
    realname3: "Ishonchli va <span>halol mahsulot</span>",
    realname4: "Bizning mahsulotlarimiz qat’iy nazoratdan o‘tadi. Har bir buyurtma <strong>halol</strong>, <strong>toza</strong> va <strong>o‘z vaqtida</strong> yetkaziladi.",
    realname5: "Buyurtma",
    realname6: "Mijozlar",
    realname7: "Shaharlar",
    realname8: "“Go‘sht juda sifatli, tez yetkazildi!”",
    realname9: "- Ali, Toshkent +998937777777",
    realname10: "“Har doim halol mahsulot, ishonaman.”",
    realname11: "- Diyor, Samarqand +998954444444"
  },

  ru: {
    realname1: "8+ лет опыта",
    realname2: "ПОЧЕМУ МЫ",
    realname3: "Надёжная и <span>халяль продукция</span>",
    realname4: "Наша продукция проходит строгий контроль. Каждый заказ <strong>халяль</strong>, <strong>чистый</strong> и доставляется <strong>вовремя</strong>.",
    realname5: "Заказы",
    realname6: "Клиенты",
    realname7: "Города",
    realname8: "“Мясо очень качественное, доставили быстро!”",
    realname9: "- Али, Ташкент +998937777777",
    realname10: "“Всегда халяль продукция, доверяю.”",
    realname11: "- Диёр, Самарканд +998954444444"
  },

  en: {
    realname1: "8+ years experience",
    realname2: "WHY US",
    realname3: "Reliable and <span>halal products</span>",
    realname4: "Our products pass strict quality control. Every order is <strong>halal</strong>, <strong>clean</strong>, and delivered <strong>on time</strong>.",
    realname5: "Orders",
    realname6: "Clients",
    realname7: "Cities",
    realname8: "“Very high quality meat, fast delivery!”",
    realname9: "- Ali, Tashkent +998937777777",
    realname10: "“Always halal products, I trust them.”",
    realname11: "- Diyor, Samarkand +998954444444"
  }
};


function setLang(lang) {

  // Matnlarni almashtirish
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");

    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Tanlangan tilni saqlash
  localStorage.setItem("siteLang", lang);
}
document.addEventListener("DOMContentLoaded", () => {

  const savedLang = localStorage.getItem("siteLang") || "uz";

  // Select qiymatini moslash
  const select = document.getElementById("langSelect");
  if (select) {
    select.value = savedLang;
  }

  // Tilni qo‘llash
  setLang(savedLang);
});
