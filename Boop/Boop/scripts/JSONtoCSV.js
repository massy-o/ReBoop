/**
	{
		"api":1,
		"name":"JSON to CSV",
		"description":"Converts JSON to comma-separated tables.",
		"author":"Ivan",
		"icon":"table",
		"tags":"table,convert",
        "bias": -0.2
	}
**/
const Papa = require('@boop/papaparse.js');

function main(state) {
	try {
		const data = JSON.parse(state.text);
		const rows = Array.isArray(data) ? data : [data];

		if (rows.length === 0) {
			state.text = "";
			return;
		}

		const fields = [];
		rows.forEach(row => {
			if (row === null || typeof row !== "object" || Array.isArray(row)) return;
			Object.keys(row).forEach(key => {
				if (!fields.includes(key)) fields.push(key);
			});
		});

		state.text = fields.length > 0
			? Papa.unparse(rows, { fields: fields, newline: "\r\n" })
			: Papa.unparse(rows, { newline: "\r\n" });
	} catch (error) {
		state.postError("Invalid JSON.");
	}
}
