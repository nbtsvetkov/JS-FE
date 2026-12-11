function storeProvision(arr1, arr2) {
    const stock = {};

    for (let i = 0; i < arr1.length; i += 2) {
        let product = arr1[i];
        let qty = arr1[i + 1];
        stock[product] = Number(qty);
    }

    for (let i = 0; i < arr2.length; i += 2) {
        let product = arr2[i];
        let qty = arr2[i + 1];

        if (product in stock) {
            stock[product] += Number(qty);
        } else {
			stock[product] = Number(qty)
		}
    }

	for (let [product, qty] of Object.entries(stock)) {
		console.log(`${product} -> ${qty}`)
	}
}

storeProvision([
'Chips', '5', 'CocaCola', '9', 'Bananas', '14', 'Pasta', '4', 'Beer', '2'
],
[
'Flour', '44', 'Oil', '12', 'Pasta', '7', 'Tomatoes', '70', 'Bananas', '30'
]
)