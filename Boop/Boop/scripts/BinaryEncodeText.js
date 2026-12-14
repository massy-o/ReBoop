/**
	{
		"api":1,
		"name":"Text to Binary",
		"description":"Encodes text bytes as space-separated binary groups.",
		"author":"ReBoop",
		"icon":"term",
		"tags":"binary,encode,text"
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
	var groups = [];
	for (var i = 0; i < bytes.length; i++) {
		var binary = bytes[i].toString(2);
		while (binary.length < 8) {
			binary = "0" + binary;
		}
		groups.push(binary);
	}
	return groups.join(" ");
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid text for binary encoding");
	}
}
