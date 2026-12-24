const a = [1, 2];
const b = [3, 4];
a.push.apply(a, b);
console.log(a);
