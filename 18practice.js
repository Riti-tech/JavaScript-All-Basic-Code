/*
Create an array to store companies ->"Bloomberg","Microsoft","Uber","Google","IBM","Netflix"
1)Remove the first company from the array
2)Remove Uber & Add Ola in its place
3)Add Amazon at the end              */

//1)
let companies=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
companies.shift();
console.log(companies);
//2)
let companies1=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
companies1.splice(2,1,"Ola");
console.log(companies1);

//3)
let companies2=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
companies2.push("Amazon");
console.log(companies2);