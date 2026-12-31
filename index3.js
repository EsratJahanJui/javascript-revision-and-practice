// 3.Find the largest of three numbers.

const numList = [33, 99, 47]

if ( numList[0] >= numList[1] && numList[0] >= numList[2]){
    console.log( "biggest number is :" +  numList[0] )
} else if ( numList[1] >= numList[0] && numList[1] >= numList[2]){
     console.log( "biggest number is :" +  numList[1])
}else if ( numList[2] >= numList[0] && numList[2] >= numList[1])  {
    console.log( "biggest number is : " + numList[2])
}
// other way for number 3
const numListt = [33, 99, 49];
const [a, b, c] = numListt;

if (a >= b && a >= c) {
  console.log("Biggest number is: " + a);
} else if (b >= a && b >= c) {
  console.log("Biggest number is: " + b);
} else {
  console.log("Biggest number is: " + c);
}
// other way for number 3
let n =Math.max(44, 76,432);

console.log(n);
