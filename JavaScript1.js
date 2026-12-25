// CityDrive Car Rental
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
// Ask car numbers and days
rl.question("How many Small Cars?", function (sm) {
  rl.question("How many Sedans", function (sd) {
    rl.question("How many SUVs", function (suv) {
      rl.question("How many Luxury Cars?", function (lc) {
        rl.question("How many Vans", function (v) {
          rl.question("How many days do you want to rent?", function (day) {
            // Ask GPS and check input
            rl.question("Do you want GPS Navigation?(1=Yes,0=No):", function (gps) {
                let gpscost = 0;
              if (gps == 1) gpscost = 10; else if (gps == 0) gpscost = 0; else { console.log("Wrong Type"); rl.close(); return; }
            // Ask child seat and check input
              rl.question("Do you want Child Seat?(1=Yes,0=No):", function (cs) {
                let cscost = 0;
                if (cs == 1) cscost = 8; else if (cs == 0) cscost = 0; else { console.log("Wrong Type"); rl.close(); return; }
                // Ask insurance and check input
                rl.question("Do you want Insurance?(1=Yes,0=No):", function (is) {
                  let iscost = 0;
                  if (is == 1) iscost = 15; else if (is == 0) iscost = 0; else { console.log("Wrong Type"); rl.close(); return; }
                 const price1 = Number(sm) * 45 * day, price2 = Number(sd) * 60 * day, price3 = Number(suv) * 85 * day, price4 = Number(lc) * 120 * day, price5 = Number(v) * 100 * day;
                 const total = price1 + price2 + price3 + price4 + price5, addition = gpscost + cscost + iscost;
                 let discount = 0; if (total >= 300) discount = 30; else discount = 0;
                 const final = total + addition - discount;
                 // Print the receipt
                  console.log("CITYDRIVE RENTAL RECEIPT");
                  console.log("Small Car: " + sm + " x $45 x " + day + " days = $" + price1);
                  console.log("Sedan: " + sd + " x $60 x " + day + " days = $" + price2);
                  console.log("SUV: " + suv + " x $85 x " + day + " days = $" + price3);
                  console.log("Luxury Car: " + lc + " x $120 x " + day + " days = $" + price4);
                  console.log("Van: " + v + " x $100 x " + day + " days = $" + price5);
                  console.log("Additional Services:");
                  console.log("GPS Navigation: $" + gpscost);
                  console.log("Child Seat: $" + cscost);
                  console.log("Insurance: $" + iscost);
                  console.log("Vehicle rental total: $" + total);
                  console.log("Additional services: $" + addition);
                  console.log("Discount: $" + discount);
                  console.log("Final amount: $" + final);
                  // Ask for payment until enough
                  function askPayment() {
                    rl.question("Enter payment amount: $", function (pay) {
                      const payment = Number(pay);
                      if (isNaN(payment) || payment < final) { console.log("Insufficient payment."); askPayment(); }
                      else { console.log("Payment received: $" + payment); console.log("Change: $" + (payment - final)); rl.close(); }
                    });
                  }
                  askPayment();
                });
              });
            });
          });
        });
      });
    });
  });
});