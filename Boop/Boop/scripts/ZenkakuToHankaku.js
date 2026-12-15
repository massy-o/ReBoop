/**
	{
		"api":1,
		"name":"全角→半角 (Zenkaku to Hankaku)",
		"description":"Converts fullwidth ASCII characters and fullwidth spaces to their halfwidth equivalents.",
		"author":"ReBoop",
		"icon":"translation",
		"tags":"zenkaku,hankaku,japanese,fullwidth"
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
	var result = "";
	for (var i = 0; i < text.length; i++) {
		var code = text.charCodeAt(i);
		if (code === 0x3000) {
			result += " ";
		} else if (code >= 0xFF01 && code <= 0xFF5E) {
			result += String.fromCharCode(code - 0xFEE0);
		} else {
			result += text.charAt(i);
		}
	}
	return result;
}
