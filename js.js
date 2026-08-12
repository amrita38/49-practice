function makecofee(cofee_name ,serve_it){
    console.log("we are making cofee name"," ",cofee_name);
    serve_it("Amrita")
}
function serve_it(name){
    console.log("now serve coffe to",name)
}
makecofee("black cofee", (name)=>{
    console.log("now serve cofee to",name)
});
