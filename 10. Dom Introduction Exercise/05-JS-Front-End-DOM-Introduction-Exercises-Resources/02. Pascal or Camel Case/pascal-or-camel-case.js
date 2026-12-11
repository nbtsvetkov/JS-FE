function solve() {
    const text = document.querySelector("#text").value;
    const parameter = document.querySelector("#naming-convention").value;
	const result = document.querySelector("#result")

    let textList = text.toLowerCase().split(" ");

    if (parameter == "Camel Case") {
        const camel = textList.map((i, n) =>
            n > 0 ? i[0].toUpperCase() + i.slice(1) : i[0].toLowerCase() + i.slice(1),
        );
		result.textContent = camel.join("")

    } else if (parameter == "Pascal Case") {
        const pascal = textList.map((i) => i[0].toUpperCase() + i.slice(1));
		result.textContent = pascal.join("")

    } else {
		result.textContent = "Error!"
	}
}
