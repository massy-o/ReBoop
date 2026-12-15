/**
	{
		"api":1,
		"name":"Sort Lines Descending",
		"description":"Sorts lines in descending alphabetical order.",
		"author":"ReBoop",
		"icon":"sort-characters",
		"tags":"sort,lines,descending"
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
	lines.sort(function (a, b) {
		if (a < b) {
			return 1;
		}
		if (a > b) {
			return -1;
		}
		return 0;
	});
	return lines.join("\n");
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
