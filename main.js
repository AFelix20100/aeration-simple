// main.js
import { analyserAir, comparerAir, genererRecommandation } from "./moteur.js";
import { ErreurValidation } from "./erreurs.js";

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
const conseil = document.getElementById("conseil");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
	event.preventDefault();

	try {
		const airInterieur = analyserAir(+temperatureInterieurInput.value, +humiditeInterieurInput.value);
		const airExterieur = analyserAir(+temperatureExterieurInput.value, +humiditeExterieurInput.value);

		const comparaison = comparerAir(airInterieur, airExterieur);
		const recommandation = genererRecommandation(comparaison);

		conseil.textContent = recommandation.conseil;
		message.textContent = recommandation.message;
	} catch (error) {
		if (error instanceof ErreurValidation) {
			alert(error.message);
		} else {
			alert("Une erreur est survenue. Veuillez réessayer plus tard.");
			console.error(error);
		}
		// TODO: Afficher le message d'erreur directement dans la div resultat pour ne pas bloquer la page.
	}
});
