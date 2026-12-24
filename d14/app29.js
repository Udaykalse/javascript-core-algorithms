function fact(n) {
  if (n < 0) return "Invalid Number";
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(fact(5));
console.log(fact(1));
