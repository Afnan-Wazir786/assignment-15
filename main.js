

let username = prompt("Enter User Name");
let password = prompt("Enter Your Password");

if (username === "Afnan@786786" && password === "786786") {
    alert("Login successful");
}
else if (username === "Afnan@786786" && password !== "786786") {
    alert("Wrong Password");
}
else {
    alert("Invalid Username");
}