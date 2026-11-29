function evenAndOdd(numbers) {

    let sumEven = 0
    let sumOdd = 0
     for (let num of numbers) {
        if (Number(num) % 2 === 0) {
            sumEven += Number(num)
        } else {
            sumOdd += Number(num)
        }
     }

     let difference = sumEven - sumOdd
     console.log(difference)
}

evenAndOdd([2,4,6,8,10])