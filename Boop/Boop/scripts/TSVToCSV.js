/**
	{
		"api":1,
		"name":"TSV to CSV",
		"description":"Converts tab-separated values to comma-separated values.",
		"author":"ReBoop",
		"icon":"table",
		"tags":"tsv,csv,convert"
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
	if (text.length > 0 && text.charCodeAt(0) === 0xFEFF) {
		text = text.slice(1);
	}
	var rawLines = text.split("\n");
	var lines = [];
	for (var i = 0; i < rawLines.length; i++) {
		var line = rawLines[i];
		if (line.length > 0 && line.charCodeAt(line.length - 1) === 13) {
			line = line.slice(0, -1);
		}
		var rawFields = line.split("\t");
		var fields = [];
		for (var j = 0; j < rawFields.length; j++) {
			fields.push(escapeCSVField(rawFields[j]));
		}
		lines.push(fields.join(","));
	}
	return lines.join("\n");
}

function escapeCSVField(field) {
	if (field.indexOf(",") !== -1 || field.indexOf('"') !== -1 || field.indexOf("\n") !== -1 || field.indexOf("\r") !== -1) {
		return '"' + field.replace(/"/g, '""') + '"';
	}
	return field;
}

