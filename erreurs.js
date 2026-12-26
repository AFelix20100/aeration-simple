// erreurs.js

export class ErreurValidation extends Error {
	constructor(message) {
		super(message);

		this.name = "ErreurValidation";
	}
}
