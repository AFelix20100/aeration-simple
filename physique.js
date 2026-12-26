// physique.js
/**
 * Calcule la pression de vapeur saturante (hPa)
 * selon les équations de Buck.
 *
 * @param {number} temperature Température en °C
 * @returns {number} Pression saturante en hPa
 */
export function calculerPressionSaturante(temperature) {
	if (temperature < 0) {
		return 6.1115 * Math.exp((23.036 - temperature / 333.7) * (temperature / (279.82 + temperature)));
	}

	return 6.1121 * Math.exp((18.678 - temperature / 234.5) * (temperature / (257.14 + temperature)));
}

/**
 * Calcule la pression réelle de vapeur.
 *
 * @param {number} pressionSaturante
 * @param {number} humiditeRelative
 * @returns {number} Pression Réelle en hPa
 */
export function calculerPressionReelle(pressionSaturante, humiditeRelative) {
	return pressionSaturante * (humiditeRelative / 100);
}

/**
 * Calcule l'humidité absolue
 *
 * @param {number} temperature
 * @param {number} pressionReelle
 * @returns {number} Humidité absolue en g/m³
 */
export function calculerHumiditeAbsolue(temperature, pressionReelle) {
	return (216.7 * pressionReelle) / (temperature + 273.15);
}

/**
 * Calcule le point de rosée selon la formule de Magnus
 * @param {number} temperature
 * @param {number} humiditeRelative
 * @returns {number} Point de rosée en °C
 */
export function calculerPointRosee(temperature, humiditeRelative) {
	const gamma = (17.62 * temperature) / (243.12 + temperature) + Math.log(humiditeRelative / 100);

	return (243.12 * gamma) / (17.62 - gamma);
}
