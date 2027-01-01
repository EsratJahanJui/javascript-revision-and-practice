// 8.Calculate an electricity bill: first 100 units cost 5 taka each, the rest cost 8 taka each (a practice rate).
// Next, problem 8: electricity bill. The first 100 units cost 5 taka each, and the units after that cost 8 taka each.

// For example, 80 units cost 400 taka, and 150 units cost 900 taka.

// Hints:

// Use if...else.
// For 150 units, don't charge all of them at 8 taka. Only the extra 50 cost 8.
// Show "Invalid units" for a negative number.

let electricityUnit = 105 ;
if (electricityUnit > 0){
    if(electricityUnit  <= 100){
        let electricityBill = electricityUnit * 5 ;
        console.log(electricityBill);
    } else if (electricityUnit > 100){
        let afterHundred = electricityUnit - 100;
        let afterHunderBill = afterHundred * 8 ;
        let firstHundred = 100 * 5 ;
        let totalBill = firstHundred + afterHunderBill ;
        console.log(totalBill);
    }

}else {
    console.log("invalid unit number")
}

// other way to do that 
// Number.isFinite() is true only for a real number, so it rejects text, true, NaN and Infinity. If the value comes from an input box, check that it isn't empty, then convert it with Number().

const units = 105;
const LIMIT = 100;
const LOW_RATE = 5;
const HIGH_RATE = 8;

if (!Number.isFinite(units) || units < 0) {
  console.log("Invalid unit number");
} else if (units <= LIMIT) {
  console.log("Total bill: " + units * LOW_RATE + " taka");
} else {
  const bill = LIMIT * LOW_RATE + (units - LIMIT) * HIGH_RATE;
  console.log("Total bill: " + bill + " taka");
}
