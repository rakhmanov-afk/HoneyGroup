const CONFIG = {
  // 1. Formspree saytida forma yarating, keyin /f/ dan keyingi ID ni kiriting.
  FORMSPREE_ENDPOINT: "https://formspree.io/f/mzegegyb",

  // 2. Telegram BotFather'dan bot token va botga xabar keladigan chat ID ni kiriting.
  TELEGRAM_BOT_TOKEN: "9105232418:AAF2JRi6y-YNrBN5n4cpUMYyWl6d6rtpmhs",
  TELEGRAM_CHAT_ID: "80481708",

  // 3. O‘z havolalaringizni shu yerga yozing.
  BLOG_URL: "https://rakhmanov-afk.github.io/MyBlog/",
  PORTFOLIO_URL: "https://rakhmanov-afk.github.io/MyBlog/",
  PRODUCT_IMAGES_URL: "https://rakhmanov-afk.github.io/Mahsulotlar-rasmi-by-honey/",
};

const modal = document.querySelector("#order-modal");
const orderForm = document.querySelector("#order-form");
const productSelect = document.querySelector("#product-select");
const submitButton = document.querySelector("#submit-order");
const toast = document.querySelector("#toast");
const themeToggle = document.querySelector("#theme-toggle");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 3800);
}

function openOrderModal(product = "") {
  if (product) productSelect.value = product;
  modal.showModal();
}

function setLink(id, url) {
  const link = document.querySelector(id);
  if (!link) return;
  link.href = url;
  if (url === "#") {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Havolani script.js faylidagi CONFIG bo‘limiga kiriting");
    });
  }
}

setLink("#blog-link", CONFIG.BLOG_URL);
setLink("#footer-blog-link", CONFIG.BLOG_URL);
setLink("#portfolio-link", CONFIG.PORTFOLIO_URL);
setLink("#footer-portfolio-link", CONFIG.PORTFOLIO_URL);
setLink("#product-images-link", CONFIG.PRODUCT_IMAGES_URL);

document.querySelectorAll(".open-order").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest("[data-product]");
    openOrderModal(card?.dataset.product ?? "");
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

function buildTelegramMessage(data) {
  return [
    "🛍 YANGI BUYURTMA",
    "",
    `👤 Ism: ${data.name}`,
    `📞 Telefon: ${data.phone}`,
    `📦 Paket: ${data.product}`,
    `💬 Izoh: ${data.message || "Yo‘q"}`,
    "",
    `🕒 Vaqt: ${new Date().toLocaleString("uz-UZ")}`,
  ].join("\n");
}

async function sendToTelegram(data) {
  const token = CONFIG.TELEGRAM_BOT_TOKEN;
  const chatId = CONFIG.TELEGRAM_CHAT_ID;
  if (token.startsWith("REPLACE_") || chatId.startsWith("REPLACE_")) {
    throw new Error("Telegram konfiguratsiyasi kiritilmagan");
  }

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: buildTelegramMessage(data),
        parse_mode: "HTML",
      }),
    },
  );

  if (!response.ok) throw new Error("Telegramga yuborib bo‘lmadi");
}

async function sendToFormspree(data) {
  const endpoint = CONFIG.FORMSPREE_ENDPOINT;
  if (endpoint.includes("REPLACE_WITH")) {
    throw new Error("Formspree konfiguratsiyasi kiritilmagan");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...data,
      subject: `Honey buyurtmasi — ${data.product}`,
      message: buildTelegramMessage(data),
    }),
  });

  if (!response.ok) throw new Error("Emailga yuborib bo‘lmadi");
}

orderForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(orderForm).entries());
  submitButton.disabled = true;
  submitButton.textContent = "Yuborilmoqda...";

  try {
    await sendToFormspree(data);
    modal.close();
    orderForm.reset();
    showToast("Buyurtma qabul qilindi! Tez orada bog‘lanamiz.");
  } catch (emailError) {
    try {
      await sendToTelegram(data);
      modal.close();
      orderForm.reset();
      showToast("Buyurtma Telegram orqali yuborildi!");
    } catch (telegramError) {
      showToast(
        "Hozir yuborib bo‘lmadi. Email yoki Telegram konfiguratsiyasini tekshiring.",
        true,
      );
    }
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Buyurtmani yuborish";
  }
});

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Yorug‘ rejim" : "Qorong‘i rejim");
  localStorage.setItem("honey-theme", theme);
}

const savedTheme = localStorage.getItem("honey-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});
