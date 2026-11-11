console.log("Calculating factorial!");

const factorial = (a)=>{
    var res = 1;
  for(let i = 1; i<=a; i++){
    res = res*i;
  }
  return res;
}

console.log(factorial(5));