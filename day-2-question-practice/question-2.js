const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Phone", price: 30000 },
  { name: "Pen", price: 20 },
];

// Using filter() and destructuring,
// return only the products whose price is greater than 1000.

// Write your code below
const arr = products.filter(({price})=>{
    return price>1000;
})
console.log(arr)