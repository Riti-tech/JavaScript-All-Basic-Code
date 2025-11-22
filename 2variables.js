fullname="Tony Yadav"
age=21;
console.log(fullname)
console.log(age)
//Javascript is a dynamically typed language we do not need to tell that we are storing int value,string value,float value or any value.
//a=b (doesn't mean that a is equals to b but it means that b value is assigned to a)
//Variables are case sensitive in js
//only letter,digits,underscore(_) or $ is allowed.(not even space),Reserved words cannot be variable names.

//Varaiables are declared in 3 ways 
//var,let,const
//var:Variable can be re-declared and updated.A global scope variable.
//let:Variable cannot be re-declared but can be updated.Ablock scope variable.it is announced after 2015
//const:Variable cannot be re-declared or updated.A block scope variable.(it is made after 2015)
//example of let variable
let a;// we can give value to let variable at any time
a=10;//we declare let variable value here at 2nd line this i s just the example
console.log(a)
//example of const variable
const b=20;// we must declare value of const variable firstly,we cannot declare it in 2nd line.
console.log(b)