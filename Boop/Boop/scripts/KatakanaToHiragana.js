/**
	{
		"api":1,
		"name":"カタカナ→ひらがな",
		"description":"Converts katakana characters to hiragana.",
		"author":"ReBoop",
		"icon":"translation",
		"tags":"katakana,hiragana,japanese,kana"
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
		if (code >= 0x30A1 && code <= 0x30F6) {
			result += String.fromCharCode(code - 0x60);
		} else {
			result += text.charAt(i);
		}
	}
	return result;
}
