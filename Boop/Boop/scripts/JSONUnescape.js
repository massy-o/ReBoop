/**
	{
		"api":1,
		"name":"JSON Unescape String",
		"description":"Unescapes JSON string content to plain text.",
		"author":"ReBoop",
		"icon":"quote",
		"tags":"json,unescape,string"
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
	var content = text;
	var trimmed = text.trim();
	if (trimmed.length >= 2 && trimmed.charAt(0) === '"' && trimmed.charAt(trimmed.length - 1) === '"') {
		content = trimmed.slice(1, trimmed.length - 1);
	}
	var result = "";
	for (var i = 0; i < content.length; i++) {
		var ch = content.charAt(i);
		if (ch !== "\\") {
			result += ch;
			continue;
		}
		i++;
		if (i >= content.length) {
			throw new Error("Invalid JSON escape: trailing backslash.");
		}
		var esc = content.charAt(i);
		if (esc === '"') {
			result += '"';
		} else if (esc === "\\") {
			result += "\\";
		} else if (esc === "/") {
			result += "/";
		} else if (esc === "n") {
			result += "\n";
		} else if (esc === "r") {
			result += "\r";
		} else if (esc === "t") {
			result += "\t";
		} else if (esc === "b") {
			result += "\b";
		} else if (esc === "f") {
			result += "\f";
		} else if (esc === "u") {
			if (i + 4 >= content.length) {
				throw new Error("Invalid JSON escape: incomplete \\u sequence.");
			}
			var hex = content.slice(i + 1, i + 5);
			if (hex.length !== 4 || !/^[0-9a-fA-F]{4}$/.test(hex)) {
				throw new Error("Invalid JSON escape: invalid \\u sequence.");
			}
			result += String.fromCharCode(parseInt(hex, 16));
			i += 4;
		} else {
			throw new Error("Invalid JSON escape: \\" + esc + ".");
		}
	}
	return result;
}
