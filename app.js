import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {
  onValue,
  push,
  ref,
  remove,
  set,
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";
import { auth, db, isConfigured } from "./firebase-config.js";

const DEMO_PLANETS = {
  mercury: {
    id: "mercury",
    name: "Mercurio",
    tagline: "O mensageiro veloz, lapidado por extremos termicos.",
    overview:
      "Mercurio e o planeta mais proximo do Sol e apresenta crateras, escarpas e uma superficie rochosa que lembra a Lua. Seu ciclo orbital e curto, mas seus dias sao longos e marcados por variacoes bruscas de temperatura.",
    order: 1,
    diameterKm: 4879,
    distanceFromSunMillionKm: 57.9,
    orbitalPeriodDays: 88,
    moons: 0,
    averageTemperatureC: 167,
    atmosphere: "Exosfera tenue com sodio, oxigenio e hidrogenio",
    primaryColor: "#c7b9a1",
    secondaryColor: "#6d7185",
    symbol: "M",
    updatedAt: Date.now(),
  },
  earth: {
    id: "earth",
    name: "Terra",
    tagline: "Mundo oceanico, biosfera ativa e atmosfera protetora.",
    overview:
      "A Terra e o unico planeta conhecido com vida confirmada. Seus oceanos liquidos, campo magnetico e atmosfera rica em nitrogenio e oxigenio sustentam um equilibrio raro no Sistema Solar.",
    order: 3,
    diameterKm: 12742,
    distanceFromSunMillionKm: 149.6,
    orbitalPeriodDays: 365.25,
    moons: 1,
    averageTemperatureC: 15,
    atmosphere: "Nitrogenio, oxigenio e tracos de outros gases",
    primaryColor: "#4db6e5",
    secondaryColor: "#3cb371",
    symbol: "T",
    updatedAt: Date.now(),
  },
  saturn: {
    id: "saturn",
    name: "Saturno",
    tagline: "Gigante gasoso com aneis de gelo e poeira.",
    overview:
      "Saturno se destaca pelo vasto sistema de aneis e por sua baixa densidade media. Seu dossie mistura elegancia visual e uma dinamica atmosferica intensa, com ventos, tempestades e dezenas de luas catalogadas.",
    order: 6,
    diameterKm: 116460,
    distanceFromSunMillionKm: 1433.5,
    orbitalPeriodDays: 10759,
    moons: 146,
    averageTemperatureC: -140,
    atmosphere: "Hidrogenio e helio",
    primaryColor: "#d8b675",
    secondaryColor: "#8c6c42",
    symbol: "S",
    updatedAt: Date.now(),
  },
};

const SOL_DOSSIER = {
  id: "sol-dossier",
  name: "Sol",
  tagline: "A estrela central do Sistema Solar e fonte primaria de energia da vizinhanca planetaria.",
  overview:
    "O Sol e a estrela localizada no centro do Sistema Solar. Sua massa domina gravitacionalmente o sistema e sua radiacao sustenta os ciclos energeticos dos planetas e demais corpos em orbita.",
  order: 0,
  badge: "Estrela central",
  symbol: "S",
  primaryColor: "#f5b24b",
  secondaryColor: "#ff7c2d",
  fixed: true,
  dossierType: "star",
  stats: [
    ["Massa", "1,989 x 10^30 kg"],
    ["Raio", "696 342 km"],
    ["Densidade media", "1,409 g/cm^3"],
    ["Distancia da Terra", "149 600 000 km"],
  ],
  facts: [
    ["Luminosidade", "3,9 x 10^26 watts"],
    ["Temperatura superficial", "5,5 mil graus Celsius"],
    ["Temperatura central", "15 milhoes de graus Celsius"],
    ["Idade", "4,6 bilhoes de anos"],
    ["Composicao quimica", "91,2% hidrogenio, 8,7% helio, 0,078% oxigenio e 0,043% carbono"],
  ],
};

const SAGITTARIUS_A = {
  name: "Sagittarius A*",
  imageUrl: "https://www.chandra.harvard.edu/photo/2013/sgra_gas/sgra_gas_lg.jpg",
  distanceLightYears: "26.000",
  solarMasses: "4 milhoes",
  location: "Centro da Via Lactea",
  tagline: "Buraco negro supermassivo observado no coracao da nossa galaxia.",
  overview:
    "Sinal secreto captado no centro da Via Lactea. O dossie troca a orbita planetaria por uma anomalia gravitacional extrema, com gas aquecido e materia acelerada ao redor do horizonte de eventos.",
  observedBy: "Chandra + Hubble",
  dossierHighlight: "Gas quente sendo puxado para dentro",
  curiosity: "Menos de 1% do material capturado parece atingir o horizonte de eventos",
};

const SAGITTARIUS_TRIGGER = {
  buttonImageUrl: new URL("./assets/midia/blackhole.png", import.meta.url).href,
  audioUrl: new URL(
    "./assets/midia/O UNIVERSO CANTA PRA MIM - samuel wendel (youtube).mp3",
    import.meta.url
  ).href,
};

const SOL_TRIGGER = {
  buttonImageUrl: new URL("./assets/midia/solar.png", import.meta.url).href,
};

const SAGITTARIUS_MEDIA_CANDIDATES = [
  new URL("./assets/midia/sagittarius.gif", import.meta.url).href,
  SAGITTARIUS_A.imageUrl,
];

const LOCAL_PLANET_MEDIA = {
  mercurio: new URL("./assets/midia/gifmercurio.gif", import.meta.url).href,
  mercury: new URL("./assets/midia/gifmercurio.gif", import.meta.url).href,
  venus: new URL("./assets/midia/gifvenus.gif", import.meta.url).href,
  terra: new URL("./assets/midia/terragif.gif", import.meta.url).href,
  earth: new URL("./assets/midia/terragif.gif", import.meta.url).href,
  marte: new URL("./assets/midia/gifmarte.gif", import.meta.url).href,
  mars: new URL("./assets/midia/gifmarte.gif", import.meta.url).href,
  jupiter: new URL("./assets/midia/gifjupiter.gif", import.meta.url).href,
  saturno: new URL("./assets/midia/gifsaturno.gif", import.meta.url).href,
  saturn: new URL("./assets/midia/gifsaturno.gif", import.meta.url).href,
  urano: new URL("./assets/midia/gifurano.gif", import.meta.url).href,
  uranus: new URL("./assets/midia/gifurano.gif", import.meta.url).href,
  netuno: new URL("./assets/midia/gifnetuno.gif", import.meta.url).href,
  neptune: new URL("./assets/midia/gifnetuno.gif", import.meta.url).href,
  plutao: new URL("./assets/midia/plutao.png", import.meta.url).href,
  pluto: new URL("./assets/midia/plutao.png", import.meta.url).href,
  sol: new URL("./assets/midia/sol.png", import.meta.url).href,
  sun: new URL("./assets/midia/sol.png", import.meta.url).href,
};

const PLANET_VISUALS = {
  mercurio: {
    asset: "https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia00/pia00437/PIA00437.jpg",
    primaryColor: "#c7b9a1",
    secondaryColor: "#6d7185",
    imageFit: "cover",
    imagePosition: "left center",
  },
  mercury: {
    asset: "https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia00/pia00437/PIA00437.jpg",
    primaryColor: "#c7b9a1",
    secondaryColor: "#6d7185",
    imageFit: "cover",
    imagePosition: "left center",
  },
  venus: {
    asset: "https://science.nasa.gov/wp-content/uploads/2023/05/venus-single.png",
    primaryColor: "#df9a52",
    secondaryColor: "#875132",
    imageFit: "cover",
    imagePosition: "center center",
  },
  terra: {
    asset: "https://science.nasa.gov/wp-content/uploads/2024/03/earth-31326146966-o.gif",
    primaryColor: "#46ace3",
    secondaryColor: "#42b56e",
    imageFit: "cover",
    imagePosition: "center top",
  },
  earth: {
    asset: "https://science.nasa.gov/wp-content/uploads/2024/03/earth-31326146966-o.gif",
    primaryColor: "#46ace3",
    secondaryColor: "#42b56e",
    imageFit: "cover",
    imagePosition: "center top",
  },
  marte: {
    asset: "https://assets.science.nasa.gov/content/dam/science/psd/mars/downloadable_items/3/7/37983_mars-globe-valles-marineris-enhanced.jpg",
    primaryColor: "#d46f39",
    secondaryColor: "#82211d",
    imageFit: "cover",
    imagePosition: "center center",
  },
  mars: {
    asset: "https://assets.science.nasa.gov/content/dam/science/psd/mars/downloadable_items/3/7/37983_mars-globe-valles-marineris-enhanced.jpg",
    primaryColor: "#d46f39",
    secondaryColor: "#82211d",
    imageFit: "cover",
    imagePosition: "center center",
  },
  jupiter: {
    asset: "https://science.nasa.gov/wp-content/uploads/2024/03/jupiter-31325748356-o.gif",
    primaryColor: "#cf9f73",
    secondaryColor: "#8b5b43",
    imageFit: "cover",
    imagePosition: "center top",
  },
  saturno: {
    asset: "https://images-assets.nasa.gov/image/PIA05425/PIA05425~orig.jpg",
    primaryColor: "#d8b675",
    secondaryColor: "#8c6c42",
    imageFit: "contain",
    imagePosition: "center center",
  },
  saturn: {
    asset: "https://images-assets.nasa.gov/image/PIA05425/PIA05425~orig.jpg",
    primaryColor: "#d8b675",
    secondaryColor: "#8c6c42",
    imageFit: "contain",
    imagePosition: "center center",
  },
  urano: {
    asset: "./assets/planets/uranus.svg",
    primaryColor: "#8fd5db",
    secondaryColor: "#4d8b9b",
    imageFit: "cover",
    imagePosition: "center center",
  },
  uranus: {
    asset: "./assets/planets/uranus.svg",
    primaryColor: "#8fd5db",
    secondaryColor: "#4d8b9b",
    imageFit: "cover",
    imagePosition: "center center",
  },
  netuno: {
    asset: "./assets/planets/neptune.svg",
    primaryColor: "#4d86ff",
    secondaryColor: "#1b2f85",
    imageFit: "cover",
    imagePosition: "center center",
  },
  neptune: {
    asset: "./assets/planets/neptune.svg",
    primaryColor: "#4d86ff",
    secondaryColor: "#1b2f85",
    imageFit: "cover",
    imagePosition: "center center",
  },
  pluto: {
    asset: "./assets/planets/pluto.svg",
    primaryColor: "#b28a73",
    secondaryColor: "#5b4c56",
    imageFit: "cover",
    imagePosition: "center center",
  },
  plutao: {
    asset: "./assets/planets/pluto.svg",
    primaryColor: "#b28a73",
    secondaryColor: "#5b4c56",
    imageFit: "cover",
    imagePosition: "center center",
  },
};

const state = {
  demoMode: !isConfigured(),
  user: null,
  profile: null,
  planets: [],
  selectedPlanetId: null,
  activity: [],
  planetFilter: "",
  anomalyVisible: false,
  unsubPlanets: null,
  unsubActivity: null,
  unsubProfile: null,
  anomalyAudio: null,
  anomalyVisualUrl: SAGITTARIUS_A.imageUrl,
};

const refs = {
  statusChip: document.getElementById("statusChip"),
  setupNotice: document.getElementById("setupNotice"),
  authForms: document.getElementById("authForms"),
  accountPanel: document.getElementById("accountPanel"),
  accountName: document.getElementById("accountName"),
  accountEmail: document.getElementById("accountEmail"),
  accountRole: document.getElementById("accountRole"),
  accountHint: document.getElementById("accountHint"),
  loginForm: document.getElementById("loginForm"),
  registerForm: document.getElementById("registerForm"),
  logoutButton: document.getElementById("logoutButton"),
  summaryList: document.getElementById("summaryList"),
  heroKicker: document.getElementById("heroKicker"),
  planetName: document.getElementById("planetName"),
  planetTagline: document.getElementById("planetTagline"),
  planetOrbitBadge: document.getElementById("planetOrbitBadge"),
  heroStage: document.getElementById("heroStage"),
  anomalyBackdrop: document.getElementById("anomalyBackdrop"),
  heroAccretionRing: document.getElementById("heroAccretionRing"),
  heroAccretionRingOuter: document.getElementById("heroAccretionRingOuter"),
  planetCore: document.getElementById("planetCore"),
  planetImage: document.getElementById("planetImage"),
  planetSymbol: document.getElementById("planetSymbol"),
  planetOverview: document.getElementById("planetOverview"),
  favoriteButton: document.getElementById("favoriteButton"),
  sunButton: document.getElementById("sunButton"),
  signalButton: document.getElementById("signalButton"),
  detailPanel: document.querySelector(".detail-panel"),
  detailKicker: document.getElementById("detailKicker"),
  detailTitle: document.getElementById("detailTitle"),
  statsGrid: document.getElementById("statsGrid"),
  factsList: document.getElementById("factsList"),
  planetRail: document.getElementById("planetRail"),
  favoritesList: document.getElementById("favoritesList"),
  planetSearch: document.getElementById("planetSearch"),
  adminPanel: document.getElementById("adminPanel"),
  planetForm: document.getElementById("planetForm"),
  deletePlanetButton: document.getElementById("deletePlanetButton"),
  resetPlanetButton: document.getElementById("resetPlanetButton"),
  activityList: document.getElementById("activityList"),
  planetId: document.getElementById("planetId"),
  planetFormName: document.getElementById("planetFormName"),
  planetFormTagline: document.getElementById("planetFormTagline"),
  planetFormOverview: document.getElementById("planetFormOverview"),
  planetFormOrder: document.getElementById("planetFormOrder"),
  planetFormDiameter: document.getElementById("planetFormDiameter"),
  planetFormDistance: document.getElementById("planetFormDistance"),
  planetFormOrbit: document.getElementById("planetFormOrbit"),
  planetFormMoons: document.getElementById("planetFormMoons"),
  planetFormTemp: document.getElementById("planetFormTemp"),
  planetFormAtmosphere: document.getElementById("planetFormAtmosphere"),
  planetFormPrimaryColor: document.getElementById("planetFormPrimaryColor"),
  planetFormSecondaryColor: document.getElementById("planetFormSecondaryColor"),
  planetFormSymbol: document.getElementById("planetFormSymbol"),
};

const numberFormatter = new Intl.NumberFormat("pt-BR");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatNumber(value, suffix = "") {
  if (value === null || value === undefined || value === "") return "--";
  return `${numberFormatter.format(value)}${suffix}`;
}

function formatDate(value) {
  if (!value) return "sem registro";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(value);
}

function slugifyPlanetName(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
}

function hexToRgbString(hex) {
  const normalized = String(hex ?? "").replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return "211, 181, 119";

  const integer = Number.parseInt(normalized, 16);
  const red = (integer >> 16) & 255;
  const green = (integer >> 8) & 255;
  const blue = integer & 255;
  return `${red}, ${green}, ${blue}`;
}

function isGenericPlanetPalette(primaryColor, secondaryColor) {
  return (
    String(primaryColor || "").toLowerCase() === "#d3b577" &&
    String(secondaryColor || "").toLowerCase() === "#6f90d8"
  );
}

function getPlanetVisual(planet = {}) {
  const key = slugifyPlanetName(planet.name);
  const match = PLANET_VISUALS[key] || null;
  const localAsset = LOCAL_PLANET_MEDIA[key] || "";
  const shouldUseKnownPalette =
    match && (!planet.primaryColor || !planet.secondaryColor || isGenericPlanetPalette(planet.primaryColor, planet.secondaryColor));

  return {
    asset: localAsset || match?.asset || "",
    primaryColor: shouldUseKnownPalette ? match.primaryColor : planet.primaryColor || match?.primaryColor || "#d3b577",
    secondaryColor: shouldUseKnownPalette ? match.secondaryColor : planet.secondaryColor || match?.secondaryColor || "#6f90d8",
    imageFit: localAsset ? "contain" : match?.imageFit || "cover",
    imagePosition: match?.imagePosition || "center center",
  };
}

function applyPlanetImage(planet) {
  const visual = getPlanetVisual(planet);
  const hasAsset = Boolean(visual.asset);

  refs.planetCore.style.setProperty("--planet-primary", visual.primaryColor);
  refs.planetCore.style.setProperty("--planet-secondary", visual.secondaryColor);
  refs.planetCore.classList.toggle("has-image", hasAsset);
  refs.planetImage.classList.toggle("hidden", !hasAsset);

  if (hasAsset) {
    refs.planetImage.src = visual.asset;
    refs.planetImage.alt = `Ilustracao de ${planet.name}`;
    refs.planetImage.style.objectFit = visual.imageFit;
    refs.planetImage.style.objectPosition = visual.imagePosition;
  } else {
    refs.planetImage.removeAttribute("src");
    refs.planetImage.alt = "";
  }
}

function showNotice(message = "", visible = false) {
  refs.setupNotice.textContent = message;
  refs.setupNotice.classList.toggle("is-visible", visible);
}

function resolveImageUrl(candidates) {
  return new Promise((resolve) => {
    const [current, ...rest] = candidates;

    if (!current) {
      resolve("");
      return;
    }

    const image = new Image();
    image.onload = () => resolve(current);
    image.onerror = () => {
      resolveImageUrl(rest).then(resolve);
    };
    image.src = current;
  });
}

function ensureAnomalyAudio() {
  if (state.anomalyAudio) return state.anomalyAudio;

  const audio = new Audio(SAGITTARIUS_TRIGGER.audioUrl);
  audio.preload = "auto";
  audio.volume = 0.9;
  state.anomalyAudio = audio;
  return audio;
}

async function playAnomalyAudio() {
  const audio = ensureAnomalyAudio();
  audio.pause();
  audio.currentTime = 0;
  await audio.play();
}

function stopAnomalyAudio() {
  if (!state.anomalyAudio) return;
  state.anomalyAudio.pause();
  state.anomalyAudio.currentTime = 0;
}

function getFavoriteIds() {
  return Object.keys(state.profile?.favorites || {});
}

function getDiscoveryIds() {
  return Object.keys(state.profile?.discoveries || {});
}

function getSelectedPlanet() {
  const dossiers = getAllDossiers();
  return dossiers.find((planet) => planet.id === state.selectedPlanetId) ?? dossiers[0] ?? null;
}

function getAllDossiers() {
  const planetsWithoutSunDuplicate = state.planets.filter((planet) => slugifyPlanetName(planet.name) !== "sol");
  return sortPlanets([SOL_DOSSIER, ...planetsWithoutSunDuplicate]);
}

function getRailDossiers() {
  return getAllDossiers().filter((planet) => !planet.fixed);
}

function getFilteredPlanets() {
  const query = state.planetFilter.trim().toLowerCase();
  const dossiers = getRailDossiers();
  if (!query) return dossiers;

  return dossiers.filter((planet) => {
    const haystack = `${planet.name || ""} ${planet.tagline || ""} ${planet.atmosphere || ""} ${planet.overview || ""}`.toLowerCase();
    return haystack.includes(query);
  });
}

function getDossierBadge(planet) {
  if (!planet) return "Sem dados";
  if (planet.badge) return planet.badge;
  return `${planet.order}ª orbita`;
}

function isAdmin() {
  return state.profile?.role === "admin";
}

function updateStatusChip() {
  if (state.demoMode) {
    refs.statusChip.textContent = "Modo demonstracao";
    return;
  }

  if (!state.user) {
    refs.statusChip.textContent = "Aguardando login";
    return;
  }

  refs.statusChip.textContent = isAdmin() ? "Sessao admin ativa" : "Sessao user ativa";
}

function renderAuthState() {
  const hasUser = Boolean(state.user);
  refs.authForms.classList.toggle("hidden", hasUser);
  refs.accountPanel.classList.toggle("hidden", !hasUser);

  if (!hasUser) return;

  const name = state.profile?.name || state.user?.displayName || "Operador orbital";
  const email = state.user?.email || "sem email";
  const role = state.profile?.role || "sem cargo";
  refs.accountName.textContent = name;
  refs.accountEmail.textContent = email;
  refs.accountRole.textContent = role;
  refs.accountHint.textContent = isAdmin()
    ? "Voce pode cadastrar, editar e remover planetas, alem de consultar /admin-data."
    : "Voce pode consultar todos os planetas autenticados no dossie.";
}

function renderSummary() {
  const selected = getSelectedPlanet();
  const cards = [
    {
      label: "Modo atual",
      value: state.demoMode ? "Demonstracao" : state.user ? "Conectado" : "Visitante",
      caption: state.demoMode ? "Preencha firebase-config.js para ativar o banco." : "Auth + Realtime Database",
    },
    {
      label: "Cargo",
      value: state.profile?.role || (state.demoMode ? "preview" : "nao definido"),
      caption: "Campo lido de /users/{uid}/role",
    },
    {
      label: "Planetas",
      value: formatNumber(getAllDossiers().length),
      caption: "Itens disponiveis no dossie",
    },
    {
      label: "Selecao atual",
      value: selected ? getDossierBadge(selected) : "--",
      caption: selected ? selected.name : "sem selecao",
    },
    {
      label: "Ultima atualizacao",
      value: selected ? formatDate(selected.updatedAt) : "--",
      caption: "Registro do dossie",
    },
    {
      label: "Atividade admin",
      value: formatNumber(state.activity.length),
      caption: "Logs em /admin-data/activity",
    },
    {
      label: "Favoritos",
      value: formatNumber(getFavoriteIds().length),
      caption: "Salvos em /users/{uid}/favorites",
    },
    {
      label: "Sinais profundos",
      value: formatNumber(getDiscoveryIds().length),
      caption: "Easter eggs descobertos",
    },
  ];

  refs.summaryList.innerHTML = cards
    .map(
      (card) => `
        <article class="summary-card">
          <small>${escapeHtml(card.label)}</small>
          <strong>${escapeHtml(card.value)}</strong>
          <small>${escapeHtml(card.caption)}</small>
        </article>
      `
    )
    .join("");
}

function renderFavoritesList() {
  if (!state.user) {
    refs.favoritesList.innerHTML =
      '<p class="form-caption">Entre com uma conta para montar sua propria colecao de favoritos.</p>';
    return;
  }

  const favorites = getFavoriteIds()
    .map((planetId) => getAllDossiers().find((planet) => planet.id === planetId))
    .filter(Boolean);

  if (!favorites.length) {
    refs.favoritesList.innerHTML =
      '<p class="form-caption">Nenhum favorito salvo ainda. Use o botao de favoritar no planeta em destaque.</p>';
    return;
  }

  refs.favoritesList.innerHTML = favorites
    .map(
      (planet) => `
        <article class="favorite-item">
          <strong>${escapeHtml(planet.name)}</strong>
          <small>${escapeHtml(planet.tagline)}</small>
        </article>
      `
    )
    .join("");
}

function renderPlanetDetail() {
  if (state.anomalyVisible) {
    renderSagittariusDetail();
    return;
  }

  const planet = getSelectedPlanet();

  if (planet?.dossierType === "star") {
    renderSunDetail(planet);
    return;
  }

  if (!planet) {
    refs.heroKicker.textContent = "Planeta selecionado";
    refs.detailKicker.textContent = "Ficha tecnica";
    refs.detailTitle.textContent = "Dados do planeta";
    refs.planetName.textContent = "Sem planetas";
    refs.planetTagline.textContent = "Nenhum dossie encontrado no banco.";
    refs.planetOrbitBadge.textContent = "Sem dados";
    refs.planetOverview.textContent = "Cadastre um planeta para iniciar o catalogo.";
    refs.planetSymbol.textContent = "?";
    refs.planetCore.classList.remove("has-image");
    refs.planetCore.classList.remove("is-anomaly");
    refs.planetImage.classList.add("hidden");
    refs.planetImage.removeAttribute("src");
    refs.anomalyBackdrop.classList.add("hidden");
    refs.heroAccretionRing.classList.add("hidden");
    refs.heroAccretionRingOuter.classList.add("hidden");
    refs.heroStage.classList.remove("is-anomaly");
    refs.heroStage.classList.remove("is-anomaly-media");
    refs.detailPanel.classList.remove("is-anomaly");
    refs.planetCore.classList.remove("hidden");
    refs.statsGrid.innerHTML = "";
    refs.factsList.innerHTML = "";
    return;
  }

  const visual = getPlanetVisual(planet);
  refs.heroKicker.textContent = "Planeta selecionado";
  refs.detailKicker.textContent = "Ficha tecnica";
  refs.detailTitle.textContent = "Dados do planeta";
  refs.planetName.textContent = planet.name;
  refs.planetTagline.textContent = planet.tagline;
  refs.planetOrbitBadge.textContent = `${planet.order}ª orbita`;
  refs.planetOverview.textContent = planet.overview;
  refs.planetSymbol.textContent = planet.symbol || planet.name.charAt(0).toUpperCase();
  refs.heroStage.classList.remove("is-anomaly");
  refs.detailPanel.classList.remove("is-anomaly");
  refs.anomalyBackdrop.classList.add("hidden");
  refs.heroAccretionRing.classList.add("hidden");
  refs.heroAccretionRingOuter.classList.add("hidden");
  refs.planetCore.classList.remove("is-anomaly");
  refs.heroStage.classList.remove("is-anomaly-media");
  refs.planetCore.classList.remove("hidden");
  refs.planetCore.style.setProperty("--planet-primary", visual.primaryColor);
  refs.planetCore.style.setProperty("--planet-secondary", visual.secondaryColor);
  applyPlanetImage(planet);

  const stats = [
    ["Diametro", formatNumber(planet.diameterKm, " km")],
    ["Distancia do Sol", formatNumber(planet.distanceFromSunMillionKm, " mi km")],
    ["Periodo orbital", formatNumber(planet.orbitalPeriodDays, " dias")],
    ["Luas conhecidas", formatNumber(planet.moons)],
  ];

  refs.statsGrid.innerHTML = stats
    .map(
      ([label, value]) => `
        <article class="stat-card">
          <small>${escapeHtml(label)}</small>
          <strong>${escapeHtml(value)}</strong>
        </article>
      `
    )
    .join("");

  const facts = [
    ["Temperatura media", `${formatNumber(planet.averageTemperatureC)} °C`],
    ["Atmosfera", planet.atmosphere || "--"],
    ["Simbolo", planet.symbol || "--"],
    ["Atualizado em", formatDate(planet.updatedAt)],
  ];

  refs.factsList.innerHTML = facts
    .map(
      ([label, value]) => `
        <article class="fact-card">
          <small>${escapeHtml(label)}</small>
          <strong>${escapeHtml(value)}</strong>
        </article>
      `
    )
    .join("");
}

function renderSagittariusDetail() {
  const usingAnimatedVisual = /\.gif($|\?)/i.test(state.anomalyVisualUrl);

  refs.heroKicker.textContent = "Sinal profundo";
  refs.detailKicker.textContent = "Anomalia catalogada";
  refs.detailTitle.textContent = "Dados da singularidade";
  refs.planetName.textContent = SAGITTARIUS_A.name;
  refs.planetTagline.textContent = SAGITTARIUS_A.tagline;
  refs.planetOrbitBadge.textContent = "Anomalia central";
  refs.planetOverview.textContent = SAGITTARIUS_A.overview;
  refs.planetSymbol.textContent = "";

  refs.heroStage.classList.add("is-anomaly");
  refs.heroStage.classList.toggle("is-anomaly-media", usingAnimatedVisual);
  refs.detailPanel.classList.add("is-anomaly");
  refs.anomalyBackdrop.src = state.anomalyVisualUrl;
  refs.anomalyBackdrop.alt = `Visualizacao de ${SAGITTARIUS_A.name}`;
  refs.anomalyBackdrop.classList.remove("hidden");
  refs.heroAccretionRing.classList.toggle("hidden", usingAnimatedVisual);
  refs.heroAccretionRingOuter.classList.toggle("hidden", usingAnimatedVisual);
  refs.planetCore.classList.remove("has-image");
  refs.planetCore.classList.toggle("is-anomaly", !usingAnimatedVisual);
  refs.planetCore.classList.toggle("hidden", usingAnimatedVisual);
  refs.planetImage.classList.add("hidden");
  refs.planetImage.removeAttribute("src");
  refs.planetCore.style.removeProperty("--planet-primary");
  refs.planetCore.style.removeProperty("--planet-secondary");

  const stats = [
    ["Tipo", "Buraco negro supermassivo"],
    ["Distancia", `~${SAGITTARIUS_A.distanceLightYears} anos-luz`],
    ["Massa", `~${SAGITTARIUS_A.solarMasses} de massas solares`],
    ["Localizacao", SAGITTARIUS_A.location],
  ];

  refs.statsGrid.innerHTML = stats
    .map(
      ([label, value]) => `
        <article class="stat-card">
          <small>${escapeHtml(label)}</small>
          <strong>${escapeHtml(value)}</strong>
        </article>
      `
    )
    .join("");

  const facts = [
    ["Observado por", SAGITTARIUS_A.observedBy],
    ["Destaque do dossie", SAGITTARIUS_A.dossierHighlight],
    ["Curiosidade", SAGITTARIUS_A.curiosity],
  ];

  refs.factsList.innerHTML = facts
    .map(
      ([label, value]) => `
        <article class="fact-card">
          <small>${escapeHtml(label)}</small>
          <strong>${escapeHtml(value)}</strong>
        </article>
      `
    )
    .join("");
}

function renderSunDetail(planet) {
  const visual = getPlanetVisual(planet);

  refs.heroKicker.textContent = "Estrela selecionada";
  refs.detailKicker.textContent = "Ficha tecnica";
  refs.detailTitle.textContent = "Dados do Sol";
  refs.planetName.textContent = planet.name;
  refs.planetTagline.textContent = planet.tagline;
  refs.planetOrbitBadge.textContent = getDossierBadge(planet);
  refs.planetOverview.textContent = planet.overview;
  refs.planetSymbol.textContent = planet.symbol || "S";
  refs.heroStage.classList.remove("is-anomaly");
  refs.heroStage.classList.remove("is-anomaly-media");
  refs.detailPanel.classList.remove("is-anomaly");
  refs.anomalyBackdrop.classList.add("hidden");
  refs.heroAccretionRing.classList.add("hidden");
  refs.heroAccretionRingOuter.classList.add("hidden");
  refs.planetCore.classList.remove("is-anomaly");
  refs.planetCore.classList.remove("hidden");
  refs.planetCore.style.setProperty("--planet-primary", visual.primaryColor);
  refs.planetCore.style.setProperty("--planet-secondary", visual.secondaryColor);
  applyPlanetImage(planet);

  refs.statsGrid.innerHTML = planet.stats
    .map(
      ([label, value]) => `
        <article class="stat-card">
          <small>${escapeHtml(label)}</small>
          <strong>${escapeHtml(value)}</strong>
        </article>
      `
    )
    .join("");

  refs.factsList.innerHTML = planet.facts
    .map(
      ([label, value]) => `
        <article class="fact-card">
          <small>${escapeHtml(label)}</small>
          <strong>${escapeHtml(value)}</strong>
        </article>
      `
    )
    .join("");
}

function renderPlanetRail() {
  const visiblePlanets = getFilteredPlanets();

  if (!visiblePlanets.length) {
    refs.planetRail.innerHTML =
      '<p class="form-caption">Nenhum planeta encontrado com esse filtro. Tente outro termo.</p>';
    return;
  }

  refs.planetRail.innerHTML = visiblePlanets
    .map(
      (planet) => {
        const visual = getPlanetVisual(planet);
        return `
        <button
          type="button"
          class="planet-pill ${planet.id === state.selectedPlanetId ? "is-active" : ""}"
          data-planet-id="${escapeHtml(planet.id)}"
          style="--planet-primary:${escapeHtml(visual.primaryColor)}; --planet-secondary:${escapeHtml(visual.secondaryColor)}; --planet-primary-rgb:${escapeHtml(
            hexToRgbString(visual.primaryColor)
          )}; --planet-secondary-rgb:${escapeHtml(hexToRgbString(visual.secondaryColor))};"
        >
          <div class="planet-dot"></div>
          <h3>${escapeHtml(planet.name)}</h3>
          <p>${escapeHtml(planet.tagline)}</p>
          <small>${escapeHtml(getDossierBadge(planet))}</small>
        </button>
      `;
      }
    )
    .join("");

  refs.planetRail.querySelectorAll("[data-planet-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedPlanetId = button.dataset.planetId;
      renderAll();
      const selected = getSelectedPlanet();
      if (isAdmin()) fillPlanetForm(selected?.fixed ? null : selected);
    });
  });
}

