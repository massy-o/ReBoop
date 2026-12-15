/**
	{
		"api":1,
		"name":"JSON Array to NDJSON",
		"description":"Converts a JSON array to newline-delimited JSON.",
		"author":"ReBoop",
		"icon":"table",
		"tags":"json,ndjson,convert"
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
	var data;
	try {
		data = JSON.parse(text);
	} catch (error) {
		throw new Error("Invalid JSON: " + error.message);
	}
	if (!Array.isArray(data)) {
		throw new Error("Input is not a JSON array.");
	}
	var lines = [];
	for (var i = 0; i < data.length; i++) {
		lines.push(JSON.stringify(data[i]));
	}
	return lines.join("\n");
}
