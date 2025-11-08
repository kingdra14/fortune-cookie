const getFortune = require ('./fortunes');
const colors = require ('ansi-colors');

console.log(colors.green("Your fortune is: "))
console.log(colors.yellow(getFortune()));