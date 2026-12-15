/**
	{
		"api":1,
		"name":"NDJSON to JSON Array",
		"description":"Converts newline-delimited JSON to a pretty JSON array.",
		"author":"ReBoop",
		"icon":"table",
		"tags":"ndjson,json,convert"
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
	var lines = text.split(/\r\n|\r|\n/);
	var values = [];
	for (var i = 0; i < lines.length; i++) {
		var line = lines[i];
		if (line.trim() === "") {
			continue;
		}
		try {
			values.push(JSON.parse(line));
		} catch (error) {
			throw new Error("Invalid JSON on line " + (i + 1) + ": " + error.message);
		}
	}
	return JSON.stringify(values, null, 2);
}
