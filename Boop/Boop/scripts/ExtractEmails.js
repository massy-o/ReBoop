/**
	{
		"api":1,
		"name":"Extract Email Addresses",
		"description":"Extracts email addresses from the text, one per line.",
		"author":"ReBoop",
		"icon":"identification",
		"tags":"extract,email"
	}
**/

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError(error && error.message ? error.message : "No email addresses found.");
	}
}

function transform(text) {
	var matches = text.match(/[A-Za-z0-9_%+\-]+(?:\.[A-Za-z0-9_%+\-]+)*@[A-Za-z0-9\-]+(?:\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}/g);
	if (!matches || matches.length === 0) {
		throw new Error("No email addresses found.");
	}
	return matches.join("\n");
}
