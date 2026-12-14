/**
	{
		"api":1,
		"name":"Sentence Case",
		"description":"Converts text to sentence case.",
		"author":"ReBoop",
		"icon":"type",
		"tags":"sentence,case,convert"
	}
**/

function isLetter(ch) {
	return ch.toLowerCase() !== ch.toUpperCase();
}

function transform(text) {
	var lowered = text.toLowerCase();
	var result = "";
	var capitalizeNext = true;
	for (var i = 0; i < lowered.length; i++) {
		var ch = lowered.charAt(i);
		if (capitalizeNext && isLetter(ch)) {
			result += ch.toUpperCase();
			capitalizeNext = false;
		} else {
			result += ch;
			if (isLetter(ch)) {
				capitalizeNext = false;
			}
		}
		if ((ch === "." || ch === "!" || ch === "?") && i + 1 < lowered.length) {
			var next = lowered.charAt(i + 1);
			if (next === " " || next === "\t" || next === "\n" || next === "\r") {
				capitalizeNext = true;
			}
		}
	}
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid input for Sentence Case");
	}
}
