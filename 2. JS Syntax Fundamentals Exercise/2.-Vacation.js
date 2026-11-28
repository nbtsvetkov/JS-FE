function vacation(people, type, day) {
    let totalPrice
    let price

    if (type === "Students") {
        if (day === "Friday") {
            price = 8.45;
        } else if (day === "Saturday") {
            price = 9.80;
        } else if (day === "Sunday") {
            price = 10.46;
        }
    } else if (type === "Business") {
        if (day === "Friday") {
            price = 10.90;
        } else if (day === "Saturday") {
            price = 15.60;
        } else if (day === "Sunday") {
            price = 16;
        }
    } else if (type === "Regular") {
        if (day === "Friday") {
            price = 15;
        } else if (day === "Saturday") {
            price = 20;
        } else if (day === "Sunday") {
            price = 22.50;
        }
    }

    totalPrice = price * people

    if (type === "Students" && people >= 30) {
        totalPrice *= 0.85;
    } else if (type === "Business" && people >= 100) {
        totalPrice -= price * 10;
    } else if (type === "Regular" && people >= 10 && people <= 20) {
        totalPrice *= 0.95
    }

    let result = `Total price: ${totalPrice.toFixed(2)}`
    return result
}

console.log(vacation(40, "Regular", "Saturday"))