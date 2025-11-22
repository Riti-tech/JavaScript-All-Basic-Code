//Condiitional Statement Programming
//if condition (Syntax)
let age=20;
if(age>18){
    console.log("You are elligible for voting")
}

//example 2
if(2+2===4){
    console.log("It is a true Statement")
}
//example 3
let num;
num=20;
if(num%2===0){
    console.log("It is even number")
}
//example 4
const num1=21;
if (num1%2!==0){
    console.log("It is 0dd number")
}

//if else statement Syntax
let mode="Light"
let color;
if(mode==="dark-mode"){
    color="black";
}else{
    color="white"
}
console.log(color)

//if else statement
let age1=16;
if (age1>=18){
    console.log("Vote");
}else{
    console.log("not vote");
}

//else-if Statement
let mode1="dark";
let color1;
if(mode1 === "dark"){
    color1="black"
}else if(mode1==="blue"){
    color1="blue";
}else if(mode1==="pink"){
    color1="pink";
}else{
    color1="while"
}
console.log(color1)
