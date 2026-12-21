function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key)
    }
    const res = fn.apply(this, args);
    cache.set(key, res);
    return res
  };
}

function slowAdd(a, b) {
  console.log("Computing slowAdd....");
  return a + b;
}

const memoizedAdd = memoize(slowAdd);

console.log(memoizedAdd(2, 3));
console.log(memoizedAdd(2, 3));
console.log(memoizedAdd(4, 5));

const factorial = memoize(function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
});

console.log(factorial(5));
console.log(factorial(5));
