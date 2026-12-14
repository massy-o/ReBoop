/**
	{
		"api":1,
		"name":"和式日付→ISO日付",
		"description":"Converts Japanese-format dates (YYYY年M月D日) to ISO format (YYYY-MM-DD).",
		"author":"ReBoop",
		"icon":"watch",
		"tags":"date,japanese,iso,convert"
	}
**/

function main(state) {
	try {
		state.text = transform(state.text);
	} catch (error) {
		state.postError(error && error.message ? error.message : "Invalid input.");
	}
}

function digitsToAscii(text) {
	var result = "";
	for (var i = 0; i < text.length; i++) {
		var code = text.charCodeAt(i);
		if (code >= 0xFF10 && code <= 0xFF19) {
			code -= 0xFEE0;
		}
		result += String.fromCharCode(code);
	}
	return result;
}

function padTwo(value) {
	var text = String(value);
	while (text.length < 2) {
		text = "0" + text;
	}
	return text;
}

function isLeapYear(year) {
	return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(year, month) {
	if (month === 2) {
		return isLeapYear(year) ? 29 : 28;
	}
	if (month === 4 || month === 6 || month === 9 || month === 11) {
		return 30;
	}
	return 31;
}

function transform(text) {
	var pattern = /([0-9０-９]{4})年([0-9０-９]{1,2})月([0-9０-９]{1,2})日/g;
	var found = false;
	var result = text.replace(pattern, function (match, yearText, monthText, dayText) {
		found = true;
		var year = digitsToAscii(yearText);
		var yearNumber = parseInt(year, 10);
		var month = parseInt(digitsToAscii(monthText), 10);
		var day = parseInt(digitsToAscii(dayText), 10);
		if (month < 1 || month > 12 || day < 1 || day > daysInMonth(yearNumber, month)) {
			throw new Error("Invalid date: " + match);
		}
		return year + "-" + padTwo(month) + "-" + padTwo(day);
	});
	if (!found) {
		throw new Error("No Japanese date (YYYY年M月D日) found.");
	}
	return result;
}
