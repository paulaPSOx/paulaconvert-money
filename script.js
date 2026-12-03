"use strict";

const API_URL = "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL";
const UPDATE_INTERVAL = 60_000;
const REQUEST_TIMEOUT = 12_000;

const currencies = {
  BRL: { name: "Real brasileiro", flag: "🇧🇷", locale: "pt-BR", symbol: "R$" },
  USD: { name: "Dólar americano", flag: "🇺🇸", locale: "en-US", symbol: "US$" },
  EUR: { name: "Euro", flag: "🇪🇺", locale: "de-DE", symbol: "€" },
  GBP: { name: "Libra esterlina", flag: "🇬🇧", locale: "en-GB", symbol: "£" }
};

const elements = {
  form: document.querySelector("#converter-form"),
  from: document.querySelector("#currency-from"),
  to: document.querySelector("#currency-to"),
  amount: document.querySelector("#amount"),
  swap: document.querySelector("#swap-currencies"),
  message: document.querySelector("#form-message"),
  rateStatus: document.querySelector("#rate-status"),
  liveLabel: document.querySelector("#live-label"),
  inputSymbol: document.querySelector("#input-currency-symbol"),
  fromFlag: document.querySelector("#from-flag"),
  fromName: document.querySelector("#from-name"),
  toFlag: document.querySelector("#to-flag"),
  toName: document.querySelector("#to-name"),
  fromValue: document.querySelector("#from-value"),
  toValue: document.querySelector("#to-value"),
  themeToggle: document.querySelector(".theme-toggle"),
  menuToggle: document.querySelector(".menu-toggle"),
  nav: document.querySelector("#primary-nav")
};

let ratesInBRL = { BRL: 1 };
let hasValidRates = false;
let isFetchingRates = false;
let lastFetchedAt = 0;

function parseAmount(value) {
  const cleaned = value.trim().replace(/\s/g, "").replace(/[R$€£]/g, "");
  if (!cleaned) return null;

  let normalized = cleaned;

  if (cleaned.includes(",") && cleaned.includes(".")) {
    normalized = cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")
      ? cleaned.replace(/\./g, "").replace(",", ".")
      : cleaned.replace(/,/g, "");
  } else if (cleaned.includes(",")) {
    normalized = cleaned.replace(",", ".");
  }

  const amount = Number(normalized);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

function formatMoney(value, currency) {
  return new Intl.NumberFormat(currencies[currency].locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function showMessage(message = "", type = "") {
  elements.message.textContent = message;
  elements.message.classList.toggle("error-message", type === "error");
  elements.message.classList.toggle("success-message", type === "success");
}

function setConnectionStatus(isOnline) {
  elements.liveLabel.classList.toggle("is-live", isOnline);
  elements.liveLabel.lastChild.textContent = isOnline ? " Online" : " Indisponível";
}

function updateCurrencyLabels() {
  const from = currencies[elements.from.value];
  const to = currencies[elements.to.value];

  elements.inputSymbol.textContent = from.symbol;
  elements.fromFlag.textContent = from.flag;
  elements.fromName.textContent = from.name;
  elements.toFlag.textContent = to.flag;
  elements.toName.textContent = to.name;

  convert();
}

function getReferenceRate(pair) {
  const bid = Number(pair?.bid);
  const ask = Number(pair?.ask);

  if (Number.isFinite(bid) && bid > 0 && Number.isFinite(ask) && ask > 0) {
    return (bid + ask) / 2;
  }

  return Number.isFinite(bid) && bid > 0 ? bid : NaN;
}

function updateRateTimestamp(data) {
  const timestamps = ["USDBRL", "EURBRL", "GBPBRL"]
    .map(pair => Number(data[pair]?.timestamp))
    .filter(timestamp => Number.isFinite(timestamp) && timestamp > 0);

  const updatedAt = timestamps.length
    ? new Date(Math.max(...timestamps) * 1000)
    : new Date();

  const date = updatedAt.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });

  elements.rateStatus.textContent = `Cotação informada pela API: ${date}. Consulta automática a cada minuto.`;
}

function convert() {
  const fromCurrency = elements.from.value;
  const toCurrency = elements.to.value;
  const amountText = elements.amount.value;
  const amount = parseAmount(amountText);

  showMessage();

  if (amountText.trim() === "") {
    elements.fromValue.textContent = formatMoney(0, fromCurrency);
    elements.toValue.textContent = `${currencies[toCurrency].symbol} —`;
    return;
  }

  if (amount === null) {
    elements.fromValue.textContent = `${currencies[fromCurrency].symbol} —`;
    elements.toValue.textContent = `${currencies[toCurrency].symbol} —`;
    showMessage("Digite um valor válido e não negativo.", "error");
    return;
  }

  elements.fromValue.textContent = formatMoney(amount, fromCurrency);

  if (fromCurrency === toCurrency) {
    elements.toValue.textContent = formatMoney(amount, toCurrency);
    return;
  }

  if (!hasValidRates) {
    elements.toValue.textContent = `${currencies[toCurrency].symbol} —`;
    return;
  }

  const amountInBRL = amount * ratesInBRL[fromCurrency];
  const convertedAmount = amountInBRL / ratesInBRL[toCurrency];

  elements.toValue.textContent = formatMoney(convertedAmount, toCurrency);
}

async function fetchRates({ silent = false } = {}) {
  if (isFetchingRates) return false;

  isFetchingRates = true;
  if (!silent) elements.rateStatus.textContent = "Atualizando cotações...";

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(`${API_URL}?_=${Date.now()}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Falha ao consultar a API (${response.status}).`);
    }

    const data = await response.json();
    const nextRates = {
      BRL: 1,
      USD: getReferenceRate(data.USDBRL),
      EUR: getReferenceRate(data.EURBRL),
      GBP: getReferenceRate(data.GBPBRL)
    };

    if (!Object.values(nextRates).every(rate => Number.isFinite(rate) && rate > 0)) {
      throw new Error("A API retornou dados de cotação inválidos.");
    }

    ratesInBRL = nextRates;
    hasValidRates = true;
    lastFetchedAt = Date.now();

    updateRateTimestamp(data);
    setConnectionStatus(true);
    convert();
    return true;
  } catch (error) {
    console.error("Não foi possível atualizar as cotações:", error);

    setConnectionStatus(false);
    elements.rateStatus.textContent = hasValidRates
      ? "Sem conexão para atualizar. Exibindo a última cotação carregada."
      : "Não foi possível carregar as cotações. Verifique sua conexão e tente novamente.";

    if (!hasValidRates && elements.from.value !== elements.to.value) {
      elements.toValue.textContent = `${currencies[elements.to.value].symbol} —`;
    }

    return false;
  } finally {
    window.clearTimeout(timeout);
    isFetchingRates = false;
  }
}

