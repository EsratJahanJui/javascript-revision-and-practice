// 9.Check if three sides can make a triangle.
// The rule
// Any two sides added together must be bigger than the third side. So you check all three pairs:
// a + b > c	a + c > b	b + c > a 
let a =Number("4");
let b =Number("9");  
let c = Number("6");
if (b+c > a && c+a >b && a+b > c){
    console.log("Three sides can make a triangle")
}
else{
    console.log("Three sides can't make a triangle")
}