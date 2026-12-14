/**
	{
		"api":1,
		"name":"JSON Escape String",
		"description":"Escapes text as JSON string content.",
		"author":"ReBoop",
		"icon":"quote",
		"tags":"json,escape,string"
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
		var ch = text.charAt(i);
		var code = text.charCodeAt(i);
		if (ch === '"') {
			result += "\\\"";
		} else if (ch === "\\") {
			result += "\\\\";
		} else if (ch === "\n") {
			result += "\\n";
		} else if (ch === "\r") {
			result += "\\r";
		} else if (ch === "\t") {
			result += "\\t";
		} else if (code < 0x20) {
			var hex = code.toString(16);
			while (hex.length < 4) {
				hex = "0" + hex;
			}
			result += "\\u" + hex;
		} else {
			result += ch;
		}
	}
	return result;
}
