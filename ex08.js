// ex08.js

function compterChaine(tab) {
  let somme = 0
  for (let i = 0; i < tab.length; i++) {
    if (typeof tab[i] === 'string') {
      somme++
    }
  }
  return somme
}

compterChaine([4, 6, 8]); // Résultat attendu: 0
compterChaine(["toto", 6, "tutu"]); // Résultat attendu: 2
compterChaine([4, false, "nunu"]); // Résultat attendu: 1
