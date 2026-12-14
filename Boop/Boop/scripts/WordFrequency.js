/**
	{
		"api":1,
		"name":"Word Frequency",
		"description":"Counts word frequencies and lists words by descending count.",
		"author":"ReBoop",
		"icon":"counter",
		"tags":"word,frequency,count"
	}
**/

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError(error && error.message ? error.message : "No words found.");
	}
}

function transform(text) {
	var counts = Object.create(null);
	var tokens = text.split(/\s+/);
	for (var i = 0; i < tokens.length; i++) {
		var word = stripSurroundingPunctuation(tokens[i]).toLowerCase();
		if (word.length === 0) {
			continue;
		}
		if (counts[word] === undefined) {
			counts[word] = 0;
		}
		counts[word]++;
	}
	var words = Object.keys(counts);
	if (words.length === 0) {
		throw new Error("No words found.");
	}
	var entries = [];
	for (var j = 0; j < words.length; j++) {
		entries.push({ word: words[j], count: counts[words[j]] });
	}
	entries.sort(function (a, b) {
		if (a.count !== b.count) {
			return b.count - a.count;
		}
		if (a.word < b.word) {
			return -1;
		}
		if (a.word > b.word) {
			return 1;
		}
		return 0;
	});
	var result = [];
	for (var k = 0; k < entries.length; k++) {
		result.push(entries[k].word + ": " + entries[k].count);
	}
	return result.join("\n");
}

function stripSurroundingPunctuation(token) {
	var start = 0;
	var end = token.length;
	while (start < end && !isWordChar(token.charAt(start))) {
		start++;
	}
	while (end > start && !isWordChar(token.charAt(end - 1))) {
		end--;
	}
	return token.slice(start, end);
}

function isWordChar(ch) {
	return (ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9") || ch.charCodeAt(0) >= 128;
}
