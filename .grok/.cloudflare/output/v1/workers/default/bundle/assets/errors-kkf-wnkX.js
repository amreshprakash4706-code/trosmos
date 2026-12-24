// src/lib/trosmos/errors.ts
var TrosmosError = class extends Error {
	status;
	code;
	constructor(status, message, code = "TROSMOS") {
		super(message);
		this.name = "TrosmosError";
		this.status = status;
		this.code = code;
	}
};
function fail(status, message, code) {
	throw new TrosmosError(status, message, code ?? httpCode(status));
}
function httpCode(status) {
	if (status === 400) return "VALIDATION";
	if (status === 401) return "UNAUTHORIZED";
	if (status === 403) return "FORBIDDEN";
	if (status === 404) return "NOT_FOUND";
	if (status === 409) return "CONFLICT";
	if (status === 413) return "PAYLOAD_TOO_LARGE";
	if (status === 429) return "RATE_LIMIT";
	if (status === 503) return "UNAVAILABLE";
	return "ERROR";
}
export { fail as n, TrosmosError as t };

//# sourceMappingURL=errors-kkf-wnkX.js.map