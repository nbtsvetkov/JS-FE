function employees(arr) {
    const employeeList = [];

    for (const name of arr) {
        employeeList.push({ name, pin: name.length });
    }

    for (const person of employeeList) {
        console.log(`Name: ${person.name} -- Personal Number: ${person.pin}`);
    }
}

employees([
'Silas Butler',
'Adnaan Buckley',
'Juan Peterson',
'Brendan Villarreal'
]
)