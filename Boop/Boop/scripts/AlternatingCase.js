/**
	{
		"api":1,
		"name":"Alternating Case",
		"description":"Alternates lower and upper case for each letter.",
		"author":"ReBoop",
		"icon":"type",
		"tags":"alternating,case,mock"
	}
**/

function transform(text) {
	var result = "";
	var useUpper = false;
	for (var i = 0; i < text.length; i++) {
		var ch = text.charAt(i);
		var lower = ch.toLowerCase();
		var upper = ch.toUpperCase();
		if (lower === upper) {
			result += ch;
		} else if (useUpper) {
			result += upper;
			useUpper = false;
		} else {
			result += lower;
			useUpper = true;
		}
	}
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid input for Alternating Case");
	}
}
