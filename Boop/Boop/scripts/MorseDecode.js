/**
	{
		"api":1,
		"name":"Morse Code Decode",
		"description":"Decodes Morse code text.",
		"author":"ReBoop",
		"icon":"term",
		"tags":"morse,decode"
	}
**/

var morseCodes = {
	"A": ".-", "B": "-...", "C": "-.-.", "D": "-..", "E": ".",
	"F": "..-.", "G": "--.", "H": "....", "I": "..", "J": ".---",
	"K": "-.-", "L": ".-..", "M": "--", "N": "-.", "O": "---",
	"P": ".--.", "Q": "--.-", "R": ".-.", "S": "...", "T": "-",
	"U": "..-", "V": "...-", "W": ".--", "X": "-..-", "Y": "-.--",
	"Z": "--..",
	"0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
	"5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
	".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.",
	"!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-",
	"&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-",
	"+": ".-.-.", "-": "-....-", "_": "..--.-", "\"": ".-..-.",
	"$": "...-..-", "@": ".--.-."
};

function transform(text) {
	var decodeMap = {};
	for (var key in morseCodes) {
		if (Object.prototype.hasOwnProperty.call(morseCodes, key)) {
			decodeMap[morseCodes[key]] = key;
		}
	}
	var trimmed = text.replace(/^\s+|\s+$/g, "");
	if (trimmed === "") {
		return "";
	}
	var tokens = trimmed.split(/\s+/);
	var words = [];
	var current = [];
	for (var i = 0; i < tokens.length; i++) {
		var token = tokens[i];
		if (token === "/") {
			if (current.length > 0) {
				words.push(current.join(""));
				current = [];
			}
			continue;
		}
		if (!/^[.-]+$/.test(token)) {
			throw new Error("Invalid Morse code");
		}
		var ch = decodeMap[token];
		if (ch === undefined) {
			throw new Error("Invalid Morse code");
		}
		current.push(ch);
	}
	if (current.length > 0) {
		words.push(current.join(""));
	}
	return words.join(" ");
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid Morse code input");
	}
}
