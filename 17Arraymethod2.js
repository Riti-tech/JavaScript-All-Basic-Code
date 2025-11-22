/*
Some more methods in array
1)Concat():joins multiple arrays & returns result
2)unshift():add to start (it's same like push method push method used to add at last but unshift add to start)
3)shift():delete from start & return(same like pop method but it is used to remove element from first not from last) */

let marks1=[1,2,3,4,5,6,50,40,37,36];
let name=["codu","coda","menu","mena"];
let food=["rice","panner","pakoda","chola","samosha","bhatura"];
let name_marks=name.concat(marks1);
console.log(name_marks);
//we can concat more than 2 arrays also jsut by using ,
let name_marks1=name.concat(marks1,food);
console.log(name_marks1);

//unshift() example
marks1.unshift("73");
console.log(marks1);

marks1.unshift(74,75,"76",53,"67",3,"37");
console.log(marks1);

//shift() example
name.shift();
console.log(name);//it will remove codu from name as it is the first element


shifteditem=name.shift();
console.log(shifteditem);

name.shift();
console.log(name);
