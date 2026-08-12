const number = [1,2,3,4,5,6];
const even =number.filter((num)=>{
    return num%2===0;
});
console.log(even);


//  Q2
const ages =[12,18,25,15,30]

const adult=ages.filter((age)=>{
    return age>=18
})
console.log(adult)
