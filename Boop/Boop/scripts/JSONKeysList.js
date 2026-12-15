/**
	{
		"api":1,
		"name":"List JSON Keys",
		"description":"Lists the top-level keys of a JSON object.",
		"author":"ReBoop",
		"icon":"table",
		"tags":"json,keys,list"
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
	var data;
	try {
		data = JSON.parse(text);
	} catch (error) {
		throw new Error("Invalid JSON: " + error.message);
	}
	if (data === null || typeof data !== "object" || Array.isArray(data)) {
		throw new Error("Input is not a JSON object.");
	}
	return Object.keys(data).join("\n");
}
