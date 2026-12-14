/**
	{
		"api":1,
		"name":"Quoted-Printable Encode",
		"description":"Encodes text as quoted-printable.",
		"author":"ReBoop",
		"icon":"quote",
		"tags":"quoted-printable,mime,encode,email"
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
	var bytes = utf8Bytes(text);
	var segments = [];
	var currentBytes = [];
	var currentBreak = "";
	for (var i = 0; i < bytes.length; i++) {
		var byte = bytes[i];
		if (byte === 13) {
			if (i + 1 < bytes.length && bytes[i + 1] === 10) {
				currentBreak = "\r\n";
				i++;
			} else {
				currentBreak = "\r";
			}
			segments.push({ bytes: currentBytes, lineBreak: currentBreak });
			currentBytes = [];
			currentBreak = "";
			continue;
		}
		if (byte === 10) {
			currentBreak = "\n";
			segments.push({ bytes: currentBytes, lineBreak: currentBreak });
			currentBytes = [];
			currentBreak = "";
			continue;
		}
		currentBytes.push(byte);
	}
	segments.push({ bytes: currentBytes, lineBreak: "" });
	var result = "";
	for (var s = 0; s < segments.length; s++) {
		result += encodeSegment(segments[s].bytes);
		result += segments[s].lineBreak;
	}
	return result;
}

function encodeSegment(bytes) {
	var hex = "0123456789ABCDEF";
	var tokens = [];
	for (var i = 0; i < bytes.length; i++) {
		var byte = bytes[i];
		var isLast = i === bytes.length - 1;
		if (((byte === 32 || byte === 9) && isLast) ||
			!(byte === 9 || byte === 32 || (byte >= 33 && byte <= 60) || (byte >= 62 && byte <= 126))) {
			tokens.push("=" + hex.charAt(Math.floor(byte / 16)) + hex.charAt(byte % 16));
		} else {
			tokens.push(String.fromCharCode(byte));
		}
	}
	var result = "";
	var current = "";
	for (var t = 0; t < tokens.length; t++) {
		var token = tokens[t];
		var limit = t === tokens.length - 1 ? 76 : 75;
		if (current.length + token.length > limit) {
			result += current + "=\n";
			current = token;
		} else {
			current += token;
		}
	}
	result += current;
	return result;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid text for quoted-printable encoding");
	}
}
