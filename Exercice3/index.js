// // ===========================
// // VERSION SIMPLE
// // ===========================

// // Ccalcule la moyenne d'un tableau de nombres
// function calculateAverage(numbers = []) {
//   // Vérifie si le tableau est vide ou non fourni
//   if (!numbers || numbers.length === 0) {
//     // On ne peut pas calculer la moyenne sans nombres
//     return "No numbers to calculate average";
//   }

//   // Calcule la somme de tous les éléments du tableau avec reduce
//   // acc : accumulateur, num : valeur courante
//   const sum = numbers.reduce((acc, num) => acc + num, 0);

//   // Retourne la moyenne : somme divisée par le nombre d'éléments
//   return sum / numbers.length;
// }

// // Exemples d'utilisation pour valider la fonction
// console.log(calculateAverage([5, 10, 15])); // 10
// console.log(calculateAverage([10, 20, 30, 20])); // 20
// console.log(calculateAverage()); // "No numbers to calculate average"

// // Export par défaut pour permettre les tests automatiques
// export default calculateAverage;

// ===========================
// VERSION OPTIMISÉE EN ES6
// ===========================

// Calcule la moyenne d'un tableau de nombres
// Utilisation d'une fonction fléchée + opérateur ternaire
const calculateAverage = (numbers = []) =>
  // Vérifie si le tableau est vide ou non fourni
  !numbers || numbers.length === 0
    ? "No numbers to calculate average"
    : numbers.reduce((acc, num) => acc + num, 0) / numbers.length;

// Exemples d'utilisation de la fonction
console.log(calculateAverage([5, 10, 15])); // retourne 10
console.log(calculateAverage([10, 20, 30, 20])); // retourne 20
console.log(calculateAverage()); // retourne "No numbers to calculate average"

export default calculateAverage;
