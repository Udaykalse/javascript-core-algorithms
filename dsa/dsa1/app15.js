function removeDuplicates(arr) {
    let result = []
    for(let i =0;i<arr.length;i++){
        if(!result.includes(arr[i])){
            result.push(arr[i])
        }
    }
    return result
}

console.log(
  removeDuplicates([1, 2, 3, 2, 1, 2, 3, 4, 5, 6, 0, 6, 5, 7, 9, 87, 9]),
);
