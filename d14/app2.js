const arr = [1, 2, 3, 4, 5];

function totalProduct(arr) {
  const sortedArr = arr.sort((a, b) => b - a);
  return sortedArr[0] * sortedArr[1];
}

console.log(totalProduct(arr));
