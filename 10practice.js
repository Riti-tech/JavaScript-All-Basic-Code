/*
Qs1.Print all even numbers from 0 to 100*/

for(let i=0; i<=100; i++)
{
    if(i%2===0){
        console.log("even numbers are:",i);
    }
}

/*
Create a game where you start with any random game number.Ask 
the user to keep guessing the game number until the user enters correct value.*/

let game_number=98;
let user_number=prompt("Guess the game number:");
while(user_number !=game_number){
    user_number=prompt("You enteres wrong number.Guess again:");
}
console.log("Congratulations, you entered the right answer");