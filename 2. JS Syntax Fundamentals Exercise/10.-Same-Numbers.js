function sameNumbers(integer) {
    let sum = 0
    let check = true
    let x = String(integer)[0]

    for (const ch of String(integer)) {

        sum += Number(ch)
        if (ch === x) {
            continue
        } else {
            check = false;
        }

        
    }

    console.log(check)
    console.log(sum)
}

sameNumbers(1234)