function renderActivity() {
  if (!isAdmin()) {
    refs.activityList.innerHTML = '<p class="form-caption">Logs visiveis apenas para administradores.</p>';
    return;
  }

  if (!state.activity.length) {
    refs.activityList.innerHTML = '<p class="form-caption">Nenhuma acao registrada ainda.</p>';
    return;
  }

  refs.activityList.innerHTML = state.activity
    .slice(0, 6)
    .map(
      (entry) => `
        <article class="activity-item">
          <div>
            <strong>${escapeHtml(entry.action || "acao")}</strong>
            <small>${escapeHtml(entry.description || "Sem descricao")}</small>
          </div>
          <small>${escapeHtml(formatDate(entry.timestamp))}</small>
        </article>
      `
    )
    .join("");
}

function fillPlanetForm(planet = undefined) {
  if (planet === null || !isAdmin()) {
    refs.planetForm.reset();
    refs.planetId.value = "";
    refs.deletePlanetButton.classList.add("hidden");
    refs.planetFormPrimaryColor.value = "#d3b577";
    refs.planetFormSecondaryColor.value = "#6f90d8";
    return;
  }

  const item = planet ?? getSelectedPlanet();
  if (!item || item.fixed) {
    refs.planetForm.reset();
    refs.planetId.value = "";
    refs.deletePlanetButton.classList.add("hidden");
    refs.planetFormPrimaryColor.value = "#d3b577";
    refs.planetFormSecondaryColor.value = "#6f90d8";
    return;
  }
  const visual = getPlanetVisual(item);

  refs.planetId.value = item.id;
  refs.planetFormName.value = item.name || "";
  refs.planetFormTagline.value = item.tagline || "";
  refs.planetFormOverview.value = item.overview || "";
  refs.planetFormOrder.value = item.order || "";
  refs.planetFormDiameter.value = item.diameterKm || "";
  refs.planetFormDistance.value = item.distanceFromSunMillionKm || "";
  refs.planetFormOrbit.value = item.orbitalPeriodDays || "";
  refs.planetFormMoons.value = item.moons || "";
  refs.planetFormTemp.value = item.averageTemperatureC ?? "";
  refs.planetFormAtmosphere.value = item.atmosphere || "";
  refs.planetFormPrimaryColor.value = visual.primaryColor;
  refs.planetFormSecondaryColor.value = visual.secondaryColor;
  refs.planetFormSymbol.value = item.symbol || "";
  refs.deletePlanetButton.classList.remove("hidden");
}

