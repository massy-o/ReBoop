/**
	{
		"api":1,
		"name":"Sort Lines by Length",
		"description":"Sorts lines in ascending order by length, keeping the original order for equal lengths.",
		"author":"ReBoop",
		"icon":"sort-numbers",
		"tags":"sort,lines,length"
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
	var decorated = [];
	for (var i = 0; i < lines.length; i++) {
		decorated.push({ line: lines[i], length: lines[i].length, index: i });
	}
	decorated.sort(function (a, b) {
		if (a.length !== b.length) {
			return a.length - b.length;
		}
		return a.index - b.index;
	});
	var result = [];
	for (var j = 0; j < decorated.length; j++) {
		result.push(decorated[j].line);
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
