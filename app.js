const form = document.querySelector("#form");
const modeInputs = document.querySelectorAll('input[name="mode"]');
const knownPriceLabel = document.querySelector("#known-price-label");
const knownPriceInput = document.querySelector("#known-price");
const conditionLabel = document.querySelector("#condition-label");
const submitButton = form.querySelector('button[type="submit"]');

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function getSelectedMode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

function updateModeFields() {
  const isFindingNew = getSelectedMode() === "find-new";

  knownPriceLabel.firstChild.textContent = isFindingNew
    ? "Preço do usado (R$)"
    : "Preço de referência do novo (R$)";

  knownPriceInput.placeholder = isFindingNew
    ? "Ex.: 1.800,00"
    : "Ex.: 2.500,00";

  conditionLabel.hidden = !isFindingNew;
}

function renderOffers(offers = []) {\n  const section = document.querySelector("#offers-section");\n  const list = document.querySelector("#offers-list");\n  const emptyState = document.querySelector("#no-offers");\n  list.replaceChildren();\n\n  if (!Array.isArray(offers) || offers.length === 0) {\n    section.hidden = true;\n    emptyState.hidden = false;\n    document.querySelector("#offers-count").textContent = "0 ofertas";\n    return;\n  }\n\n  emptyState.hidden = true;\n  section.hidden = false;\n  document.querySelector("#offers-count").textContent = `${offers.length} oferta(s)`;\n\n  offers.forEach((offer) => {\n    const card = document.createElement("article");\n    card.className = "offer-card";\n\n    const top = document.createElement("div");\n    top.className = "offer-card-top";\n    const merchant = document.createElement("b");\n    merchant.textContent = offer.merchant || "Loja não identificada";\n    const price = document.createElement("b");\n    price.className = "offer-price";\n    price.textContent = money.format(Number(offer.price));\n    top.append(merchant, price);\n\n    const meta = document.createElement("p");\n    meta.className = "offer-meta";\n    meta.textContent = [offer.condition, offer.shippingPrice != null ? `Frete: ${money.format(Number(offer.shippingPrice))}` : null, offer.collectedAt ? `Consultado em ${new Date(offer.collectedAt).toLocaleString("pt-BR")}` : null].filter(Boolean).join(" · ");\n    card.append(top, meta);\n\n    if (offer.productUrl) {\n      const link = document.createElement("a");\n      link.className = "offer-link";\n      link.href = offer.productUrl;\n      link.target = "_blank";\n      link.rel = "noopener noreferrer";\n      link.textContent = "Ver oferta na loja ↗";\n      card.append(link);\n    }\n    list.append(card);\n  });\n}\n\nfunction showError(message) {
  document.querySelector("#empty").hidden = true;
  document.querySelector("#output").hidden = false;
  document.querySelector("#status").textContent = "NÃO FOI POSSÍVEL REGISTRAR";
  document.querySelector("#out-name").textContent = "Não conseguimos concluir sua pesquisa";
  document.querySelector("#out-meta").textContent = "";
  document.querySelector("#known-label").textContent = "ERRO";
  document.querySelector("#known-value").textContent = "";
  document.querySelector("#target-title").textContent = "Verifique a conexão com o backend";
  document.querySelector("#target-description").textContent = message;
  document.querySelector("#external-search").hidden = true;\n  document.querySelector("#offers-section").hidden = true;\n  document.querySelector("#no-offers").hidden = true;
  document.querySelector("#integration-message").textContent =
    "Confira se o Spring Boot está em execução no Codespaces e tente novamente.";
}

modeInputs.forEach((input) => {
  input.addEventListener("change", updateModeFields);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const productName = document.querySelector("#name").value.trim();
  const category = document.querySelector("#category").value;
  const selectedMode = getSelectedMode();
  const knownPrice = Number(knownPriceInput.value);
  const conditionType = document.querySelector("#condition").value;
  const listingUrl = document.querySelector("#url").value.trim();

  if (!productName || !Number.isFinite(knownPrice) || knownPrice <= 0) {
    return;
  }

  const isFindingNew = selectedMode === "find-new";
  const requestBody = {
    productName,
    category,
    mode: isFindingNew ? "FIND_NEW" : "FIND_USED",
    knownPrice,
    conditionType: isFindingNew ? conditionType : null,
    listingUrl: listingUrl || null
  };

  submitButton.disabled = true;
  submitButton.textContent = "Registrando pesquisa...";

  try {
    const response = await fetch("/api/v1/comparisons", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    const result = await response.json();

    if (!response.ok) {
      const validationErrors = result.errors
        ? Object.values(result.errors).join(" ")
        : result.detail || "Confira os dados e tente novamente.";
      throw new Error(validationErrors);
    }

    document.querySelector("#empty").hidden = true;
    document.querySelector("#output").hidden = false;
    document.querySelector("#status").textContent = "PESQUISA REGISTRADA";
    document.querySelector("#out-name").textContent = result.productName;
    document.querySelector("#out-meta").textContent = [
      result.category,
      isFindingNew
        ? conditionType === "used" ? "usado" : "recondicionado"
        : "referência de preço",
      listingUrl ? "link informado" : ""
    ].filter(Boolean).join(" · ");

    document.querySelector("#known-label").textContent = isFindingNew
      ? "PREÇO DO USADO INFORMADO"
      : "PREÇO DE REFERÊNCIA INFORMADO";
    document.querySelector("#known-value").textContent = money.format(result.knownPrice);

    document.querySelector("#target-title").textContent = isFindingNew
      ? "Pesquisar o preço do produto novo"
      : "Encontrar anúncios usados abaixo da referência";
    document.querySelector("#target-description").textContent = result.message;

    const externalSearch = document.querySelector("#external-search");
    externalSearch.href = result.searchUrl;
    externalSearch.hidden = false;
    externalSearch.textContent = isFindingNew
      ? "Pesquisar produto novo no Google Shopping ↗"
      : "Pesquisar anúncios usados no Google ↗";

    document.querySelector("#integration-message").textContent =
      `Pesquisa #${result.searchId} salva no banco H2. A abertura do Google funciona, mas a importação automática de ofertas ainda será implementada.`;
  } catch (error) {
    showError(error.message || "O backend não respondeu.");
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Preparar busca <b>→</b>';
  }
});

updateModeFields();
