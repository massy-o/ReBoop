/**
	{
		"api":1,
		"name":"Binary to Text",
		"description":"Decodes binary groups to text.",
		"author":"ReBoop",
		"icon":"term",
		"tags":"binary,decode,text"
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
	var cleaned = text.replace(/\s+/g, "");
	if (cleaned === "") {
		return "";
	}
	if (!/^[01]+$/.test(cleaned)) {
		throw new Error("Invalid binary input");
	}
	if (cleaned.length % 8 !== 0) {
		throw new Error("Invalid binary length");
	}
	var bytes = [];
	for (var i = 0; i < cleaned.length; i += 8) {
		bytes.push(parseInt(cleaned.slice(i, i + 8), 2));
	}
	return bytesToUtf8(bytes);
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid binary input");
	}
}
