const users = [
  { name: "Ani", age: 23 },
  { name: "Riya", age: 18 },
  { name: "Rahul", age: 30 },
];

// Using map() and destructuring,
// create a new array that contains:
// ["ANI", "RIYA", "RAHUL"]

// Write your code below

const arr = users.map(({ name }) => {
  return name;
});
console.log(arr);