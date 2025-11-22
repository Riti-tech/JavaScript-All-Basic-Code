/*Arrays in JS
Array Methods
Push():add to end(the new element or value we add will be added to the last)
Pop():delete from end and return(It helps to delete items from the last index of array)
toString();converts array to string
examples */

let fooditems=["potato","apple","litchi","Tomato"]
console.log(fooditems);
fooditems.push("Cauliflower");
console.log(fooditems);
fooditems.push("Banana","Spinach");
console.log(fooditems);
fooditems.pop();
console.log(fooditems);//it will remove pineaplle from the array
fooditems.pop();//(it will not remove selected items or any items we want it will only delete last item of array in this case its apple )
console.log(fooditems);
let deleteditem=fooditems.pop();
console.log(deleteditem);
console.log(fooditems);

//toString()
//1)example
let fooditems1=["potato","apple","litchi","Tomato"]
console.log(fooditems1);
console.log(fooditems1.toString());
//2)example
let marks=[97,98,97,93,96,94];
console.log(marks)
console.log(marks.toString());