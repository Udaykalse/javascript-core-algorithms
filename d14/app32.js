function fact(n) {
  if (n < 0) return "Invalid Number";
  if (n === 0 || n === 1) return 1;
  return Array.from({ length: n }, (_, index) => index + 1).reduce(
    (acc, num) => acc * num,
    1,
  );

}

console.log(fact(5));
console.log(fact(1));
