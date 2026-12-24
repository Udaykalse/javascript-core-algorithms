const nums = [1, 2, 3, 7, 11, 89];
const target = 90;

function indics(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
}

console.log(indics(nums,target))