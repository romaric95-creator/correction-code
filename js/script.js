function Carte(titre, prix, caracteristiques) {
  const card = document.createElement("div");
  card.className = "pricing";

  const featuresHTML = caracteristiques
    .map(item => `<li>${item}</li>`)
    .join("");

  card.innerHTML = `
    <h2 class="title">${titre}</h2>
    <p class="price">${prix}</p>
    <ul class="features">${featuresHTML}</ul>
    <button class="btn">Démarrer l'essai</button>
  `;

  return card;
}

// Exemple d'utilisation
const app = document.getElementById("app");

const carte1 = Carte(
  "Forfait de base",
  "9,99 $/mois",
  [
    "1 Go de stockage",
    "Assistance de base",
    "Toutes les fonctionnalités principales"
  ]
);

app.appendChild(carte1);