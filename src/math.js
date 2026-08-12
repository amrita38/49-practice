// function add(a, b) {
//   return a + b;
// }
// function mul(a, b) {
//   return a * b;
// }
// function div(a, b) {
//   return a / b;
// }
// function sub(a, b) {
//   return a - b;
// }
// module.exports={
//     add,
//     mul,
//     div,
//     sub,
// }

const { log } = require("node:console");

function Even(num){
    if (num%2==0){
        console.log("even")
    }else{
        console.log("odd")
    }
}

module.exports={
    Even,
}