// // CALCULATOR FUNCTION
// function add(a, b) {
//   return a + b;
// }

// function subtract(a, b) {
//   return a - b;
// }

// function multiply(a, b) {
//   return a * b;
// }

// function divide(a, b) {
//   if (b === 0) {
//     return "Cannot divide by zero!";
//   }
//   return a / b;
// }

// console.log("Testing Calculator");
// console.log("Add (8 + 2):", add(8, 2));
// console.log("Subtract (8 - 2):", subtract(8, 2));
// console.log("Multiply (8 * 2):", multiply(8, 2));
// console.log("Divide (8 / 2):", divide(8, 2));

// //STRING METHODS
// function formatName(name) {
//   return name.toUpperCase();
// }

// function cleanInput(text) {
//   return text.trim();
// }

// console.log("\n String Method Tests");
// console.log("Format Name:", formatName("john emmanuel"));
// console.log("Clean Input:", cleanInput("   hello world!   "));

// //COMBINING FUNCTIONS
// console.log("\nCombined Logic Test");
// let rawInput = "   john emmanuel   ";
// let cleaned = cleanInput(rawInput);

// if (cleaned.length > 0) {
//   console.log("Final Output:", formatName(cleaned));
// }

// //


// let age = 54;

// if (age>=18){
//   console.log("Access Granted");
// }
// else {
//   console.log("Access Denied");
// }

// //CHECKING EMPTY NAME
// let name = "Emmanuel";

// if (!name || name.trim() === ""){
//   console.log("Error: Name cannot be empty");
// } else {
//   console.log("Name is Valid")
// }

// //CHECKING EMAIL
// let email = "john@gmailcom";

// if(!email || email.trim() === ""){
//   console.log("Email is required");
// } else if(!email.includes("@")|| !email.includes(".")){
//   console.log("Please enter a valid email address");
// }else {
//   console.log("Email is valid!");
// }

// //CHECKING PASSWORD LENGTH
// let password = "Emmanuel";

// if(!password){
//   console.log("Password Required");
// } else if(password.length < 8) {
//   console.log("Password must be at least 8 characters long");
// } else if(password === password.toLowerCase() || password === password.toUpperCase()){
//   console.log("Password has to have one lowercase and one uppercase");
// } else{
//   console.log("Password is valid!");
// }

let num = [1, 2, 3];

for (let i = 0; i < num.length; i++){
  console.log(num[i] * 2);
}

