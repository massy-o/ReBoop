/**
	{
		"api":1,
		"name":"Slugify",
		"description":"Converts text to a URL slug.",
		"author":"ReBoop",
		"icon":"link",
		"tags":"slug,url,convert"
	}
**/

function transform(text) {
	var lowered = text.toLowerCase();
	if (typeof lowered.normalize === "function") {
		lowered = lowered.normalize("NFD");
	}
	lowered = lowered.replace(/[\u0300-\u036f\u1ab0-\u1aff\u1dc0-\u1dff\u20d0-\u20ff\ufe20-\ufe2f]/g, "");
	lowered = lowered.replace(/[^a-z0-9]+/g, "-");
	lowered = lowered.replace(/^[-]+/, "");
	lowered = lowered.replace(/[-]+$/, "");
	return lowered;
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid input for Slugify");
	}
}
