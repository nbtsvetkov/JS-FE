function signCheck(n1, n2, n3) {
  let negativeCount = 0;

  if (n1 < 0) {
    negativeCount += 1;
  }

  if (n2 < 0) {
    negativeCount += 1;
  }

  if (n3 < 0) {
    negativeCount += 1;
  }

  console.log(negativeCount % 2 !== 0 ? "Negative" : "Positive");
}

signCheck(5, 12, 15);
