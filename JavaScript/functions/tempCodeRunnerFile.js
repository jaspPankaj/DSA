function calculate(a, b, callback){
    console.log(callback(a,b));
}
function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
calculate(10,5,add);      // 15
calculate(10,5,subtract); // 5
calculate(10,5,multiply);