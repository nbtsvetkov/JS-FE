function heroes(arr) {
	const registry = []

	for (let hero of arr) {
		const [name, level, strItems] = hero.split(" / ")
		const items = strItems.split(", ")
		registry.push({ name, level, items })
	}

	registry.sort((a, b) => a.level - b.level)

	registry.forEach((i) => console.log(`Hero: ${i.name}\nlevel => ${i.level}\nitems => ${i.items.join(", ")}`))
}

heroes([
'Isacc / 25 / Apple, GravityGun',
'Derek / 12 / BarrelVest, DestructionSword',
'Hes / 1 / Desolator, Sentinel, Antara',
]
)