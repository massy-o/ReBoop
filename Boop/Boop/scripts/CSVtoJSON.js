/**
	{
		"api":2,
		"name":"CSV to JSON",
		"description":"Converts comma-separated tables to JSON.",
		"author":"Ivan",
		"icon":"table",
		"tags":"table,convert",
        	"bias": -0.2
	}
**/
const Papa = require('@boop/papaparse.js');

function main(state) {
    try {
        const result = Papa.parse(state.text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"), {
            header: true,
            newline: "\n",
            skipEmptyLines: "greedy"
        });

        const quoteError = result.errors.find(error =>
            error.code === "MissingQuotes" || error.code === "InvalidQuotes"
        );

        if (quoteError) {
            state.postError(quoteError.message || "Invalid CSV");
            return;
        }

        state.text = JSON.stringify(result.data, null, 2);
    }
    catch(error) {
        state.postError("Invalid CSV")
    }
}
