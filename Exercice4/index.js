// ===========================
// CRÉATION DU PARAGRAPHE SEULEMENT AU
// MOMENT DU CLIC SUR LE BOUTON
// ===========================

// Sélectionne le bouton par son ID
const button = document.getElementById("myButton");

// Ajoute un événement "click" au bouton
button.addEventListener("click", () => {
  // Crée un paragraphe
  let message = document.querySelector("#message");
  if (!message) {
    message = document.createElement("p"); // crée un <p>
    message.id = "message"; // ajoute un ID pour éviter de le recréer à chaque clic
    button.insertAdjacentElement("afterend", message); // insère sous le bouton
  }

  // Change le texte du paragraphe
  message.textContent = "Bonjour, vous avez cliqué sur le bouton !";
});
