const employees = [
  { name: "Ani", salary: 50000, active: true },
  { name: "Rahul", salary: 30000, active: false },
  { name: "Riya", salary: 70000, active: true },
  { name: "John", salary: 25000, active: true },
];

// Using filter(), map(), and destructuring:
//
// 1. Keep only active employees.
// 2. Return only their names.
//
// Expected Output:
// ["Ani", "Riya", "John"]

// Write your code below
const employee =employees
.filter(({ active})=> active)
.map(({name})=>name);
console.log(employee)