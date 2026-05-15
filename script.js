

const divide = () =>{
    const num1= Number(prompt("Enter number to devide :"));
    const num2= Number(prompt("Enter number to devide by :"));
    
    
    return new Promise((resolve,reject)=>{
        console.log("Dividing" + num1 + " by " +num2+ "....");
        if (num2 == 0){
            reject("Division by 0 is not allowed");
        }else{
            resolve(num1/num2);
        }
    });
}
divide().then((res)=> {
    console.log("Result:",res)
})
.catch((err) => {
    console.log("Error :", err);
    
}).finally(()=>{
    console.log("The opration is done");
    
})

