/*
Let's Practice
Qs.Create a function using the"function"Keyword that 
takes a String as an argument & returns the number of
vowels in the string. */
function countVowels(str){
    let count=0;
    for(const char of str){
        if(char === "a"||char==="e"||char==="i"||char==="o"||char==="u"){
            count++;
        }
    }
    console.log(count);
}

countVowels("apnaCollege");
countVowels("Hritik_Yadav");

//Create an arrow function to perform the same task.
const countVow=(str)=>{
    let count=0;
    for(const char of str){
        if(char === "a"||char==="e"||char==="i"||char==="o"||char==="u"){
            count++;
        }
    }
    return count++;

};
countVow("aeiou");