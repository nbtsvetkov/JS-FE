function solve() {
    const inputRef = document.getElementById('input');
    const selectToRef = document.getElementById('selectMenuTo');
    const resultRef = document.getElementById('result');

    let selection = selectToRef.value;
    let inputValue = Number(inputRef.value);

    const options = {
        "binary": (num) => num.toString(2),
        "hexadecimal": (num) => num.toString(16).toUpperCase(),
    }

    resultRef.value = options[selection](inputValue);

}