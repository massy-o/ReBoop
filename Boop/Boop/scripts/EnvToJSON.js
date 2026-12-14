/**
	{
		"api":1,
		"name":"Env to JSON",
		"description":"Converts dotenv KEY=value lines to JSON.",
		"author":"ReBoop",
		"icon":"term",
		"tags":"env,json,convert,dotenv"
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
	for (var i = 0; i < lines.length; i++) {
		var raw = lines[i];
		var line = raw.trim();
		if (line === "") {
			continue;
		}
		if (line.charAt(0) === "#") {
			continue;
		}
		if (line.indexOf("export ") === 0 || line.indexOf("export\t") === 0) {
			line = line.slice(7).trim();
		}
		var idx = line.indexOf("=");
		if (idx === -1) {
			throw new Error("Invalid env line (expected KEY=value): " + raw);
		}
		var key = line.slice(0, idx).trim();
		if (key === "") {
			throw new Error("Invalid env line (empty key): " + raw);
		}
		var value = line.slice(idx + 1).trim();
		if (value.length >= 2) {
			var first = value.charAt(0);
			var last = value.charAt(value.length - 1);
			if (first === '"' && last === '"') {
				value = unescapeDoubleQuoted(value.slice(1, value.length - 1));
			} else if (first === "'" && last === "'") {
				value = value.slice(1, value.length - 1);
			}
		}
		result[key] = value;
	}
	return JSON.stringify(result, null, 2);
}

function unescapeDoubleQuoted(value) {
	var result = "";
	for (var i = 0; i < value.length; i++) {
		var ch = value.charAt(i);
		if (ch === "\\" && i + 1 < value.length) {
			var next = value.charAt(i + 1);
			if (next === "n") {
				result += "\n";
				i++;
				continue;
			}
			if (next === "r") {
				result += "\r";
				i++;
				continue;
			}
			if (next === "t") {
				result += "\t";
				i++;
				continue;
			}
			if (next === '"') {
				result += '"';
				i++;
				continue;
			}
			if (next === "\\") {
				result += "\\";
				i++;
				continue;
			}
			result += "\\" + next;
			i++;
			continue;
		}
		result += ch;
	}
	return result;
}
