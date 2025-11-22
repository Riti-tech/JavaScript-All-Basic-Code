//There are 7 primitive data in java script
//Number,String,Bollean,Undefined,Null,BigInt,Symbol
//And there is also some non-primitive data 
//Objects-{Collection of values} like Arrays and Function

//Example of Non-primitive data
const student={name:"Ram",
    age:20,
    cgpa:8.57,
    isPass:true
};
console.log(student)
console.log(typeof(student))//it will print object
//here name,age,cgpa,ispass are key and Ram,20,8.57,true are values of  these keys
//we can acces objects key value in 2 ways
//1st way= object.key and 2nd way=object[Key]
//example 1st way
console.log(student.name)
//example 2nd way
console.log(student["age"])
//we can also change the value of object by accessing it 
//we can increase the age of this object
student["age"]=student["age"]+20
console.log(student)
console.log(student["age"])
    student["name"]="Shrawan Kumar";//here we change the value of name in an object.
console.log(student)
    student["Fullname"]="Raghu";//we can also add keys and values in this object
console.log(student)
//we may be confused that how we are able to change const value, so the answer is that
//we can change const value which are inside the object but we cannot change the value which are outside the object

//we can update let variable,and we can also update the key values of const varaible of which object are made.


