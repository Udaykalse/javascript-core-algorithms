const arr = [10, 12, 18, 6, 4];
const sum = 30;

function indicesNums(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] + arr[j] === sum) {
        return [i, j];
      }
    }
  }
}

console.log(indicesNums(arr));
