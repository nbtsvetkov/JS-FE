function calcTotalPrice(product, qty) {
    let totalPrice = 0

    switch(product) {
        case "coffee":
            totalPrice += qty * 1.5;
            break;
        case "water":
            totalPrice += qty * 1;
            break;
        case "coke":
            totalPrice += qty * 1.4;
            break;
        case "snacks":
            totalPrice += qty * 2;
            break;
    }

    console.log(totalPrice.toFixed(2))
}

calcTotalPrice("coffee", 2)