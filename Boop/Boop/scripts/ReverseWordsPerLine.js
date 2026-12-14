/**
	{
		"api":1,
		"name":"Reverse Words in Each Line",
		"description":"Reverses the order of words in each line.",
		"author":"ReBoop",
		"icon":"flip",
		"tags":"reverse,words,lines"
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
		var trimmed = lines[i].trim();
		if (trimmed.length === 0) {
			result.push("");
		} else {
			var words = trimmed.split(/\s+/);
			words.reverse();
			result.push(words.join(" "));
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