function syncPlanetFormColorsFromName() {
  const name = refs.planetFormName.value.trim();
  if (!name) return;

  const visual = getPlanetVisual({ name });
  refs.planetFormPrimaryColor.value = visual.primaryColor;
  refs.planetFormSecondaryColor.value = visual.secondaryColor;
}

function renderFavoriteButton() {
  const planet = getSelectedPlanet();
  const visible = Boolean(state.user && planet && !state.anomalyVisible && !planet.fixed);
  refs.favoriteButton.classList.toggle("hidden", !visible);

  if (!visible) return;

  const active = getFavoriteIds().includes(planet.id);
  refs.favoriteButton.classList.toggle("is-active", active);
  refs.favoriteButton.textContent = active ? "Remover dos favoritos" : "Favoritar planeta";
}

function renderSunButton() {
  const selected = getSelectedPlanet();
  const isSunSelected = !state.anomalyVisible && selected?.id === SOL_DOSSIER.id;
  refs.sunButton.classList.toggle("is-active", isSunSelected);
  refs.sunButton.setAttribute(
    "aria-label",
    isSunSelected ? "Dossie do Sol aberto" : "Abrir dossie do Sol"
  );
}

function renderAnomalyPanel() {
  refs.signalButton.classList.toggle("is-active", state.anomalyVisible);
  refs.signalButton.setAttribute(
    "aria-label",
    state.anomalyVisible ? "Ocultar dossie secreto do Sagittarius A*" : "Abrir dossie secreto do Sagittarius A*"
  );
}

