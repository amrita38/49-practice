const numbers = [
  [10, 20],
  [30, 40],
  [50, 60],
];

// Using map() and array destructuring,
// return:
//
// [
//   30,
//   70,
//   110
// ]
//
// (Hint: Add both values of each inner array.)

// Write your code below

const no =numbers.map(([a,b])=>{
  return a+b

})
console.log(no)