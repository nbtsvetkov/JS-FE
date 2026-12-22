function solve() {
    const textArea = document.querySelector("#input");
    const textAreaText = textArea.value;

    const outputArea = document.querySelector("#output");

    const textArray = textAreaText
        .split(".")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
    let result = "";

    for (let i = 0; i < textArray.length; i += 3) {
        const currentText = textArray.slice(i, i + 3);
        result += `<p>${currentText.join(". ")}.</p>`;
    }

	outputArea.innerHTML = result
}
