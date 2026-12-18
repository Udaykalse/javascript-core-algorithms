function nums(...ele) {
  const numbers = [];
  for (const item of ele) {
    if (typeof item === "number") {
      numbers.push(item);
    }
  }
  return numbers;
}

console.log(nums(1, "b", 2, null, undefined, 3));
