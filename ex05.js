// ex05.js

function dernierElement(tab) {
 for (let i = tab.length - 1; i >= -1; i--) {
  return tab[i]
 }
}

dernierElement([10, 20, 30]); // Résultat attendu: 30
dernierElement(["JS", "HTML"]); // Résultat attendu: "HTML"
dernierElement([]); // Résultat attendu: null