function titleCase(str) {
let lowerCase = str.toLowerCase();

let words = lowerCase.split(" ");

for(let i = 0; i < words.length; i++) {
let firstLetter = words[i][0].toUpperCase();
let theRestLetter = words[i].slice(1);
let combineLetter = firstLetter + theRestLetter;
words[i] = combineLetter;



}
return words.join(" ");
}



console.log(titleCase("javascript is fun"));
