function palindrome(arr) {
	for (let ch of arr) {
		let reversed = String(ch).split("").reverse().join("");
		if (String(ch) === reversed) {
			console.log("true");
		} else {
			console.log("false");
		}
	}
}

palindrome([123, 323, 421, 121]); 