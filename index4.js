// 4. Check if a year is a leap year (divisible by 4 and not by 100, or divisible by 400).
 let leapYear = 1900 ;
 if (leapYear % 4 === 0 && leapYear % 100 !== 0 || leapYear % 400 === 0 ){
    console.log(" Leap Year is : " + leapYear )
 } else {
    console.log(leapYear + " is not a leap year")
 }