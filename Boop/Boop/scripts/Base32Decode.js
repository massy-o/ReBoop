/**
	{
		"api":1,
		"name":"Base32 Decode",
		"description":"Decodes RFC 4648 Base32 text.",
		"author":"ReBoop",
		"icon":"metamorphose",
		"tags":"base32,decode,rfc4648"
	}
**/

function bytesToUtf8(bytes) {
	var str = "";
	for (var i = 0; i < bytes.length; i++) {
		str += String.fromCharCode(bytes[i]);
	}
	return decodeURIComponent(escape(str));
}

function transform(text) {
	var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
	var trimmed = text.replace(/\s+/g, "").toUpperCase();
	if (trimmed === "") {
		return "";
	}
	var padIndex = trimmed.indexOf("=");
	var data = trimmed;
	if (padIndex !== -1) {
		for (var j = padIndex; j < trimmed.length; j++) {
			if (trimmed.charAt(j) !== "=") {
				throw new Error("Invalid Base32 padding");
			}
		}
		data = trimmed.slice(0, padIndex);
	}
	if (data.length === 0) {
		throw new Error("Invalid Base32 input");
	}
	var remainder = data.length % 8;
	if (remainder === 1 || remainder === 3 || remainder === 6) {
		throw new Error("Invalid Base32 length");
	}
	for (var i = 0; i < data.length; i++) {
		if (alphabet.indexOf(data.charAt(i)) === -1) {
			throw new Error("Invalid Base32 character");
		}
	}
	var bytes = [];
	var buffer = 0;
	var bits = 0;
	for (var k = 0; k < data.length; k++) {
		buffer = (buffer << 5) | alphabet.indexOf(data.charAt(k));
		bits += 5;
		if (bits >= 8) {
			bits -= 8;
			bytes.push((buffer >> bits) & 255);
			if (bits > 0) {
				buffer = buffer & ((1 << bits) - 1);
			} else {
				buffer = 0;
			}
		}
	}
	return bytesToUtf8(bytes);
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid Base32 input");
	}
}
