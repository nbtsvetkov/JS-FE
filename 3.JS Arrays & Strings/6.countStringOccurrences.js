function countOcc(text, word) {
  let textArray = text.split(" ");
  let counter = 0;
  textArray.forEach((element) => {
    if (element === word) {
      counter += 1;
    }
  });

  console.log(counter)
}

countOcc('softuni is great place for learning new programming languages','softuni')