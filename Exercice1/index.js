// ===========================
// BOUCLES SIMPLE
// ===========================

// export default function pairNumbers(min, max) {
// // Création d'un tableau vide pour stocker les nombres pairs
// let result = [];

// // Boucle de min à max inclus
// for (let i = min; i <= max; i++) {
// // Vérifie si le nombre est pair (reste de la division par 2 = 0)
// if (i % 2 === 0) {
// // Ajoute le nombre pair à la fin du tableau
// result.push(i);
// }
// }
// // Convertit le tableau en chaîne de caractères avec les éléments séparés par des virgules
//   return result.join(",");
// }

// // Test
//  console.log(pairNumbers(1, 10)); // Affiche: 2,4,6,8,10

// ===========================
// BOUCLES PLUS RAPIDE AVEC ES6
// ===========================

export default function pairNumbers(min, max) {
  // Convertit les arguments en nombres si ce sont des chaînes
  min = Number(min);
  max = Number(max);

  // Calcul du premier nombre pair
  const start = min % 2 === 0 ? min : min + 1;

  // Tableau pour stocker les nombres pairs
  const result = [];

  // Boucle en sautant directement les nombres impairs
  for (let i = start; i <= max; i += 2) {
    result.push(i);
  }

  // Retourne une chaîne séparée par des virgules
  return result.join(",");
}

// Tests console
console.log(pairNumbers("1", "10")); // Affiche: 2,4,6,8,10
console.log(pairNumbers(1, 10)); // Affiche: 2,4,6,8,10