function renderAdminPanel() {
  refs.adminPanel.classList.toggle("hidden", !isAdmin());
  if (isAdmin()) {
    const selected = getSelectedPlanet();
    fillPlanetForm(selected?.fixed ? null : selected);
  }
}

function renderAll() {
  updateStatusChip();
  renderAuthState();
  renderSummary();
  renderPlanetDetail();
  renderPlanetRail();
  renderFavoriteButton();
  renderSunButton();
  renderFavoritesList();
  renderAnomalyPanel();
  renderAdminPanel();
  renderActivity();
}

function sortPlanets(items) {
  return items.sort((a, b) => {
    if (a.fixed && !b.fixed) return -1;
    if (!a.fixed && b.fixed) return 1;
    if ((a.order ?? 0) !== (b.order ?? 0)) return (a.order ?? 0) - (b.order ?? 0);
    return String(a.name || "").localeCompare(String(b.name || ""), "pt-BR");
  });
}

function mapSnapshotToPlanets(snapshotValue) {
  const source = snapshotValue || {};
  return sortPlanets(
    Object.entries(source).map(([id, planet]) => ({
      id,
      ...planet,
    }))
  );
}

function resetSubscriptions() {
  if (state.unsubPlanets) state.unsubPlanets();
  if (state.unsubActivity) state.unsubActivity();
  if (state.unsubProfile) state.unsubProfile();
  state.unsubPlanets = null;
  state.unsubActivity = null;
  state.unsubProfile = null;
  state.activity = [];
}

