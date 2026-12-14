/**
	{
		"api":1,
		"name":"和暦→西暦",
		"description":"Converts Japanese era years (wareki) to western calendar years (seireki).",
		"author":"ReBoop",
		"icon":"watch",
		"tags":"wareki,seireki,date,japanese,era"
	}
**/

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError(error && error.message ? error.message : "Invalid input.");
	}
}

var ERA_OFFSETS = {
	"明治": 1867,
	"大正": 1911,
	"昭和": 1925,
	"平成": 1988,
	"令和": 2018
};

var ERA_MAX_YEAR = {
	"明治": 45,
	"大正": 15,
	"昭和": 64,
	"平成": 31
};

function digitsToInt(text) {
	var value = 0;
	for (var i = 0; i < text.length; i++) {
		var code = text.charCodeAt(i);
		if (code >= 0xFF10 && code <= 0xFF19) {
			code -= 0xFEE0;
		}
		value = value * 10 + (code - 48);
	}
	return value;
}

function transform(text) {
	var pattern = /(明治|大正|昭和|平成|令和)(元|[0-9０-９]+)年/g;
	var found = false;
	var result = text.replace(pattern, function (match, era, yearText) {
		found = true;
		var yearNumber = yearText === "元" ? 1 : digitsToInt(yearText);
		var maxYear = ERA_MAX_YEAR[era];
		if (yearNumber < 1 || (maxYear !== undefined && yearNumber > maxYear)) {
			throw new Error("Invalid era year: " + match);
		}
		return String(ERA_OFFSETS[era] + yearNumber) + "年";
	});
	if (!found) {
		throw new Error("No Japanese era date (e.g. 令和8年) found.");
	}
	return result;
}
