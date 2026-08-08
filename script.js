// console.log("My first website!");

//CHECKING EMPTY NAME
let name = "Emmanuel";

if (!name || name.trim() === ""){
  console.log("Error: Name cannot be empty");
} else {
  console.log("Name is Valid")
}

//CHECKING EMAIL
let email = "john@gmail.com";

if(!email || email.trim() === ""){
  console.log("Email is required");
} else if(!email.includes("@")|| !email.includes(".")){
  console.log("Please enter a valid email address");
}else {
  console.log("Email is valid!");
}

//CHECKING PASSWORD LENGTH
let password = "Emmanuel";

if(!password){
  console.log("Password Required");
} else if(password.length < 8) {
  console.log("Password must be at least 8 characters long");
} else if(password === password.toLowerCase() || password === password.toUpperCase()){
  console.log("Password has to have one lowercase and one uppercase");
} else{
  console.log("Password is valid!");
}