/**
	{
		"api":1,
		"name":"INI to JSON",
		"description":"Converts INI text to pretty JSON.",
		"author":"ReBoop",
		"icon":"table",
		"tags":"ini,json,convert"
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
	var result = Object.create(null);
	var current = result;
	for (var i = 0; i < lines.length; i++) {
		var raw = lines[i];
		var line = raw.trim();
		if (line === "") {
			continue;
		}
		var firstChar = line.charAt(0);
		if (firstChar === ";" || firstChar === "#") {
			continue;
		}
		if (firstChar === "[") {
			if (line.charAt(line.length - 1) !== "]") {
				throw new Error("Invalid INI section header: " + raw);
			}
			var name = line.slice(1, line.length - 1).trim();
			if (name === "") {
				throw new Error("Invalid INI section header (empty name): " + raw);
			}
			if (!Object.prototype.hasOwnProperty.call(result, name) || result[name] === null || typeof result[name] !== "object" || Array.isArray(result[name])) {
				result[name] = Object.create(null);
			}
			current = result[name];
			continue;
		}
		var eqIndex = line.indexOf("=");
		var colonIndex = line.indexOf(":");
		var idx = -1;
		if (eqIndex !== -1 && colonIndex !== -1) {
			idx = eqIndex < colonIndex ? eqIndex : colonIndex;
		} else if (eqIndex !== -1) {
			idx = eqIndex;
		} else {
			idx = colonIndex;
		}
		if (idx === -1) {
			throw new Error("Invalid INI line (expected key=value): " + raw);
		}
		var key = line.slice(0, idx).trim();
		if (key === "") {
			throw new Error("Invalid INI line (empty key): " + raw);
		}
		var value = line.slice(idx + 1).trim();
		current[key] = value;
	}
	return JSON.stringify(result, null, 2);
}
