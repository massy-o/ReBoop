/**
	{
		"api":1,
		"name":"Seconds to HH:MM:SS",
		"description":"Converts seconds to HH:MM:SS format.",
		"author":"ReBoop",
		"icon":"watch",
		"tags":"seconds,duration,time,convert"
	}
**/

function divideDecimal(digits, divisor) {
	var quotient = "";
	var remainder = 0;
	for (var i = 0; i < digits.length; i++) {
		var current = remainder * 10 + (digits.charCodeAt(i) - 48);
		var digit = Math.floor(current / divisor);
		remainder = current % divisor;
		if (quotient !== "" || digit !== 0) {
			quotient += String(digit);
		}
	}
	if (quotient === "") {
		quotient = "0";
	}
	return { quotient: quotient, remainder: remainder };
}

function padTwo(text) {
	while (text.length < 2) {
		text = "0" + text;
	}
	return text;
}

function transform(text) {
	var trimmed = text.replace(/^\s+|\s+$/g, "");
	if (!/^[0-9]+$/.test(trimmed)) {
		throw new Error("Invalid seconds input");
	}
	var hoursPart = divideDecimal(trimmed, 3600);
	var minutes = Math.floor(hoursPart.remainder / 60);
	var seconds = hoursPart.remainder % 60;
	return padTwo(hoursPart.quotient) + ":" + padTwo(String(minutes)) + ":" + padTwo(String(seconds));
}

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError("Invalid seconds input: expected a non-negative integer");
	}
}
