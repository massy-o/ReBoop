/**
	{
		"api":1,
		"name":"path/case",
		"description":"Converts text to path/case.",
		"author":"ReBoop",
		"icon":"type",
		"tags":"path,case,convert"
	}
**/

function splitWords(text) {
	var spaced = text.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
	spaced = spaced.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
	var parts = spaced.split(/[^A-Za-z0-9]+/);
	var words = [];
	for (var i = 0; i < parts.length; i++) {
		if (parts[i] !== "") {
			words.push(parts[i]);
		}
	}
	return words;
}

function transform(text) {
	var words = splitWords(text);
	var result = "";
	for (var i = 0; i < words.length; i++) {
		if (i > 0) {
			result += "/";
		}
		result += words[i].toLowerCase();
	}
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid input for path/case");
	}
}
