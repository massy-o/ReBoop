/**
	{
		"api":1,
		"name":"Morse Code Encode",
		"description":"Encodes text as Morse code.",
		"author":"ReBoop",
		"icon":"term",
		"tags":"morse,encode"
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
	var trimmed = text.replace(/^\s+|\s+$/g, "");
	if (trimmed === "") {
		return "";
	}
	var words = trimmed.split(/\s+/);
	var encodedWords = [];
	for (var w = 0; w < words.length; w++) {
		var word = words[w];
		var codes = [];
		for (var i = 0; i < word.length; i++) {
			var ch = word.charAt(i).toUpperCase();
			var code = morseCodes[ch];
			if (code === undefined) {
				throw new Error("Unsupported character for Morse encoding");
			}
			codes.push(code);
		}
		encodedWords.push(codes.join(" "));
	}
	return encodedWords.join(" / ");
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Unsupported character for Morse encoding");
	}
}
