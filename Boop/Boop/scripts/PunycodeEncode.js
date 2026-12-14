/**
	{
		"api":1,
		"name":"Punycode Encode",
		"description":"Converts internationalized domain names to punycode (xn--).",
		"author":"Boop contributors",
		"icon":"link",
		"tags":"punycode,idn,domain,url,encode"
	}
**/

// RFC 3492 Punycode, implemented here so the script has no dependencies.
const PUNYCODE_BASE = 36;
const PUNYCODE_TMIN = 1;
const PUNYCODE_TMAX = 26;
const PUNYCODE_SKEW = 38;
const PUNYCODE_DAMP = 700;
const PUNYCODE_INITIAL_BIAS = 72;
const PUNYCODE_INITIAL_N = 128;

function punycodeAdapt(delta, numPoints, firstTime) {
	delta = firstTime ? Math.floor(delta / PUNYCODE_DAMP) : Math.floor(delta / 2);
	delta += Math.floor(delta / numPoints);

	let k = 0;
	while (delta > ((PUNYCODE_BASE - PUNYCODE_TMIN) * PUNYCODE_TMAX) / 2) {
		delta = Math.floor(delta / (PUNYCODE_BASE - PUNYCODE_TMIN));
		k += PUNYCODE_BASE;
	}

	return k + Math.floor(((PUNYCODE_BASE - PUNYCODE_TMIN + 1) * delta) / (delta + PUNYCODE_SKEW));
}

function punycodeDigitToChar(digit) {
	return String.fromCharCode(digit < 26 ? digit + 97 : digit + 22);
}

function punycodeEncode(value) {
	const input = Array.from(value, character => character.codePointAt(0));
	const output = [];

	for (const codePoint of input) {
		if (codePoint < 0x80) output.push(String.fromCharCode(codePoint));
	}

	const basicLength = output.length;
	let handled = basicLength;

	if (basicLength > 0) output.push("-");

	let n = PUNYCODE_INITIAL_N;
	let delta = 0;
	let bias = PUNYCODE_INITIAL_BIAS;

	while (handled < input.length) {
		let m = Infinity;
		for (const codePoint of input) {
			if (codePoint >= n && codePoint < m) m = codePoint;
		}
		if (m === Infinity) throw new Error("Invalid punycode input");

		delta += (m - n) * (handled + 1);
		n = m;

		for (const codePoint of input) {
			if (codePoint < n) delta++;
			if (codePoint !== n) continue;

			let q = delta;
			for (let k = PUNYCODE_BASE; ; k += PUNYCODE_BASE) {
				const t = k <= bias ? PUNYCODE_TMIN : (k >= bias + PUNYCODE_TMAX ? PUNYCODE_TMAX : k - bias);
				if (q < t) break;
				output.push(punycodeDigitToChar(t + (q - t) % (PUNYCODE_BASE - t)));
				q = Math.floor((q - t) / (PUNYCODE_BASE - t));
			}

			output.push(punycodeDigitToChar(q));
			bias = punycodeAdapt(delta, handled + 1, handled === basicLength);
			delta = 0;
			handled++;
		}

		delta++;
		n++;
	}

	return output.join("");
}

function encodeLabel(label) {
	if (!/[^\x00-\x7F]/.test(label)) return label;
	return "xn--" + punycodeEncode(label.normalize("NFC").toLowerCase());
}

function transformHost(host) {
	if (host.charAt(0) === "[") return host;
	return host.split(".").map(encodeLabel).join(".");
}

function transformAuthority(authority) {
	const at = authority.lastIndexOf("@");
	const userInfo = at >= 0 ? authority.slice(0, at + 1) : "";
	let host = at >= 0 ? authority.slice(at + 1) : authority;
	let port = "";

	if (host.charAt(0) !== "[") {
		const colon = host.lastIndexOf(":");
		if (colon !== -1 && colon === host.indexOf(":")) {
			port = host.slice(colon);
			host = host.slice(0, colon);
		}
	}

	return userInfo + transformHost(host) + port;
}

function transformPlainText(text) {
	return text.replace(/[A-Za-z0-9.\-\p{L}\p{N}\p{M}]+/gu, transformHost);
}

function transformText(text) {
	const urlPattern = /([a-z][a-z0-9+.-]*:\/\/)([^\/?#\s]+)([^\s]*)/gi;
	let result = "";
	let lastIndex = 0;
	let match;

	while ((match = urlPattern.exec(text)) !== null) {
		result += transformPlainText(text.slice(lastIndex, match.index));
		result += match[1] + transformAuthority(match[2]) + match[3];
		lastIndex = urlPattern.lastIndex;
	}

	return result + transformPlainText(text.slice(lastIndex));
}

function main(state) {
	try {
		state.text = transformText(state.text);
	} catch (error) {
		state.postError("Invalid domain name");
	}
}
