/**
 * Écart minimum d'humidité absolue
 * pour considérer qu'une aération
 * apporte un bénéfice significatif.
 */
const SEUIL_AERATION = 0.5;

/**
 * Liste des types pour les messages
 */
const TYPES = {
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
            erreur: "La température n'est pas un nombre valide."
        };
    }

    if (!Number.isFinite(humiditeRelative)) {
        return {
            valide: false,
            erreur: "L'humidité relative saisie n'est pas un nombre valide."
        };
    }

    if (temperature > 60 || temperature < (-40)) {
        return {
            valide: false,
            erreur: "La température doit être comprise entre -40 et 60 °C"
        }
    }

    if (humiditeRelative > 100 || humiditeRelative <= 0) {
        return {
            valide: false,
            erreur: "La valeur de l'humidité relative doit être comprise entre 0 et 100%"
        };
    }

    return {
        valide: true,
    };
}

/**
 * Calcule la pression de vapeur saturante (hPa)
 * selon les équations de Buck.
 *
 * @param {number} temperature Température en °C
 * @returns {number} Pression saturante en hPa
 */
function calculerPressionSaturante(temperature) {
    if (temperature < 0) {
        return 6.1115 * Math.exp((23.036 - (temperature / 333.7)) * (temperature / (279.82 + temperature)));
    }

    return 6.1121 * Math.exp((18.678 - (temperature / 234.5)) * (temperature / (257.14 + temperature)));
}

/**
 * Calcule la pression réelle de vapeur.
 * @param {number} pressionSaturante 
 * @param {number} humiditeRelative 
 * @returns {number} Pression Réelle en hPa
 */
function calculerPressionReelle(pressionSaturante, humiditeRelative) {

    return pressionSaturante * (humiditeRelative / 100);
}

/**
 * 
 * @param {number} temperature 
 * @param {number} pressionReelle
 * @returns {number} Humidité absolue en g/m³
 */
function calculerHumiditeAbsolue(temperature, pressionReelle) {
    return (216.7 * pressionReelle) / (temperature + 273.15);
}

/**
 * 
 * @param {number} temperature 
 * @param {number} humiditeRelative 
 * @returns {number} Point de rosée en °C
 */
function calculerPointRosee(temperature, humiditeRelative) {
    const gamma = ((17.62 * temperature) / (243.12 + temperature)) + Math.log(humiditeRelative / 100);

    return (243.12 * gamma) / (17.62 - gamma);
}

/**
 * 
 * @param {number} temperature 
 * @param {number} humiditeRelative 
 * @returns {object} objet contenant les informations de l'air
 */
function analyserAir(temperature, humiditeRelative) {
    const validation = validerMesures(temperature, humiditeRelative);
    console.log(validation);

    if (!validation.valide) {
        throw new Error(validation.erreur);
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
function comparerAir(airInterieur, airExterieur) {
    const differenceHumiditeAbsolue = airInterieur.humiditeAbsolue - airExterieur.humiditeAbsolue;

    return {
        differenceHumiditeAbsolue,
    };
}

/**
 * Retrourne une recommandation suite à la comparaison des valeurs
 * @param {object} comparaison 
 * @returns {object}
 */
function genererRecommandation(comparaison) {
    
    const difference = comparaison.differenceHumiditeAbsolue;

    const ecart = Math.abs(difference);
    
    if (ecart <= SEUIL_AERATION) {
        return {
            conseil: "Aucun gain en ouvrant les fenêtres",
            message: "L'écart d'humidité absolue entre l'intérieur et l'extérieur est trop faible pour justifier une aération.",
            type: TYPES.INFO
        };
    }

    if (difference > 0) {
        return {
            conseil : "Ouvrir les fenêtres",
            message : `L'air extérieur contient ${ecart.toFixed(1)} g/m³ d'eau de moins que l'air intérieur`,
            type : TYPES.SUCCESS
        }
    }

    return {
        conseil : "Garder les fenêtres fermées",
        message : `L'air extérieur contient ${ecart.toFixed(1)} g/m³ d'eau de plus que l'air intérieur`,
        type : TYPES.WARNING
    }
}


// const airInterieur = analyserAir(20, 0);
// const airExterieur = analyserAir(20, 58);

// const comparaison = comparerAir(
//     airInterieur,
//     airExterieur
// );

// const recommandation = genererRecommandation(comparaison);

// console.log(airInterieur);
// console.log(airExterieur);
// console.log(comparaison);
// console.log(recommandation);

