// 5.Check if a letter is a vowel or consonant.
let letter = "B";
let lowerLetter = letter.toLowerCase();
const hasLetter = /[a-zA-Z]/.test(lowerLetter);
 
if(lowerLetter.length === 1 &&  hasLetter){
    if (
  lowerLetter === "a" ||
  lowerLetter === "e" ||
  lowerLetter === "i" ||
  lowerLetter === "o" ||
  lowerLetter === "u"
) {
  console.log(lowerLetter + " Latter is vowel");
} else {
  console.log("the letter is consonant");
}

}else {
    console.log("Invalid Input");
}

// other way of problem 5 
const letterr = "B";
const lower = letterr.toLowerCase();
const isLetter = /^[a-z]$/.test(lower);

if (!isLetter) {
  console.log("Invalid input");
} else if ("aeiou".includes(lower)) {
  console.log(lower + " is a vowel");
} else {
  console.log(lower + " is a consonant");
}
