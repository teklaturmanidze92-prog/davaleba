const multiply = (a, b) => a * b;

function sayHello(name) {
  return "Hello, " + name;
}

function checkWord(text) {
  if (text.includes("JS")) {
    return text.toUpperCase();
  } else {
    return text.toLowerCase();
  }
}

const myBackpack = ["book", "pen"];
myBackpack.push("notebook");
myBackpack.unshift("water");
myBackpack.pop();
console.log("Array length:", myBackpack.length);
console.log("Contains 'pen':", myBackpack.includes("pen"));

// 4. Smart Calculator
const simpleCalc = (a, b, action) => {
  if (action === "+") {
    return a + b;
  } else if (action === "-") {
    return a - b;
  } else if (action === "*") {
    return a * b;
  } else if (action === "/") {
    return a / b;
  } else {
    return "Invalid action";
  }
};

console.log("10 / 2 =", simpleCalc(10, 2, "/"));

const students = ["Ano", "Luka", "Niko"];

function addStudent(newName) {
  if (students.includes(newName)) {
    console.log("This student is already in the list!");
  } else {
    students.push(newName);
    console.log("Updated students array:", students);
  }
}

console.log("\nTesting addStudent function:");
addStudent("Luka");
addStudent("George");
