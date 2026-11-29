function rotate(array, rotations) {
    for (let i = 1; i <= rotations; i++) {
        let first = array.shift()
        array.push(first)
    }

    console.log(array.join(" "))
}

rotate([51, 47, 32, 61, 21], 2)