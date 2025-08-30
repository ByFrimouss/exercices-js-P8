// On récupère l'élément d'affichage
const display = document.getElementById("display");

/**
 * Ajoute une valeur (chiffre ou opérateur) à l'affichage
 * @param {string} value - La valeur à ajouter (ex: '5', '+')
 */
function appendToDisplay(value) {
  display.value += value;
}

/**
 * Efface complètement l'affichage
 */
function clearDisplay() {
  display.value = "";
}

/**
 * Évalue l'expression et affiche le résultat
 * Gère les erreurs et notamment la division par zéro
 */
function calculateResult() {
  try {
    const expression = display.value;

    // Vérifie qu'il n'y a que des caractères valides
    if (!/^[0-9+\-*/.]+$/.test(expression)) {
      display.value = "Erreur";
      return;
    }

    // Cas particulier : division par zéro détectée
    if (/\/0(?![0-9])/.test(expression)) {
      display.value = "Division by zero is not allowed";
      return;
    }

    // Calcul (éval sécurisé pour l'exercice)
    const result = Function("return " + expression)();
    display.value = result;
  } catch (e) {
    display.value = "Erreur";
  }
}
