// main.js
import { analyserAir, comparerAir, genererRecommandation, TYPES } from "./moteur.js";

// Formulaire
const form = document.getElementById("formulaire");

// Données intérieur
const temperatureInterieurInput = document.getElementById("temperature-interieur");
const humiditeInterieurInput = document.getElementById("humidite-interieur");

// Données extérieur
const temperatureExterieurInput = document.getElementById("temperature-exterieur");
const humiditeExterieurInput = document.getElementById("humidite-exterieur");

// Résultat
const resultat = document.getElementById("resultat");

form.addEventListener("submit", (event) => {
	event.preventDefault();
	console.log(humiditeExterieurInput.value);

	const airInterieur = analyserAir(+temperatureInterieurInput.value, +humiditeInterieurInput.value);
	const airExterieur = analyserAir(+temperatureExterieurInput.value, +humiditeExterieurInput.value);

	const comparaison = comparerAir(airInterieur, airExterieur);
	const recommandation = genererRecommandation(comparaison);

	resultat.textContent = recommandation.conseil
	console.log(airInterieur, airExterieur, recommandation);
});
