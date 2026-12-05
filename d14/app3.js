const obj1 = {
  title: "Amey",
  age: 25,
};
const obj2 = {
  title: "Aman",
  age: 24,
};

const combined = Object.fromEntries(
  Object.keys({ ...obj1, ...obj2 }).map((key) => [
    key,
    key in obj1 && key in obj2 && obj1[key] !== obj2[key]
      ? [obj1[key], obj2[key]]
      : (obj2[key] ?? obj1[key]),
  ]),
);

console.log(combined)