function subscribeToProfile(uid) {
  state.unsubProfile = onValue(ref(db, `users/${uid}`), (snapshot) => {
    const wasAdmin = isAdmin();
    state.profile = snapshot.exists() ? snapshot.val() : null;
    const isNowAdmin = isAdmin();

    if (!state.profile) {
      showNotice(
        `Usuario autenticado sem perfil em /users/${uid}. Cadastre name, email e role para concluir o acesso.`,
        true
      );
    } else {
      showNotice("", false);
    }

    if (wasAdmin !== isNowAdmin) {
      if (state.unsubActivity) state.unsubActivity();
      state.unsubActivity = null;
      state.activity = [];
      if (isNowAdmin) subscribeToActivity();
    }

    renderAll();
  });
}

function subscribeToPlanets() {
  state.unsubPlanets = onValue(ref(db, "planets"), (snapshot) => {
    state.planets = mapSnapshotToPlanets(snapshot.val());
    if (!state.planets.some((planet) => planet.id === state.selectedPlanetId)) {
      state.selectedPlanetId = state.planets[0]?.id ?? null;
    }
    renderAll();
  });
}

function subscribeToActivity() {
  if (!isAdmin()) return;

  state.unsubActivity = onValue(ref(db, "admin-data/activity"), (snapshot) => {
    const source = snapshot.val() || {};
    state.activity = Object.entries(source)
      .map(([id, item]) => ({ id, ...item }))
      .sort((a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0));
    renderAll();
  });
}

