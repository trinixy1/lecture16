// 1. შექმენით do while ციკლი, რომელიც გამოტანს რიცხვებს 1-დან 10-მდე.
//

tempValue = 1;

do {
  console.log(tempValue);
  tempValue = tempValue + 1;
} while (tempValue <= 10);

// 2. დაწერეთ do while ციკლი, რომელიც მოითხოვს მომხმარებლის სახელის შეყვანას მანამ,
//  სანამ ტექსტში "გთხოვთ" არ იქნება შეტანილი, გამოიყენეთ includes().

console.log("");

let namePerson = "";

do {
  namePerson = prompt(
    "Please enter the name (use world 'Please' to finish entering.): "
  );
} while (
  !namePerson.toLowerCase().includes("please") ||
  namePerson.toLowerCase().replaceAll("please", "").trim() === ""
);

namePerson = namePerson.toLowerCase().replaceAll("please", "").trim();

console.log(`You entered name: ${namePerson}`);

// 3. შექმენით do while ციკლი, რომელიც შემთხვევითი
//  რიცხვების გენერაციას გააგრძელებს მანამ, სანამ არ გამოიტანთ რიცხვს 5.

console.log("");

let random5 = 0;

do {
  random5 = Math.floor(Math.random() * 10);
  console.log(`Random generated number is: ${random5}`);
} while (random5 != 5);

// 4. შექმენით do while ციკლი, რომელიც მომხმარებელს კითხავს ასაკს მინიმუმ ერთხელ,
// და ციკლს აგრძელებს, სანამ ასაკი არ იქნება 18-ზე მეტი.

console.log("");

let personAge = 0;

do {
  personAge = prompt(
    "Please enter your age (if you are 18 or bigger you will exit the code): "
  );
  console.log(`Your age is: ${personAge}`);
} while (personAge < 18);

// 5. შექმენით მასივი სახელებით და გამოიყენეთ forEach, რომ დააბეჭდოთ თითოეული სახელი.

console.log("");

let arrayNames = ["Name1", "Name2", "Name3"];

arrayNames.forEach((element) => {
  console.log(element);
});

// 6. შექმენით რიცხვების მასივი და forEach-ით მოიმატეთ თითოეული ელემენტი 2-ით,
// შემდეგ კი დააბეჭდეთ.

console.log("");

let arrayNumbers = [1, 2, 3, 4, 5, 6, 7, 8];

arrayNumbers.forEach((element, index) => {
  console.log(
    `Value of element [${index}] - ${element} increased by 2 is: ` +
      (element + 2)
  );
});

// 7. შექმენით რიცხვების მასივი და გამოიყენეთ map, რომ მიიღოთ ახალი მასივი,
// სადაც თითოეული რიცხვი გაორმაგებულია.

console.log("");

let arrayNumbersNew = arrayNumbers.map((element) => {
  return element * 2;
});

console.log("");

arrayNumbersNew.forEach((element, index) => {
  console.log(`Value of element ${index} in new array is: ` + element);
});

// 8. დაწერეთ კოდი, რომელიც გამოიყენებს map-ს სახელების მასივში და მიიღებთ ახალ მასივს,
// სადაც ყველა სახელი დიდ ასოებადაა გადაყვანილი.

console.log("");

let arraySmallNames = ["namesmall1", "namesmall1", "namesmall1"];

let arrayInitNames = arraySmallNames.map((element) => {
  return element.charAt(0).toUpperCase() + element.slice(1);
});

arrayInitNames.forEach((element, index) => {
  console.log(`Value of element ${index} in Capitilized array is: ` + element);
});

// 9. შექმენით მასივი price მნიშვნელობებით და map-ის დახმარებით გამოთვალეთ ფასების
// 10%-იანი დისკონტი და ახალი ფასები შეინახეთ ახალ მასივში.

console.log("");

let arrayProducts = ["Product1", 10, "Product2", 20, "Product3", 100];

let arrayProductsDiscounted = arrayProducts.map((element, index) => {
  if (index % 2 === 0) {
    return element;
  } else {
    return element * 0.9;
  }
});

for (let i = 0; i < arrayProductsDiscounted.length; i += 2) {
  console.log(
    `Price of product ${arrayProductsDiscounted[i]} after discount is: ${
      arrayProductsDiscounted[i + 1]
    }`
  );
}

// 10. შექმენით ობიექტების მასივი, რომლებიც შეიცავენ პროდუქტებსა და მათ რაოდენობას.
// map-ის გამოყენებით, შექმენით ახალი მასივი, სადაც მხოლოდ პროდუქტის სახელებია.

console.log("");

let arrayObjects = ["Object1", 10, "Object2", 20, "Object3", 100];

let arrayObjectsProductsOnly = arrayObjects.map((element, index) => {
  if (index % 2 === 0) {
    return element;
  }
});

for (let i = 0; i < arrayObjectsProductsOnly.length; i += 2) {
  console.log(`Product is: ${arrayObjectsProductsOnly[i]}`);
}

// 11. დაწერეთ map ფუნქცია, რომელიც მიიღებს ტექსტების მასივს და
// თითოეულ სიტყვაში პირველ ასოს დიდი ასოებით დაბეჭდავს.

console.log("");

let inputText = prompt("Enter array text here:").trim().split(/\s+/);

function capitalizeWords(arrayText) {
  return arrayText.map((word) => word.charAt(0).toUpperCase() + word.slice(1));
}

inputText = capitalizeWords(inputText);

console.log(`Capitalized array is: ${inputText}`);

// 12. შექმენით რიცხვების მასივი და filter ფუნქციის გამოყენებით მიიღეთ მხოლოდ ლუწი რიცხვები.

console.log("");

let numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let evenNumbersArray = numbersArray.filter((num) => num % 2 === 0);

for (let i = 0; i < numbersArray.length; i++) {
  console.log(`Source array is: ${numbersArray[i]}`);
}

console.log("");

for (let i = 0; i < evenNumbersArray.length; i++) {
  console.log(`Even array is: ${evenNumbersArray[i]}`);
}

// 13. შექმენით სიტყვების მასივი და filter-ის გამოყენებით მიიღეთ მხოლოდ ის სიტყვები,
// რომელთა სიგრძე 5-ზე მეტია.

console.log("");

let arrayWords5 = [
  "Fir",
  "First",
  "Sec",
  "Second",
  "Thir",
  "Third",
  "Four",
  "Fourth",
];

arrayWordsLength5 = arrayWords5.filter((element) => element.length > 5);

for (let i = 0; i < arrayWords5.length; i++) {
  console.log(`Source array of elements is: ${arrayWords5[i]}`);
}

for (let i = 0; i < arrayWordsLength5.length; i++) {
  console.log(
    `Array element which length is greater than 5 is: ${arrayWordsLength5[i]}`
  );
}

// 14. დაწერეთ პროგრამა, რომელიც ფილტრავს რიცხვების მასივს და დააბრუნებს
// მხოლოდ 0-ზე ნაკლებ რიცხვებს.

console.log("");

let arrayNumbersNegPos = [
  0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5, -6, 6, -7, 7, -8, 8, -9, 9, -10, 10,
];

arrayNumbersPositive = arrayNumbersNegPos.filter((element) => element > 0);

console.log(
  `Positive values in the array [${arrayNumbersNegPos.join(
    ", "
  )}] are [${arrayNumbersPositive.join(", ")}]`
);
