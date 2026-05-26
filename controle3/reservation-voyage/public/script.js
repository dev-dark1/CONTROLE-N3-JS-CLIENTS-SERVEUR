const form = document.querySelector("#form");
const nom = document.querySelector("#nom");
const destination = document.querySelector("#destination");
const date = document.querySelector("#date");
const personnes = document.querySelector("#personnes");
const transport = document.querySelector("#transport");
const telephone = document.querySelector("#telephone");
const message = document.querySelector("#message");
const zone = document.querySelector("#reservations");
const btnActualiser = document.querySelector("#btnActualiser");
const navbar = document.querySelector(".navbar");
const searchBtn = document.querySelector("#searchBtn");

const DEST_IMAGES = {
  Marrakech: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=500&q=75",
  Agadir: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=75",
  Dubai: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&q=75",
  Paris: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=500&q=75",
  Barcelone: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=75",
  Bali: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&q=75",
  default: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=75"
};

// Charger les reservations au debut
chargerReservations();

// Changer le style de la navbar pendant le scroll
window.addEventListener("scroll", function () {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Remplir le formulaire depuis la barre de recherche
searchBtn.addEventListener("click", function () {
  destination.value = document.querySelector("#searchDestination").value;
  transport.value = document.querySelector("#searchTransport").value;
  date.value = document.querySelector("#searchDate").value;
  personnes.value = document.querySelector("#searchPersonnes").value;
  scrollToForm();
});

// Ajouter une reservation
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Validation simple
  if (
    nom.value.trim() === "" ||
    destination.value.trim() === "" ||
    date.value === "" ||
    personnes.value === "" ||
    transport.value === "" ||
    telephone.value.trim() === ""
  ) {
    message.innerHTML = "Veuillez remplir tous les champs";
    return;
  }

  fetch("/reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nom: nom.value.trim(),
      destination: destination.value.trim(),
      date: date.value,
      personnes: personnes.value,
      transport: transport.value,
      telephone: telephone.value.trim()
    })
  })
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      message.innerHTML = data.message;
      form.reset();
      chargerReservations();
    })
    .catch(function () {
      message.innerHTML = "Erreur de connexion avec le serveur";
    });
});

// Bouton pour recharger la liste
btnActualiser.addEventListener("click", chargerReservations);

// Lire et afficher les reservations
function chargerReservations() {
  fetch("/reservations")
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      zone.innerHTML = "";

      if (data.length === 0) {
        zone.innerHTML = "<p>Aucune reservation enregistree.</p>";
        return;
      }

      data.forEach(function (item) {
        const image = DEST_IMAGES[item.destination] || DEST_IMAGES.default;

        zone.innerHTML += `
          <div class="card">
            <img src="${image}" alt="${item.destination}">
            <div class="card-info">
              <div class="card-top">
                ${iconeTransport(item.transport)}
                <span>${item.transport}</span>
              </div>
              <p><strong>Nom :</strong> ${item.nom}</p>
              <p><strong>Destination :</strong> ${item.destination}</p>
              <p><strong>Date :</strong> ${item.date}</p>
              <p><strong>Personnes :</strong> ${item.personnes}</p>
              <p><strong>Telephone :</strong> ${item.telephone}</p>
            </div>
          </div>
        `;
      });
    })
    .catch(function () {
      zone.innerHTML = "<p>Impossible de charger les reservations.</p>";
    });
}

function scrollToForm() {
  document.querySelector("#formulaire").scrollIntoView({ behavior: "smooth" });
}

function iconeTransport(type) {
  if (type === "Avion") {
    return `
      <svg viewBox="0 0 64 64">
        <path d="M60 20L44 28 36 12 28 16l8 16-20 8-4-8-8 4 4 16 16-4 4 8 8-4-4-8 20-8 8 4z"></path>
      </svg>
    `;
  }

  if (type === "Voiture") {
    return `
      <svg viewBox="0 0 64 64">
        <path d="M8 36l6-14h36l6 14"></path>
        <rect x="4" y="34" width="56" height="18" rx="4"></rect>
        <circle cx="16" cy="54" r="6"></circle>
        <circle cx="48" cy="54" r="6"></circle>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 64 64">
      <rect x="4" y="14" width="56" height="34" rx="4"></rect>
      <line x1="4" y1="34" x2="60" y2="34"></line>
      <circle cx="16" cy="54" r="6"></circle>
      <circle cx="48" cy="54" r="6"></circle>
    </svg>
  `;
}
