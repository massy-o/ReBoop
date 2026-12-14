/**
	{
		"api":1,
		"name":"Remove Empty Lines",
		"description":"Removes empty and whitespace-only lines.",
		"author":"ReBoop",
		"icon":"broom",
		"tags":"empty,lines,remove,blank"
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
	var lines = splitLines(text);
	var result = [];
	for (var i = 0; i < lines.length; i++) {
		if (!/^\s*$/.test(lines[i])) {
			result.push(lines[i]);
		}
	}
	return result.join("\n");
}

function splitLines(text) {
	var parts = text.split("\n");
	var lines = [];
	for (var i = 0; i < parts.length; i++) {
		var line = parts[i];
		if (line.length > 0 && line.charCodeAt(line.length - 1) === 13) {
			line = line.slice(0, -1);
		}
		lines.push(line);
	}
	return lines;
}
