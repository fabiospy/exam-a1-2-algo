function dernierElement(tab) {
	if (tab.length == 0) {
		return null;
	}
    let total = ""
	for (let i = 0; i < tab.length; i++) {
        total = tab[i]
    }
    return total
}

dernierElement([10, 20, 30]); // Résultat attendu: 30
dernierElement(["JS", "HTML"]); // Résultat attendu: "HTML"
dernierElement([]); // Résultat attendu: null