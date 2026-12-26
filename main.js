// main.js
import { analyserAir, comparerAir, genererRecommandation } from "./moteur.js";
import { ErreurValidation } from "./erreurs.js";

// Formulaire
const form = document.getElementById("formulaire");

// Erreur
const erreur = document.getElementById("erreur");

// Données intérieur
const temperatureInterieurInput = document.getElementById("temperature-interieur");
const humiditeInterieurInput = document.getElementById("humidite-interieur");

// Données extérieur
const temperatureExterieurInput = document.getElementById("temperature-exterieur");
const humiditeExterieurInput = document.getElementById("humidite-exterieur");

// Résultat
const conseil = document.getElementById("conseil");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
	event.preventDefault();

	erreur.textContent = "";
	conseil.textContent = "";
	message.textContent = "";

	try {
		const airInterieur = analyserAir(+temperatureInterieurInput.value, +humiditeInterieurInput.value);
		const airExterieur = analyserAir(+temperatureExterieurInput.value, +humiditeExterieurInput.value);

		const comparaison = comparerAir(airInterieur, airExterieur);
		const recommandation = genererRecommandation(comparaison);

		conseil.textContent = recommandation.conseil;
		message.textContent = recommandation.message;
	} catch (error) {
		if (error instanceof ErreurValidation) {
			erreur.textContent = "Erreur : " + error.message;
		} else {
			erreur.textContent = "Une erreur est survenue. Veuillez réessayer plus tard.";
			console.error(error);
		}
	}
});
