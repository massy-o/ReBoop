/**
	{
		"api":1,
		"name":"Atbash Cipher",
		"description":"Applies the Atbash substitution cipher to text.",
		"author":"ReBoop",
		"icon":"flip",
		"tags":"atbash,cipher"
	}
**/

function transform(text) {
	var result = "";
	for (var i = 0; i < text.length; i++) {
		var code = text.charCodeAt(i);
		if (code >= 65 && code <= 90) {
			result += String.fromCharCode(155 - code);
		} else if (code >= 97 && code <= 122) {
			result += String.fromCharCode(219 - code);
		} else {
			result += text.charAt(i);
		}
	}
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid text for Atbash cipher");
	}
}
