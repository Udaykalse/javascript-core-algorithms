var x = 10;
{
  var x = 5;
}
console.log(x)
let z = x;
{
  let z = 20;
}

console.log(z);


// var is not block-scoped, so var x = 5 inside the block overwrites the outer x to 5. Then let z = x initializes the outer z to 5. Inside the next block, let z = 20 creates a separate block-scoped variable that doesn't affect the outer z, so console.log(z) prints 5.