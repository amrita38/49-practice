const students = [
  { name: "Aman", marks: 80 },
  { name: "Riya", marks: 45 },
  { name: "John", marks: 90 },
  { name: "Sara", marks: 60 },
];

// Using filter(), map(), and destructuring,
// return an array of names of students
// whose marks are strictly greater than 60.

// Expected Output:
// ["Aman", "John"]

// Write your code below

const student = students
.filter(({ marks }) => marks>60)
.map(({name})=>name);

console.log(student);
