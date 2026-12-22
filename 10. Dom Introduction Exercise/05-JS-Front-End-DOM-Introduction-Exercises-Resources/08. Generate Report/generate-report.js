function solve() {
    const checkBoxes = document.querySelectorAll('input[type="checkbox"]');
    const allRows = document.querySelectorAll("tbody tr");
    const result = [];

    const checked = [];

    checkBoxes.forEach((box) => {
        if (box.checked) {
            checked.push({
                index: box.parentElement.cellIndex,
                name: box.name,
            });
        }
    });

    for (const row of allRows) {
        const obj = {};
        for (const { index, name } of checked) {
            obj[name] = row.cells[index].textContent;
        }
        result.push(obj);
    }

    document.querySelector("#output").value = JSON.stringify(result);
}
