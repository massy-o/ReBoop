/**
	{
		"api":1,
		"name":"ひらがな→カタカナ",
		"description":"Converts hiragana characters to katakana.",
		"author":"ReBoop",
		"icon":"translation",
		"tags":"hiragana,katakana,japanese,kana"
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
		if (code >= 0x3041 && code <= 0x3096) {
			result += String.fromCharCode(code + 0x60);
		} else {
			result += text.charAt(i);
		}
	}
	return result;
}
