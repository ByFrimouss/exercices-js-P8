// Sélection du formulaire et des champs
const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

// Création d'une zone de retour pour l'utilisateur
// aria-live permet aux lecteurs d’écran d’annoncer dynamiquement le message
const feedback = document.createElement("p");
feedback.setAttribute("aria-live", "polite");
feedback.style.marginTop = "1rem";
form.after(feedback);

// Écouteur d'événement sur la soumission du formulaire
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Empêche le rechargement de la page

  // Vérification simple des champs
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (!name || !email) {
    feedback.textContent = "Veuillez remplir tous les champs.";
    feedback.style.color = "red";
    return;
  }

  // Message de confirmation accessible
  feedback.textContent = `Merci ${name}, vos informations ont bien été envoyées !`;
  feedback.style.color = "green";

  // Réinitialisation du formulaire après soumission
  form.reset();
});
