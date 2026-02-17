let number;

while (true) {
  number = prompt("Enter a Number Greater than 100:");

  if (number === null || number === "") {
    break;
  }

  if (Number(number) > 100) {
    break;
  }
}

if (number !== null && number !== "") {
  console.log("You entered: " + number);
}

// ctrl ?

//Alt Shirt A
