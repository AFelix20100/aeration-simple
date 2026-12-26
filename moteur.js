// moteur.js
import { ErreurValidation } from "./erreurs.js";
import {
	calculerPressionSaturante,
	calculerPressionReelle,
	calculerHumiditeAbsolue,
	calculerPointRosee,
} from "./physique.js";

/**
 * Écart minimum d'humidité absolue
 * pour considérer qu'une aération
 * apporte un bénéfice significatif.
 */
const SEUIL_AERATION = 0.5;

/**
 * Liste des types pour les messages
 */
export const TYPES = {
	INFO: "INFO",
	SUCCESS: "SUCCESS",
	WARNING: "WARNING",
};

/**
 * Permet de vérifier que les valeurs saisies sont conformes.
 *
 * @param {number} temperature
 * @param {number} humiditeRelative
 * @returns {{valide: boolean, erreur?: string}}
 */
function validerMesures(temperature, humiditeRelative) {
	if (!Number.isFinite(temperature)) {
		return {
			valide: false,
			erreur: "La température n'est pas un nombre valide.",
		};
	}

	if (!Number.isFinite(humiditeRelative)) {
		return {
			valide: false,
			erreur: "L'humidité relative saisie n'est pas un nombre valide.",
		};
	}

	if (temperature > 60 || temperature < -40) {
		return {
			valide: false,
			erreur: "La température doit être comprise entre -40 et 60 °C",
		};
	}

	if (humiditeRelative > 100 || humiditeRelative <= 0) {
		return {
			valide: false,
			erreur: "La valeur de l'humidité relative doit être comprise entre 0 et 100%",
		};
	}

	return {
		valide: true,
	};
}

/**
 * Calcule et retourne tout les paramètres permettant de comparer l'air
 *
 * @param {number} temperature
 * @param {number} humiditeRelative
 * @returns {object} objet contenant les informations de l'air
 */
export function analyserAir(temperature, humiditeRelative) {
	const validation = validerMesures(temperature, humiditeRelative);

	if (!validation.valide) {
		throw new ErreurValidation(validation.erreur);
	}

	const pressionSaturante = calculerPressionSaturante(temperature);
	const pressionReelle = calculerPressionReelle(pressionSaturante, humiditeRelative);
	const humiditeAbsolue = calculerHumiditeAbsolue(temperature, pressionReelle);
	const pointRosee = calculerPointRosee(temperature, humiditeRelative);

	return {
		temperature,
		humiditeRelative,
		pressionSaturante,
		pressionReelle,
		humiditeAbsolue,
		pointRosee,
	};
}

/**
 * * Compare l'air intérieur et l'air extérieur
 *
 * Si le résultat est positif alors l'air extérieur est plus sec sinon il est plus humide.
 * @param {object} airInterieur
 * @param {object} airExterieur
 * @returns {object}
 */
export function comparerAir(airInterieur, airExterieur) {
	const differenceHumiditeAbsolue = airInterieur.humiditeAbsolue - airExterieur.humiditeAbsolue;

	return {
		differenceHumiditeAbsolue,
	};
}

/**
 * Retourne une recommandation suite à la comparaison des valeurs
 * @param {object} comparaison
 * @returns {object}
 */
export function genererRecommandation(comparaison) {
	const difference = comparaison.differenceHumiditeAbsolue;

	const ecart = Math.abs(difference);

	if (ecart <= SEUIL_AERATION) {
		return {
			conseil: "Aucun gain en ouvrant les fenêtres",
			message:
				"L'écart d'humidité absolue entre l'intérieur et l'extérieur est trop faible pour justifier une aération.",
			type: TYPES.INFO,
		};
	}

	if (difference > 0) {
		return {
			conseil: "Ouvrir les fenêtres",
			message: `L'air extérieur contient ${ecart.toFixed(1)} g/m³ d'eau de moins que l'air intérieur`,
			type: TYPES.SUCCESS,
		};
	}

	return {
		conseil: "Garder les fenêtres fermées",
		message: `L'air extérieur contient ${ecart.toFixed(1)} g/m³ d'eau de plus que l'air intérieur`,
		type: TYPES.WARNING,
	};
}
