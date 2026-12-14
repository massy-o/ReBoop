/**
	{
		"api":1,
		"name":"Unix Timestamp to ISO 8601",
		"description":"Converts a Unix timestamp in seconds (or milliseconds) to an ISO 8601 UTC date-time.",
		"author":"ReBoop",
		"icon":"watch",
		"tags":"timestamp,unix,iso,date"
	}
**/

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError(error && error.message ? error.message : "Invalid input.");
	}
}

function transform(text) {
	var trimmed = text.replace(/^\s+|\s+$/g, "");
	if (!/^-?[0-9]+$/.test(trimmed)) {
		throw new Error("Invalid Unix timestamp: expected an integer number of seconds (or milliseconds).");
	}
	var value = parseInt(trimmed, 10);
	var milliseconds = Math.abs(value) >= 100000000000 ? value : value * 1000;
	var date = new Date(milliseconds);
	if (isNaN(date.getTime())) {
		throw new Error("Invalid Unix timestamp: expected an integer number of seconds (or milliseconds).");
	}
	return date.toISOString();
}
