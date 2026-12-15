/**
	{
		"api":1,
		"name":"Extract Numbers",
		"description":"Extracts numbers from the text, one per line.",
		"author":"ReBoop",
		"icon":"counter",
		"tags":"extract,numbers"
	}
**/

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError(error && error.message ? error.message : "No numbers found.");
	}
}

function transform(text) {
	var result = [];
	var i = 0;
	while (i < text.length) {
		var ch = text.charAt(i);
		var prev = i > 0 ? text.charAt(i - 1) : "";
		var prevIsWord = prev !== "" && isWordChar(prev);
		var prevIsDot = prev === ".";
		var isNegative = false;
		if (ch === "-" && !prevIsWord && !prevIsDot && isDigitAt(text, i + 1)) {
			isNegative = true;
		} else if (ch === "-" && !prevIsWord && !prevIsDot && text.charAt(i + 1) === "." && isDigitAt(text, i + 2)) {
			isNegative = true;
		}
		if (isNegative || (isDigit(ch) && !prevIsWord && !prevIsDot) || (ch === "." && isDigitAt(text, i + 1) && !prevIsWord && !prevIsDot)) {
			var start = i;
			if (text.charAt(i) === "-") {
				i++;
			}
			while (i < text.length && isDigit(text.charAt(i))) {
				i++;
			}
			if (i < text.length && text.charAt(i) === "." && isDigitAt(text, i + 1)) {
				i++;
				while (i < text.length && isDigit(text.charAt(i))) {
					i++;
				}
			}
			result.push(text.slice(start, i));
		} else {
			i++;
		}
	}
	if (result.length === 0) {
		throw new Error("No numbers found.");
	}
	return result.join("\n");
}

function isDigit(ch) {
	return ch >= "0" && ch <= "9";
}

function isDigitAt(text, index) {
	return index >= 0 && index < text.length && isDigit(text.charAt(index));
}

function isWordChar(ch) {
	return (ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9") || ch === "_";
}
