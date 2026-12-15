/**
	{
		"api":1,
		"name":"Base32 Encode",
		"description":"Encodes text as RFC 4648 Base32 with padding.",
		"author":"ReBoop",
		"icon":"metamorphose",
		"tags":"base32,encode,rfc4648"
	}
**/

function utf8Bytes(text) {
	var encoded = unescape(encodeURIComponent(text));
	var bytes = [];
	for (var i = 0; i < encoded.length; i++) {
		bytes.push(encoded.charCodeAt(i));
	}
	return bytes;
}

function transform(text) {
	var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
	var bytes = utf8Bytes(text);
	var result = "";
	var buffer = 0;
	var bits = 0;
	for (var i = 0; i < bytes.length; i++) {
		buffer = (buffer << 8) | bytes[i];
		bits += 8;
		while (bits >= 5) {
			bits -= 5;
			result += alphabet.charAt((buffer >> bits) & 31);
			if (bits > 0) {
				buffer = buffer & ((1 << bits) - 1);
			} else {
				buffer = 0;
			}
		}
	}
	if (bits > 0) {
		result += alphabet.charAt((buffer << (5 - bits)) & 31);
	}
	while (result.length % 8 !== 0) {
		result += "=";
	}
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid text for Base32 encoding");
	}
}
