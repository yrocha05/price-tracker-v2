const form = document.querySelector("#form");
const modeInputs = document.querySelectorAll('input[name="mode"]');
const knownPriceLabel = document.querySelector("#known-price-label");
const knownPriceInput = document.querySelector("#known-price");
const conditionLabel = document.querySelector("#condition-label");
const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function getSelectedMode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

function updateModeFields() {
  const mode = getSelectedMode();

  if (mode === "find-new") {
    knownPriceLabel.firstChild.textContent = "Preço do usado (R$)";
    knownPriceInput.placeholder = "Ex.: 1.800,00";
    conditionLabel.hidden = false;
  } else {
    knownPriceLabel.firstChild.textContent = "Preço de referência do novo (R$)";
    knownPriceInput.placeholder = "Ex.: 2.500,00";
    conditionLabel.hidden = true;
  }
}

modeInputs.forEach((input) => {
  input.addEventListener("change", updateModeFields);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const category = document.querySelector("#category").value;
  const mode = getSelectedMode();
  const knownPrice = Number(knownPriceInput.value);
  const condition = document.querySelector("#condition").value;
  const url = document.querySelector("#url").value.trim();

  if (!name || !Number.isFinite(knownPrice) || knownPrice <= 0) {
    return;
  }

  const isFindingNew = mode === "find-new";

  document.querySelector("#empty").hidden = true;
  document.querySelector("#output").hidden = false;
  document.querySelector("#status").textContent = "BUSCA NÃO CONECTADA";
  document.querySelector("#out-name").textContent = name;
  document.querySelector("#out-meta").textContent = [
    category,
    isFindingNew
      ? condition === "used" ? "usado" : "recondicionado"
      : "referência de preço",
    url ? "link informado" : ""
  ].filter(Boolean).join(" · ");

  document.querySelector("#known-label").textContent = isFindingNew
    ? "PREÇO DO USADO INFORMADO"
    : "PREÇO DE REFERÊNCIA INFORMADO";
  document.querySelector("#known-value").textContent = money.format(knownPrice);

  document.querySelector("#target-title").textContent = isFindingNew
    ? "Pesquisar o preço do produto novo"
    : "Encontrar anúncios usados abaixo da referência";

  document.querySelector("#target-description").textContent = isFindingNew
    ? "A próxima etapa é consultar lojas e fontes autorizadas para comparar o valor do novo com o usado."
    : "A próxima etapa é localizar ofertas reais, comparar o estado e os detalhes do produto e avaliar sinais de confiabilidade do anúncio.";

  const searchQuery = isFindingNew
    ? `${name} novo ${category}`
    : `${name} usado ${category}`;
  const searchUrl = isFindingNew
    ? `https://www.google.com/search?tbm=shop&hl=pt-BR&gl=br&q=${encodeURIComponent(searchQuery)}`
    : `https://www.google.com/search?hl=pt-BR&gl=br&q=${encodeURIComponent(`${searchQuery} comprar`)}`;
  const externalSearch = document.querySelector("#external-search");
  externalSearch.href = searchUrl;
  externalSearch.textContent = isFindingNew
    ? "Pesquisar produto novo no Google Shopping ↗"
    : "Pesquisar anúncios usados no Google ↗";

  document.querySelector("#integration-message").textContent = isFindingNew
    ? "O PriceTracker ainda não está conectado a catálogos de lojas. Nenhum preço novo será inventado: precisamos integrar fontes reais antes de apresentar resultados."
    : "O PriceTracker ainda não está conectado a marketplaces. A busca por ofertas e a análise de confiabilidade só poderão acontecer quando tivermos acesso a anúncios reais e dados verificáveis.";
});

updateModeFields();