async function writeAdminActivity(action, description) {
  if (!isAdmin()) return;

  const logRef = push(ref(db, "admin-data/activity"));
  await set(logRef, {
    action,
    description,
    timestamp: Date.now(),
    actorUid: state.user.uid,
    actorEmail: state.user.email || "",
  });
}

async function handleLogin(event) {
  event.preventDefault();
  try {
    showNotice("", false);
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    await signInWithEmailAndPassword(auth, email, password);
    refs.loginForm.reset();
  } catch (error) {
    showNotice(`Falha ao entrar: ${error.message}`, true);
  }
}

async function handleRegister(event) {
  event.preventDefault();
  try {
    showNotice("", false);
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const credentials = await createUserWithEmailAndPassword(auth, email, password);

    await set(ref(db, `users/${credentials.user.uid}`), {
      name,
      email,
      role: "user",
      createdAt: Date.now(),
    });

    refs.registerForm.reset();
  } catch (error) {
    showNotice(`Falha ao criar conta: ${error.message}`, true);
  }
}

async function handleLogout() {
  await signOut(auth);
}

async function toggleFavoriteSelectedPlanet() {
  if (!state.user || state.demoMode) {
    showNotice("Conecte o Firebase e faca login para salvar favoritos pessoais.", true);
    return;
  }

  const planet = getSelectedPlanet();
  if (!planet) return;

  const favoriteRef = ref(db, `users/${state.user.uid}/favorites/${planet.id}`);
  const alreadyFavorite = getFavoriteIds().includes(planet.id);

  try {
    if (alreadyFavorite) {
      await remove(favoriteRef);
    } else {
      await set(favoriteRef, {
        name: planet.name,
        savedAt: Date.now(),
      });
    }
  } catch (error) {
    showNotice(`Falha ao atualizar favoritos: ${error.message}`, true);
  }
}

