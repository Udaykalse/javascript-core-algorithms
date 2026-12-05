const obj1 = {
  title: "Amey",
  age: 25,
};
const obj2 = {
  title: "Aman",
  age: 24,
};

// // const obj3 = { ...obj1, ...obj2 };  // Output :- { title: 'Aman', age: 24 }
// const obj3 = Object.assign({},obj1,obj2) // Output :- { title: 'Aman', age: 24 }

// // console.log(obj3)
// console.log(Object.assign(obj1,obj2)) // Output :- { title: 'Aman', age: 24 }

const merged = { ...obj1, ...obj2 };
const obj1Wins = { ...obj2, ...obj1 };
console.log(merged,obj1Wins)

