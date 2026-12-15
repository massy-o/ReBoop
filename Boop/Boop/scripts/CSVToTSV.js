/**
	{
		"api":1,
		"name":"CSV to TSV",
		"description":"Converts comma-separated values to tab-separated values.",
		"author":"ReBoop",
		"icon":"table",
		"tags":"csv,tsv,convert"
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
	var rows = parseDelimited(text, ",");
	var lines = [];
	for (var i = 0; i < rows.length; i++) {
		var fields = [];
		for (var j = 0; j < rows[i].length; j++) {
			fields.push(rows[i][j].replace(/\r\n|\r|\n|\t/g, " "));
		}
		lines.push(fields.join("\t"));
	}
	return lines.join("\n");
}

function parseDelimited(text, delimiter) {
	if (text.length > 0 && text.charCodeAt(0) === 0xFEFF) {
		text = text.slice(1);
	}
	var rows = [];
	var row = [];
	var field = "";
	var inQuotes = false;
	var afterQuote = false;
	var atFieldStart = true;
	var i = 0;
	while (i < text.length) {
		var ch = text.charAt(i);
		if (inQuotes) {
			if (ch === '"') {
				if (i + 1 < text.length && text.charAt(i + 1) === '"') {
					field += '"';
					i += 2;
					continue;
				}
				inQuotes = false;
				afterQuote = true;
				i++;
				continue;
			}
			field += ch;
			i++;
			continue;
		}
		if (afterQuote) {
			if (ch === delimiter) {
				row.push(field);
				field = "";
				atFieldStart = true;
				afterQuote = false;
				i++;
				continue;
			}
			if (ch === "\r" || ch === "\n") {
				if (ch === "\r" && i + 1 < text.length && text.charAt(i + 1) === "\n") {
					i++;
				}
				row.push(field);
				rows.push(row);
				row = [];
				field = "";
				atFieldStart = true;
				afterQuote = false;
				i++;
				continue;
			}
			throw new Error("Malformed CSV: characters after closing quote.");
		}
		if (ch === '"' && atFieldStart) {
			inQuotes = true;
			atFieldStart = false;
			i++;
			continue;
		}
		if (ch === delimiter) {
			row.push(field);
			field = "";
			atFieldStart = true;
			i++;
			continue;
		}
		if (ch === "\r" || ch === "\n") {
			if (ch === "\r" && i + 1 < text.length && text.charAt(i + 1) === "\n") {
				i++;
			}
			row.push(field);
			rows.push(row);
			row = [];
			field = "";
			atFieldStart = true;
			i++;
			continue;
		}
		field += ch;
		atFieldStart = false;
		i++;
	}
	if (inQuotes) {
		throw new Error("Unterminated quoted field.");
	}
	if (field !== "" || row.length > 0 || !atFieldStart) {
		row.push(field);
		rows.push(row);
	}
	return rows;
}
