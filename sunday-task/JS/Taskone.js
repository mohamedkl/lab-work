const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((num) => num * 2);
console.log(doubled);

const login = prompt("Who's there?");

if (login === "Admin") {
  const password = prompt("Password?");

  if (password === null || password === "") {
    console.log("Cancelled");
  } else if (password === "TheMaster") {
    console.log("Welcome!");
  } else {
    console.log("I don't know");
  }
} else if (login === null) {
  console.log("Cancelled");
} else {
  console.log("I don't know");
}
