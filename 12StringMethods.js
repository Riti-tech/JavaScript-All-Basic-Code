/*
String Methods in JS
These are built-in functions to mainpulate a String
i)str.toUpperCase() it chnages the lower case values to upper case
ii)str.toLowercase() it changes values of string from upper to lower cased
iii)str.trim()       it will remove white-spaces from strings (Starting spaces and ending spaces)
*/
let str="  Apna College  ";
let newstr=str.toUpperCase(); //The updated value will be stored in new string
let newstr1=str.trim();  //it is used to remove the white spaces from the string
console.log(str);
console.log(newstr);
console.log(newstr1); 
/*
str.slice(start,end?)//returns part of string
str1.concat(str2)//joins str2 with str1
str.replace(searchVAL,newVal)
str.charAt(idx)*/
let str2="Hello myself new coder in this coding world";
console.log(str2.slice(1,7)); //returns part of string from index 1 to 6 (not including 6)
console.log(str.concat(str2));
console.log(str2.replace("Hello","World"));
console.log(str2.charAt(4));