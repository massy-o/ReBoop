/**
	{
		"api":1,
		"name":"半角→全角 (Hankaku to Zenkaku)",
		"description":"Converts halfwidth ASCII characters and spaces to their fullwidth equivalents.",
		"author":"ReBoop",
		"icon":"translation",
		"tags":"hankaku,zenkaku,japanese,fullwidth"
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
		if (code === 0x20) {
			result += "　";
		} else if (code >= 0x21 && code <= 0x7E) {
			result += String.fromCharCode(code + 0xFEE0);
		} else {
			result += text.charAt(i);
		}
	}
	return result;
}
