// // ===========================
// // VERSION SIMPLE AVEC SWITCH
// // ===========================

// // Fonction calculate : prend 2 nombres (a et b) et un opérateur mathématique
// export default function calculate(a, b, operator) {
//   // Convertit les valeurs en nombres (au cas où ce sont des strings)
//   a = Number(a);
//   b = Number(b);

//   switch (operator) {
//     case "+": // Addition
//       return a + b;

//     case "-": // Soustraction
//       return a - b;

//     case "*": // Multiplication
//       return a * b;

//     case "/": // Division
//       if (b === 0) {
//         // Cas particulier : division par zéro, renvoie un message d'erreur
//         return "Division by zero is not allowed";
//       }
//       return a / b;

//     default:
//       // Si l’opérateur n’est pas reconnu, renvoie un message d’erreur (ex: %, ^...)
//       return "Invalid operator";
//   }
// }

// // Exemples d'utilisation de la fonction
// console.log(calculate(5, 3, "+")); // Affiche 8
// console.log(calculate(10, 4, "-")); // Affiche 6
// console.log(calculate(7, 2, "*")); // Affiche 14
// console.log(calculate(12, 3, "/")); // Affiche 4
// console.log(calculate(8, 0, "/")); // Affiche "Division by zero is not allowed"
// console.log(calculate(4, 5, "%")); // Affiche "Invalid operator"

// ===========================
// VERSION OPTIMISÉE (ES6 MODERNE)
// ===========================

// Fonction calculate avec fonction fléchée
// → Syntaxe plus compacte que le switch

const calculate = (a, b, operator) => {
  // Convertit les valeurs en nombres (au cas où ce sont des strings)
  a = Number(a);
  b = Number(b);

  if (operator === "+") return a + b; // Addition
  if (operator === "-") return a - b; // Soustraction
  if (operator === "*") return a * b; // Multiplication
  if (operator === "/") {
    // J'utilise un opérateur ternaire pour vérifier la division par zéro
    return b === 0 ? "Division by zero is not allowed" : a / b;
  }

  // Si l’opérateur n’est pas reconnu
  return "Invalid operator";
};

// ===========================
// EXEMPLES D’UTILISATION
// ===========================
console.log(calculate(5, 3, "+")); // 8
console.log(calculate(10, 4, "-")); // 6
console.log(calculate(7, 2, "*")); // 14
console.log(calculate(12, 3, "/")); // 4
console.log(calculate(8, 0, "/")); // "Division by zero is not allowed"
console.log(calculate(4, 5, "%")); // "Invalid operator"

// Export par défaut → permet d’importer directement la fonction
export default calculate;
