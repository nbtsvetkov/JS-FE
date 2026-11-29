function cooking(string, ...operations) {
  let number = Number(string);

  const ops = {
    chop: (a) => a / 2,
    dice: (a) => a ** 0.5,
    spice: (a) => a + 1,
    bake: (a) => a * 3,
    fillet: (a) => a * 0.8,
  };

  for (const op of operations) {
    number = ops[op](number);
    console.log(number);
  }
}

cooking("9", "dice", "spice", "chop", "bake", "fillet");
