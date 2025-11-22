/*
forEach Loop in Arrays
arr.forEach(callBackFunction)
CallbackFunction:Here, it is a function to execute for
                 each element in the array
*A callback is a function passed as an argument to another function

for each loop in arrays:It is a method (like for string we use touppercase,lowercase same like that it is also the method of the function used for ) 
*Function can takes number,function and string as a parameter*/
//EXAMPLE 1
let arr=[1,2,3,4,5];
arr.forEach(function my_function(val){//value at each index will be added in values
    console.log(val);
});

//EXAMPLE 2 WE MAINLY DO OUR WORK WITH CONST ARROW FUNCTION
let arr1=[1,2,3,4,5,6];
arr1.forEach((val) => {
    console.log(val);
});