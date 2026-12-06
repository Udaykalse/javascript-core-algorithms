const arr = [
  "Higher order functions are powerful",
  "JavaScript makes array manipulation clean",
  "   Practice   daily  for interviews  ",
];
const countWords = arr
  .map((s) => s.trim().split(/\s+/).filter(Boolean).length)
  .reduce((a, b) => a + b, 0);

console.log(countWords);
