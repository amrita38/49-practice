const users = [
  {
    id: 1,
    profile: {
      name: "Ani",
      city: "Jamshedpur",
    },
  },
  {
    id: 2,
    profile: {
      name: "Riya",
      city: "Delhi",
    },
  },
];

// Using map() and nested destructuring,
// return:
//
// [
//   "Ani - Jamshedpur",
//   "Riya - Delhi"
// ]

// Write your code below
 
const user = users
.map(({profile:{name,city}})=>{
    console.log(name,"-", city)
});
console.log(user)