// //READ THIS AFTER 16ARRAYMETHODS.JS AND 17ARRAYMETHODS.JS

// /*Slice():returns a piece of the array(IT DO NOT CHANGE IN ORIGINAL ARRAY)
//           slice(startidx,endidx)
//   Splice():change original array(add,remove,replace) 
//           splice(startidx,delCount,newEL1..) 
// EXAMPLE 1 FOR SLICE() */

// let marvelHeroes=["Thor","Spiderman","Ironman","Antman","Dr.Strange"];
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(1,2));//it will print the elemnts from 1 and will exclude the last element here last element is 2
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(1,3));//it will print the elemnts from 1 and will exclude the last element here last element is 3
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(0,1));//it will print the elemnts from 0 and will exclude the last element here last element is 1
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(4));//it will print the elemnts from the given value
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(3));//it will print the elemnts from the given value
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(2));//it will print the elemnts from the given value
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(1));//it will print the elemnts from the given value


//EXAMPLE FOR SPLICE() (this can totally change the array it takes 3 parameters from coders)
let array=[1,2,3,4];
console.log(array);
array.splice(1,2,100,200,4,6,"RAM","SHYAM");
console.log(array);
array.splice(1,2,100,200,4,6,"RAM","SHYAM");
console.log(array);
//One more example
let array1=[1,2,3,4,"Babu"];
console.log(array1);
array1.splice(2,2,100);//(here starting index=2 and will delete 2 elements including starting element and the new element will be replaced in the place of deleted element)
console.log(array1);

//Add Element
//we can also add element at any place in array using splice 
let array2=[100,200,300,400,500];
array2.splice(2,0,1);//output[100,200,1,400,500]
console.log(array2);

//Delete Element
//we can also delete any element suing this technique
let array3=[400,500,600,700,800];
array3.splice(3,1);//it will delete 1 elemet at index 3
console.log(array3);//output will be[400,500,600,800]

let array4=[400,500,600,700,800];
array4.splice(3,0);//it will delete 0 elemet at index 3
console.log(array4);

let array5=[400,500,600,700,800];
array5.splice(3,2);//it will delete 2 elemet at index 3 including index 3 and 1 more element
console.log(array5);

//Replace Element
//1)Example
let array6=[400,500,600,700,800];
array6.splice(1,1,2);//it will replace index 1 element with 2
console.log(array6);
//2)Example
let array7=[400,500,600,700,800];
array7.splice(3,1,4);//it will replace index 3 element with 4
console.log(array7);

let array8=[400,500,600,700,800];
array8.splice(2);//it will remove all the elements after index 2
console.log(array8);

/*
when we use slice(4) we use to print all the elements including index element after that index
but splice is opposite if we do splice(4) it will remove all the elemets after the index 4 */ 



