let currentUrl = "https://rickandmortyapi.com/api/character";
let nextUrl = null;
let prevUrl = null;
let allCharacters = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const cards = document.getElementById("cards");
const btnNext = document.getElementById("btnNext");
const btnPrev = document.getElementById("btnPrev");
const searchInput = document.getElementById("searchInput");
const speciesFilter = document.getElementById("speciesFilter");

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

async function loadCharacters(url) {
  const res = await fetch(url);
  const data = await res.json();

  nextUrl = data.info.next;
  prevUrl = data.info.prev;

  btnNext.disabled = !nextUrl;
  btnPrev.disabled = !prevUrl;

  allCharacters = data.results;
  fillSpeciesFilter(allCharacters);
  renderCards(allCharacters);
}

function fillSpeciesFilter(chars) {
  const species = [...new Set(chars.map(c => c.species))];
  speciesFilter.innerHTML = `<option value="">Todas las especies</option>`;
  species.forEach(s => {
    speciesFilter.innerHTML += `<option value="${s}">${s}</option>`;
  });
}

function renderCards(list) {
  cards.innerHTML = "";
  list.forEach(c => {
    const isFav = favorites.includes(c.id);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-id">#${c.id}</div>
      <div class="favorite">${isFav ? "★" : "☆"}</div>
      <img src="${c.image}">
      <div class="card-body">
        <h3>${c.name}</h3>
        <p>${c.species}</p>
      </div>
    `;

    card.querySelector(".favorite").onclick = e => {
      e.stopPropagation();
      toggleFavorite(c.id);
    };

    card.onclick = () => openModal(c);
    cards.appendChild(card);
  });
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(f => f !== id)
    : [...favorites, id];

  localStorage.setItem("favorites", JSON.stringify(favorites));
  renderCards(filterCharacters());
}

function filterCharacters() {
  return allCharacters.filter(c =>
    c.name.toLowerCase().includes(searchInput.value.toLowerCase()) &&
    (speciesFilter.value === "" || c.species === speciesFilter.value)
  );
}

searchInput.addEventListener("input", () => renderCards(filterCharacters()));
speciesFilter.addEventListener("change", () => renderCards(filterCharacters()));

btnNext.onclick = () => loadCharacters(nextUrl);
btnPrev.onclick = () => loadCharacters(prevUrl);

function openModal(c) {
  modalBody.innerHTML = `
    <img src="${c.image}">
    <h2>${c.name}</h2>
    <p><strong>Especie:</strong> ${c.species}</p>
    <p><strong>Estado:</strong> ${c.status}</p>
    <p><strong>Origen:</strong> ${c.origin.name}</p>
    <p><strong>Género:</strong> ${c.gender}</p>
  `;
  modal.classList.remove("hidden");
}

closeModal.onclick = () => modal.classList.add("hidden");
modal.onclick = e => e.target === modal && modal.classList.add("hidden");

loadCharacters(currentUrl);
