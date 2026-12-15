/**
	{
		"api":1,
		"name":"Remove Line Numbers",
		"description":"Removes leading line numbers from each line.",
		"author":"ReBoop",
		"icon":"scissors",
		"tags":"number,lines,remove"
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
		result.push(stripLineNumber(lines[i]));
	}
	return result.join("\n");
}

function stripLineNumber(line) {
	if (/^[ \t]*\[\d+\][ \t]?/.test(line)) {
		return line.replace(/^[ \t]*\[\d+\][ \t]?/, "");
	}
	var stripped = line.replace(/^[ \t]*\d+[ \t]*[.):][ \t]/, "");
	if (stripped !== line) {
		return stripped;
	}
	return line.replace(/^[ \t]*\d+[ \t]*[.)][ \t]*$/, "").replace(/^[ \t]*\d+[ \t]*:[ \t]*$/, "");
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
