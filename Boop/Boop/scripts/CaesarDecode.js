/**
	{
		"api":1,
		"name":"Caesar Cipher Decode (-3)",
		"description":"Decodes text with a Caesar cipher shifted by three.",
		"author":"ReBoop",
		"icon":"fingerprint",
		"tags":"caesar,cipher,decode,rot"
	}
**/

function transform(text) {
	var result = "";
	for (var i = 0; i < text.length; i++) {
		var code = text.charCodeAt(i);
		if (code >= 65 && code <= 90) {
			result += String.fromCharCode(((code - 65 - 3 + 26) % 26) + 65);
		} else if (code >= 97 && code <= 122) {
			result += String.fromCharCode(((code - 97 - 3 + 26) % 26) + 97);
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
		state.postError("Invalid text for Caesar decoding");
	}
}
