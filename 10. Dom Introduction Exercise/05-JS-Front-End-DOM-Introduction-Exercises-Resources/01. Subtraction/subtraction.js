function subtract() {
    const num1 = Number(document.querySelector("#firstNumber").value)
	const num2 = Number(document.querySelector("#secondNumber").value)
	const resField = document.querySelector("#result")
	const result = num1 - num2

	resField.textContent = result


}