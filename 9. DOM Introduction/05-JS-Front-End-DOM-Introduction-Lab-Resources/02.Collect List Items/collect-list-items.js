function extractText() {
    const itemsList = document.querySelectorAll("li")
	let textAreaEl = document.querySelector("#result")

	for (let liEl of itemsList) {
		let liElText = liEl.textContent
		textAreaEl.textContent += liElText + "\n";
	}
}