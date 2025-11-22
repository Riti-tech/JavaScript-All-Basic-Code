/* String in JS
   String is a sequence of characters used to represent text
   Create String
   let str="Apna College";
   String length
   str.length
   String Indices
   str[0],str[1],str[2] */

   let str="Apna College ";
   let str2="Shradha";
   console.log(str.length);
   console.log(str2.length);
   console.log(str[0]);//same way to print the string
   console.log(str[1]);//same way to print the string
   console.log(str[2]);
   console.log(str[3]);
   console.log(str[4]);
   console.log(str[5]);
   console.log(`${str[0]}`);//same way to print the string
   console.log(`${str[1]}`);//same way to print the string
   console.log(`${str[2]}`);  
   console.log(`${str[3]}`);
   console.log(`${str[4]}`);
   /*
   Template Literals in JS
   A way to have embedded expressions in strings
   it is also called special string which is usually,
   used to write sentences*/
let specialstring=`Coding is my new love`
console.log(specialstring);

//This is mainly used to write sentences in on line let me show the example

let obj={
   item:"pen",
   price:10
};
let output=`The cost of ${obj.item} is ${obj.price} rupees`;
console.log(output)


let obj1={
   item:"pen",
   price:10
};

console.log("The price of ",obj1.item, "is",obj1.price);
console.log("The price of " + obj1.item + " is " + obj1.price);
console.log(`The price of ${obj1.item} is ${obj1.price}`); // Using template literals

