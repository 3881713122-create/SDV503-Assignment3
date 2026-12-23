const rl = require("readline").createInterface({ input: process.stdin, output: process.stdout });
const questions = ["Small ($45): ", "Sedan ($60): ", "SUV ($85): ", "Luxury ($120): ", "Van ($100): ", "Days: ", "GPS ($10) 0/1: ", "Child seat ($8) 0/1: ", "Insurance ($15) 0/1: "];
const answers = [];
function ask(i) {
if (i < questions.length) {
rl.question(questions[i], function (t) {
answers.push(Number(t));
ask(i + 1);
});
return;
}
const rental = (answers[0] * 45 + answers[1] * 60 + answers[2] * 85 + answers[3] * 120 + answers[4] * 100) * answers[5], services = answers[6] * 10 + answers[7] * 8 + answers[8] * 15;
let discount = 0;
if (rental >= 300) discount = 30;
const total = rental + services - discount;
console.log(`Rental: $${rental}, Services: $${services}, Discount: $${discount}, Total: $${total}, Payment: $${total}, Change: $0`);
rl.close();
}
ask(0);
