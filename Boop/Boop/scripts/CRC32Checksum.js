/**
	{
		"api":1,
		"name":"CRC32 Checksum",
		"description":"Computes the CRC-32 checksum of the text as eight lowercase hex digits.",
		"author":"ReBoop",
		"icon":"fingerprint",
		"tags":"crc32,checksum,hash"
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
	var table = [];
	for (var n = 0; n < 256; n++) {
		var c = n;
		for (var k = 0; k < 8; k++) {
			c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
		}
		table[n] = c >>> 0;
	}
	var bytes = unescape(encodeURIComponent(text));
	var crc = 0xFFFFFFFF;
	for (var i = 0; i < bytes.length; i++) {
		var byteValue = bytes.charCodeAt(i) & 0xFF;
		crc = table[(crc ^ byteValue) & 0xFF] ^ (crc >>> 8);
	}
	crc = (crc ^ 0xFFFFFFFF) >>> 0;
	var hex = crc.toString(16);
	while (hex.length < 8) {
		hex = "0" + hex;
	}
	return hex;
}
