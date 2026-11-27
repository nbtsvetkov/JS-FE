function monthPrinter(number) {
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    if (0 < number && number <= 12) {
        console.log(months[number-1]);
    } else {
        console.log("Error!");
    }
}

monthPrinter(1)