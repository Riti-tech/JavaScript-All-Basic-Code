//Loops in JS
//Loops are used to execute a piece of code again & again
//for loop
for(let i=1;i<=5;i++){
    console.log("Hello World")
}
//calculate sum of 1 to 5
let sum=0;
for(let i=1;i<=5;i++){
    sum=sum+i;
}
console.log("sum of 1 to n number is:",sum)
//while loops in JS
//Syntax
//[while(condition){
     //do some work
     //}]
     //updatation

     //do-while Loop
     //Syntax
     //[do{
          //do some work
          //}while(condition);]

//example of do while
let i=1;
do{
    console.log("Hello World");
    i++
}
while(i<=5);

//The most popular loop is for loop among loops
//There are two special loop
//1)for-of loop
//2)for-in loop
/*These loops helps us to iterate some special data type
  for of loop helps us to iterate data from string and arrays
  example for string iteraton of for-of loop*/

  let str="ApnaCollege";
  for(let i of str){
    console.log("i=",i);
  }



  let str1="ApnaCollege";
  let size=0;
  for(let i of str1){
    console.log("i=",i);
    size++
  }
  console.log("string size=",size);

  //for-in loop
  /*Syntax for-in loop
   for(let key un objVar){
      //do some work  
   }*/

      let student={
        name:"Amir Sir",
        age:20,
        cgpa:7.5,
        ispass:true
      };

      for(let i in student ){ //it will return key values of objects so we can consider or name it as key 
        console.log(i);
      }

      for(let key in student ){ //it will return key values of objects
        console.log("key=",key,"value=",student[key]);
      }


