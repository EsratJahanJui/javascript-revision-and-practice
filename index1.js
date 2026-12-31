//1. Check if a number is positive, negative or zero.
 let numBer = - 4;

if (numBer === 0){
    console.log("Zero")
} else if (numBer < 0){
    console.log("negetive")
}else if (numBer > 0){
    console.log("positive")
}

switch (true){
    case numBer === 0 :
        console.log("Zero");
        break;

    case numBer < 0 :
        console.log("negetive");
        break;
    case numBer > 0 :
        console.log("positive");
        break
}
 