/*
function in JS
(Block of code that performs a apecific task, can be invoked whenever needed)

Synatx
function functionName(){                         Function Call Syntax
  //do some work                                  functionName();
}

function functionName(param1,param2 ...){
  //do some work
  
}*/
function my1stfunction(){
    console.log("Welcome to Apna College!");
    console.log("Coders are my friend")
}
my1stfunction();
my1stfunction();//here we call our function two times so value will be printed two times

//2nd example
function my2ndfunction(msg){
    //parameter -> input
    console.log(msg);
}
my2ndfunction("I LOVE JS");//paramater

//3rd example
function sum(a,b){
    //parameter -> input
    sum=a+b;
    console.log(sum);
}



sum(4,4);
//4th example using return function
function add(a,b){
    sm1=a+b
    return sm1;
}
let sumvalue=add(3,4);
console.log(sumvalue);


//multiplication function using return function
function mul(a,b){
    return a*b;
}
multiplication_value=mul(2,3);
console.log(multiplication_value);

