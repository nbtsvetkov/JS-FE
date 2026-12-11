function cats(arr) {
    class Cat {
        constructor(catName, age) {
            this.name = catName;
            this.age = age;
        }

        meow() {
            console.log(`${this.name}, age ${this.age} says Meow`);
        }
    }

    for (let el of arr) {
        const [cat, age] = el.split(" ");
        const catObj = new Cat(cat, age);
        catObj.meow();
    }
}


cats(['Mellow 2', 'Tom 5']
)