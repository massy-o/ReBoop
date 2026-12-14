/**
	{
		"api":1,
		"name":"Extract URLs",
		"description":"Extracts URLs from the text, one per line.",
		"author":"ReBoop",
		"icon":"link",
		"tags":"extract,url,link"
	}
**/

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError(error && error.message ? error.message : "No URLs found.");
	}
}

function transform(text) {
	var matches = text.match(/https?:\/\/[^\s<>"'`]+/g);
	if (!matches) {
		throw new Error("No URLs found.");
	}
	var result = [];
	for (var i = 0; i < matches.length; i++) {
		var url = cleanURL(matches[i]);
		var schemeEnd = url.indexOf("://") + 3;
		if (schemeEnd >= 3 && url.length > schemeEnd) {
			result.push(url);
		}
	}
	if (result.length === 0) {
		throw new Error("No URLs found.");
	}
	return result.join("\n");
}

function cleanURL(url) {
	var changed = true;
	while (changed && url.length > 0) {
		changed = false;
		var last = url.charAt(url.length - 1);
		if (last === "." || last === "," || last === ";" || last === ":" || last === "!" || last === "?") {
			url = url.slice(0, -1);
			changed = true;
			continue;
		}
		var open = null;
		if (last === ")") {
			open = "(";
		} else if (last === "]") {
			open = "[";
		} else if (last === "}") {
			open = "{";
		}
		if (open !== null && countChar(url, last) > countChar(url, open)) {
			url = url.slice(0, -1);
			changed = true;
		}
	}
	return url;
}

function countChar(text, ch) {
	var count = 0;
	for (var i = 0; i < text.length; i++) {
		if (text.charAt(i) === ch) {
			count++;
		}
	}
	return count;
}
