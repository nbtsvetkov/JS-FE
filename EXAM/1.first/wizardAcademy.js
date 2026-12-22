function wizardAcademy(data) {
    const studentNumber = Number(data.shift());
    const students = {};

    for (let i = 0; i < studentNumber; i++) {
        const [name, spells, mana] = data[i].split("-");

        students[name] = {
            spells: spells.split(","),
            mana: Number(mana),
        };
    }

    const actionType = {
        "Cast Spell": (data) => {
            const [student, spell, mpStr] = data;
            const mp = Number(mpStr);
            if (
                students[student].spells.includes(spell) &&
                students[student].mana >= mp
            ) {
                students[student].mana -= mp;
                console.log(
                    `${student} successfully cast ${spell} and now has ${students[student].mana} mana!`,
                );
            } else {
                console.log(
                    `${student} cannot cast ${spell} due to lack of Spell or mana!`,
                );
            }
        },

        "Meditate": (data) => {
            const [student, mpStr] = data;
            const mp = Number(mpStr);
            if (students[student].mana === 100) {
                console.log(`${student} is already at full mana!`);
            } else {
                const manaGained = Math.min(mp, (100 - students[student].mana));
                students[student].mana = Math.min(
                    100,
                    students[student].mana + mp,
                );
                console.log(
                    `${student} meditated and recovered ${manaGained} mana!`,
                );
            }
        },

		"Learn": (data) => {
			const [student, newSpell] = data;

			if (students[student].spells.includes(newSpell)) {
				console.log(`${student} already knows ${newSpell}.`)
			} else {
				students[student].spells.push(newSpell)
				console.log(`${student} has learned ${newSpell}!`)
			}
		}
    };

    for (let i = studentNumber; i < data.length; i++) {
        if (data[i] === "Spell Concluded!") {
            break;
        }

        const [action, ...details] = data[i].split(" * ");
        actionType[action](details);
    }

	Object.entries(students).forEach(([student, data]) => {
		console.log(`Student: ${student}`)
		console.log(` - Spells: ${data.spells.join(", ")}`)
		console.log(` - Mana: ${data.mana}`)
	})

}

wizardAcademy([
"3",
"Elias-Fireball,Lightning Bolt-100",
"Lyra-Teleport,Heal-5",
"Zane-Transfiguration-70",
"Meditate * Elias * 50",
"Cast Spell * Lyra * Teleport * 10",
"Learn * Lyra * Fireball",
"Cast Spell * Lyra * Fireball * 2",
"Cast Spell * Zane * Transfiguration * 80",
"Learn * Elias * Lightning Bolt",
"Spell Concluded!"
])
;
