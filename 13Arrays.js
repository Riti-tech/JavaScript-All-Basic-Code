/*
Arrays in JS
It is a collection of items */
let heroes=["Hanuman","Father","Mother","Coding_World"];
let marks=[96,75,48,83,66];
let info=["rahul",86,"Delhi"];
console.log(heroes);
console.log(marks);
console.log(info);
console.log(info.length);
//array is like object;as it stores value like object so it types would be object
console.log(typeof marks);

let country=["Nepal","India","Pakistan","Bangladesh"];
console.log(`The country is ${country[0]}`);
console.log(country[1]);
/*
  Looping over an array
  example:-
  arr1=[h1,h2,h3,h4,h5] index [0,1,2,3,4] length=5(for the last index=length-1)  
*/

//Looping over an array(used to iterate value of(strings,object,arrays))
let marks1=["ram","avajit","nissan","raju","avinash","atish"];//arrays are mutable but string in javascript is not mutable
for(let i=0; i<marks1.length; i++){
    console.log(marks1[i]);
}
//we use for loop in a two way (i)for of and (ii)for in let me show with the help of example
let mark2=["Shyam","avajit","nissan","raju","avinash","atish"];//arrays are mutable but string in javascript is not mutable
for(let element of mark2){
    console.log(element);
}
//one more example to get clear concept
let cities=["Delhi","Udaypur","Gurgaon","Kathmandu","Amdebadh"];
for(let element of cities){
    console.log(element);
}

//
let cities1=["Delhi","Udaypur","Gurgaon","Kathmandu","Amdebadh"];
for(let element of cities1){
    console.log(element.toUpperCase());
}

//for in loop
let cities2=["Delhi","Udaypur","Gurgaon","Kathmandu","Amdebadh"];
for(let index in cities2){
    console.log("indexes=",index,cities[index]);
}
//for in loop is used to iterate the index of the array





