function piccolo(arr) {
    const parkingLot = [];

    const rule = {
        IN: (car) => {
            if (!parkingLot.includes(car)) {
                parkingLot.push(car);
            }
        },

        OUT: (car) => {
            if (parkingLot.includes(car)) {
                let idx = parkingLot.indexOf(car);
                parkingLot.splice(idx, 1);
            }
        },
    };

    for (let i = 0; i < arr.length; i++) {
        let [command, car] = arr[i].split(", ");
		rule[command](car)
    }


    if (parkingLot.length >0) {
		parkingLot.sort().forEach(x => console.log(x));
	} else {
		console.log(`Parking Lot is Empty`)
	}
}

piccolo(['IN, CA2844AA',
'IN, CA1234TA',
'OUT, CA2844AA',
'OUT, CA1234TA']
);
