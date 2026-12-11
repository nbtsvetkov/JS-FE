function matrix(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j < n; j++) {
            row += n + " ";
        }
        console.log(row);
    }
}

matrix(3);


function matrix(n) {
	let arr = new Array(n)
	arr.fill(new Array(n).fill(n))
}