function openSunDossier() {
  state.anomalyVisible = false;
  stopAnomalyAudio();
  state.selectedPlanetId = SOL_DOSSIER.id;
  renderAll();
}

async function toggleAnomalyPanel(forceValue = null) {
  const nextVisible = typeof forceValue === "boolean" ? forceValue : !state.anomalyVisible;
  const opening = nextVisible && !state.anomalyVisible;
  state.anomalyVisible = nextVisible;
  renderAnomalyPanel();

  if (!state.anomalyVisible) {
    stopAnomalyAudio();
    return;
  }

  if (opening) {
    try {
      await playAnomalyAudio();
    } catch (error) {
      showNotice(`Nao foi possivel tocar o audio secreto: ${error.message}`, true);
    }
  }

  if (!state.user || state.demoMode) return;

  try {
    await set(ref(db, `users/${state.user.uid}/discoveries/sagittarius-a`), {
      title: SAGITTARIUS_A.name,
      discoveredAt: Date.now(),
    });
  } catch (error) {
    showNotice(`Falha ao registrar descoberta: ${error.message}`, true);
  }
}

function readPlanetForm() {
  const name = refs.planetFormName.value.trim();
  const visual = getPlanetVisual({
    name,
    primaryColor: refs.planetFormPrimaryColor.value,
    secondaryColor: refs.planetFormSecondaryColor.value,
  });
  return {
    name,
    tagline: refs.planetFormTagline.value.trim(),
    overview: refs.planetFormOverview.value.trim(),
    order: Number(refs.planetFormOrder.value),
    diameterKm: Number(refs.planetFormDiameter.value),
    distanceFromSunMillionKm: Number(refs.planetFormDistance.value),
    orbitalPeriodDays: Number(refs.planetFormOrbit.value),
    moons: Number(refs.planetFormMoons.value),
    averageTemperatureC: Number(refs.planetFormTemp.value),
    atmosphere: refs.planetFormAtmosphere.value.trim(),
    primaryColor: visual.primaryColor,
    secondaryColor: visual.secondaryColor,
    symbol: refs.planetFormSymbol.value.trim().slice(0, 3).toUpperCase() || name.charAt(0).toUpperCase(),
    updatedAt: Date.now(),
    createdBy: state.user.uid,
  };
}

