const API_URL = "https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10";

let personajes = null; // memoria local (optimización)
const resultado = document.getElementById("resultado");

// Función que obtiene datos SOLO una vez
function obtenerPersonajes() {
  if (personajes) {
    return Promise.resolve(personajes);
  }

  return fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      personajes = data;
      return personajes;
    });
}

// 1. Listar personajes
document.getElementById("btnListar").addEventListener("click", () => {
  obtenerPersonajes().then(data => {
    resultado.innerHTML = "";

    data.forEach(p => {
      resultado.innerHTML += `
        <div class="card">
          ID: ${p.id}<br>
          Nombre: ${p.name}<br>
          Especie: ${p.species}
        </div>
      `;
    });
  });
});

// 2. Agrupar por especie
document.getElementById("btnAgrupar").addEventListener("click", () => {
  obtenerPersonajes().then(data => {
    resultado.innerHTML = "";

    const agrupados = data.reduce((acc, p) => {
      if (!acc[p.species]) {
        acc[p.species] = [];
      }
      acc[p.species].push(p);
      return acc;
    }, {});

    Object.keys(agrupados).sort().forEach(especie => {
      resultado.innerHTML += `<h3>${especie}</h3>`;
      agrupados[especie].forEach(p => {
        resultado.innerHTML += `- ${p.name} (ID: ${p.id})<br>`;
      });
    });
  });
});

// 3. Ficha individual (Rick Sanchez)
document.getElementById("btnFicha").addEventListener("click", () => {
  obtenerPersonajes().then(data => {
    const rick = data.find(p => p.id === 1);

    resultado.innerHTML = `
      <div class="card">
        <h2>${rick.name}</h2>
        ID: ${rick.id}<br>
        Especie: ${rick.species}<br><br>
        <img src="${rick.image}" alt="${rick.name}">
      </div>
    `;
  });
});

document.getElementById("btnBuscar").addEventListener("click", () => {
  const id = Number(document.getElementById("inputId").value);

  if (!id) {
    resultado.innerHTML = "Ingresa un ID válido";
    return;
  }

  obtenerPersonajes().then(data => {
    const personaje = data.find(p => p.id === id);

    if (!personaje) {
      resultado.innerHTML = "Personaje no encontrado";
      return;
    }

    resultado.innerHTML = `
      <div class="card">
        <h2>${personaje.name}</h2>
        ID: ${personaje.id}<br>
        Especie: ${personaje.species}<br><br>
        <img src="${personaje.image}" alt="${personaje.name}">
      </div>
    `;
  });
});
