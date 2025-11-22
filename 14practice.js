/*
1)For a given array with marks of students ->[85,97,44,37,76,60]
Find the average of the entire class*/
let marks=[85,97,44,37,76,60];
let sum=0;
for(let element of marks){
    sum=sum+element;
}
let avg=(sum/marks.length)
console.log("average marks of class is",avg,".");

/*
2)For a given array with prices of 5 items ->[250,645,300,900,50]
  All items have an offer of 10% OFF on them.Change the array to 
  store final price after applying offer.*/
let prices=[250,645,300,900,50];
for(let i=0;i<prices.length;i++){
    let prices1=prices[i]/10;
    prices[i]=prices[i]-prices1;

}
console.log(prices);