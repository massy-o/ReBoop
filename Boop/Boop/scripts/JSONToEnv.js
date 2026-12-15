/**
	{
		"api":1,
		"name":"JSON to Env",
		"description":"Converts a flat JSON object to dotenv KEY=value lines.",
		"author":"ReBoop",
		"icon":"term",
		"tags":"json,env,convert,dotenv"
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
	if (data === null || typeof data !== "object" || Array.isArray(data)) {
		throw new Error("Input is not a JSON object.");
	}
	var lines = [];
	var keys = Object.keys(data);
	for (var i = 0; i < keys.length; i++) {
		var key = keys[i];
		var value = data[key];
		var stringValue;
		if (value === null || value === undefined) {
			stringValue = "";
		} else if (typeof value === "object") {
			stringValue = JSON.stringify(value);
		} else {
			stringValue = String(value);
		}
		lines.push(key + "=" + formatEnvValue(stringValue));
	}
	return lines.join("\n");
}

function formatEnvValue(stringValue) {
	if (/[\s#"\\]/.test(stringValue)) {
		var escaped = stringValue
			.replace(/\\/g, "\\\\")
			.replace(/"/g, '\\"')
			.replace(/\n/g, "\\n")
			.replace(/\r/g, "\\r")
			.replace(/\t/g, "\\t");
		return '"' + escaped + '"';
	}
	return stringValue;
}