async function handlePlanetSubmit(event) {
  event.preventDefault();
  if (!isAdmin()) return;

  try {
    showNotice("", false);
    const existingId = refs.planetId.value;
    const planetId = existingId || push(ref(db, "planets")).key;
    const existingPlanet = state.planets.find((planet) => planet.id === planetId);
    const payload = {
      ...readPlanetForm(),
      createdAt: existingPlanet?.createdAt || Date.now(),
    };

    await set(ref(db, `planets/${planetId}`), payload);
    await writeAdminActivity(
      existingId ? "planet_update" : "planet_create",
      `${payload.name} ${existingId ? "atualizado" : "cadastrado"} por ${state.user.email}`
    );

    state.selectedPlanetId = planetId;
    fillPlanetForm(state.planets.find((planet) => planet.id === planetId) || { id: planetId, ...payload });
  } catch (error) {
    showNotice(`Falha ao salvar planeta: ${error.message}`, true);
  }
}

async function handlePlanetDelete() {
  if (!isAdmin()) return;
  const planetId = refs.planetId.value;
  const planet = state.planets.find((item) => item.id === planetId);
  if (!planetId || !planet) return;

  try {
    await remove(ref(db, `planets/${planetId}`));
    await writeAdminActivity("planet_delete", `${planet.name} removido por ${state.user.email}`);
    refs.planetForm.reset();
    refs.deletePlanetButton.classList.add("hidden");
  } catch (error) {
    showNotice(`Falha ao remover planeta: ${error.message}`, true);
  }
}

function bindEvents() {
  refs.loginForm.addEventListener("submit", handleLogin);
  refs.registerForm.addEventListener("submit", handleRegister);
  refs.logoutButton.addEventListener("click", handleLogout);
  refs.favoriteButton.addEventListener("click", toggleFavoriteSelectedPlanet);
  refs.sunButton.addEventListener("click", openSunDossier);
  refs.signalButton.addEventListener("click", () => toggleAnomalyPanel());
  refs.planetSearch.addEventListener("input", (event) => {
    state.planetFilter = event.target.value || "";
    renderPlanetRail();
  });
  refs.planetForm.addEventListener("submit", handlePlanetSubmit);
  refs.deletePlanetButton.addEventListener("click", handlePlanetDelete);
  refs.resetPlanetButton.addEventListener("click", () => fillPlanetForm(null));
  refs.planetFormName.addEventListener("input", syncPlanetFormColorsFromName);
  refs.planetFormName.addEventListener("blur", syncPlanetFormColorsFromName);
}

async function initFirebaseMode() {
  onAuthStateChanged(auth, async (user) => {
    resetSubscriptions();
    state.user = user;
    state.profile = null;
    state.planets = [];

    if (!user) {
      showNotice(
        "Entre com uma conta existente ou crie um usuario comum. Para testar admin, marque o role como admin em /users/{uid}/role.",
        true
      );
      renderAll();
      return;
    }

    try {
      subscribeToProfile(user.uid);
      subscribeToPlanets();
      renderAll();
    } catch (error) {
      showNotice(`Erro ao sincronizar dados: ${error.message}`, true);
      renderAll();
    }
  });
}

function initDemoMode() {
  state.planets = mapSnapshotToPlanets(DEMO_PLANETS);
  state.selectedPlanetId = state.planets[0]?.id ?? null;
  const triggerImage = refs.signalButton.querySelector(".signal-button-image");
  if (triggerImage) triggerImage.src = SAGITTARIUS_TRIGGER.buttonImageUrl;
  refs.loginForm.querySelectorAll("input, button").forEach((element) => {
    element.disabled = true;
  });
  refs.registerForm.querySelectorAll("input, button").forEach((element) => {
    element.disabled = true;
  });
  showNotice(
    "Modo demonstracao ativo. Para conectar ao seu projeto Firebase, preencha o arquivo firebase-config.js com as credenciais do projeto que voce ja possui.",
    true
  );
  renderAll();
}

async function init() {
  bindEvents();
  const sunTriggerImage = refs.sunButton.querySelector(".signal-button-image");
  if (sunTriggerImage) sunTriggerImage.src = SOL_TRIGGER.buttonImageUrl;
  const triggerImage = refs.signalButton.querySelector(".signal-button-image");
  if (triggerImage) triggerImage.src = SAGITTARIUS_TRIGGER.buttonImageUrl;
  state.anomalyVisualUrl = (await resolveImageUrl(SAGITTARIUS_MEDIA_CANDIDATES)) || SAGITTARIUS_A.imageUrl;

  if (state.demoMode) {
    initDemoMode();
    return;
  }

  initFirebaseMode();
}

init();
