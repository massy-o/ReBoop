/**
	{
		"api":1,
		"name":"Toggle Case",
		"description":"Swaps the upper and lower case of every letter.",
		"author":"ReBoop",
		"icon":"flip",
		"tags":"toggle,case,invert"
	}
**/

function transform(text) {
	var result = "";
	for (var i = 0; i < text.length; i++) {
		var ch = text.charAt(i);
		var lower = ch.toLowerCase();
		var upper = ch.toUpperCase();
		if (lower === upper) {
			result += ch;
		} else if (ch === lower) {
			result += upper;
		} else {
			result += lower;
		}
	}
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid input for Toggle Case");
	}
}
