/**
	{
		"api":1,
		"name":"Punycode Decode",
		"description":"Converts punycode (xn--) domain names to Unicode.",
		"author":"Boop contributors",
		"icon":"link",
		"tags":"punycode,idn,domain,url,decode"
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

function punycodeCharToDigit(characterCode) {
	if (characterCode >= 48 && characterCode <= 57) return characterCode - 22;
	if (characterCode >= 65 && characterCode <= 90) return characterCode - 65;
	if (characterCode >= 97 && characterCode <= 122) return characterCode - 97;
	return -1;
}

function punycodeDecode(value) {
	const output = [];
	const basic = value.lastIndexOf("-");
	let index = 0;

	if (basic > 0) {
		for (let i = 0; i < basic; i++) {
			const codePoint = value.charCodeAt(i);
			if (codePoint >= 0x80) throw new Error("Invalid basic code point");
			output.push(codePoint);
		}
		index = basic + 1;
	}

	let n = PUNYCODE_INITIAL_N;
	let i = 0;
	let bias = PUNYCODE_INITIAL_BIAS;

	while (index < value.length) {
		const oldi = i;
		let w = 1;

		for (let k = PUNYCODE_BASE; ; k += PUNYCODE_BASE) {
			if (index >= value.length) throw new Error("Invalid punycode input");

			const digit = punycodeCharToDigit(value.charCodeAt(index++));
			if (digit < 0) throw new Error("Invalid punycode digit");

			i += digit * w;
			if (i > Number.MAX_SAFE_INTEGER) throw new Error("Punycode overflow");

			const t = k <= bias ? PUNYCODE_TMIN : (k >= bias + PUNYCODE_TMAX ? PUNYCODE_TMAX : k - bias);
			if (digit < t) break;

			w *= PUNYCODE_BASE - t;
			if (w > Number.MAX_SAFE_INTEGER) throw new Error("Punycode overflow");
		}

		const outputLength = output.length + 1;
		bias = punycodeAdapt(i - oldi, outputLength, oldi === 0);
		n += Math.floor(i / outputLength);
		i %= outputLength;
		output.splice(i, 0, n);
		i++;
	}

	return String.fromCodePoint.apply(String, output);
}

function decodeLabel(label) {
	if (!/^xn--/i.test(label)) return label;
	return punycodeDecode(label.slice(4));
}

function transformHost(host) {
	if (host.charAt(0) === "[") return host;
	return host.split(".").map(decodeLabel).join(".");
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
		state.postError("Invalid punycode");
	}
}
