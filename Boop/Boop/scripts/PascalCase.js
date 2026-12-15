/**
	{
		"api":1,
		"name":"Pascal Case",
		"description":"Converts text to PascalCase.",
		"author":"ReBoop",
		"icon":"camel",
		"tags":"pascal,case,convert"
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

function capitalizeWord(word) {
	var lower = word.toLowerCase();
	return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function transform(text) {
	var words = splitWords(text);
	var result = "";
	for (var i = 0; i < words.length; i++) {
		result += capitalizeWord(words[i]);
	}
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid input for Pascal Case");
	}
}