function swapCurrencies() {
  const previousFrom = elements.from.value;
  elements.from.value = elements.to.value;
  elements.to.value = previousFrom;
  updateCurrencyLabels();
}

function toggleTheme() {
  const isLight = document.body.classList.toggle("light-theme");

  elements.themeToggle.setAttribute("aria-pressed", String(isLight));
  elements.themeToggle.setAttribute(
    "aria-label",
    isLight ? "Ativar tema escuro" : "Ativar tema claro"
  );

  try {
    localStorage.setItem("paulaconvert-theme", isLight ? "light" : "dark");
  } catch (error) {
    console.warn("Não foi possível salvar a preferência de tema.", error);
  }
}

function loadTheme() {
  try {
    const savedTheme = localStorage.getItem("paulaconvert-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const useLightTheme = savedTheme ? savedTheme === "light" : prefersLight;

    document.body.classList.toggle("light-theme", useLightTheme);
    elements.themeToggle.setAttribute("aria-pressed", String(useLightTheme));
    elements.themeToggle.setAttribute(
      "aria-label",
      useLightTheme ? "Ativar tema escuro" : "Ativar tema claro"
    );
  } catch (error) {
    console.warn("Não foi possível recuperar a preferência de tema.", error);
  }
}

function closeMobileMenu() {
  elements.nav.classList.remove("open");
  elements.menuToggle.setAttribute("aria-expanded", "false");
  elements.menuToggle.setAttribute("aria-label", "Abrir menu");
}

elements.form.addEventListener("submit", event => event.preventDefault());
elements.amount.addEventListener("input", convert);
elements.from.addEventListener("change", updateCurrencyLabels);
elements.to.addEventListener("change", updateCurrencyLabels);
elements.swap.addEventListener("click", swapCurrencies);
elements.themeToggle.addEventListener("click", toggleTheme);

elements.menuToggle.addEventListener("click", () => {
  const isOpen = elements.nav.classList.toggle("open");
  elements.menuToggle.setAttribute("aria-expanded", String(isOpen));
  elements.menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

elements.nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMobileMenu();
});

document.addEventListener("click", event => {
  const clickedInsideHeader = event.target.closest(".site-header");
  if (!clickedInsideHeader) closeMobileMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMobileMenu();
});

// Mantém o item do menu sincronizado com a seção que está na tela.
const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = elements.nav.querySelectorAll("a[href^='#']");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      navigationLinks.forEach(link => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isCurrent);

        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });

  pageSections.forEach(section => sectionObserver.observe(section));
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && Date.now() - lastFetchedAt >= UPDATE_INTERVAL) {
    fetchRates({ silent: true });
  }
});

window.addEventListener("focus", () => {
  if (Date.now() - lastFetchedAt >= UPDATE_INTERVAL) {
    fetchRates({ silent: true });
  }
});

loadTheme();
updateCurrencyLabels();
fetchRates();

window.setInterval(() => {
  if (!document.hidden) fetchRates({ silent: true });
}, UPDATE_INTERVAL);
