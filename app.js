// ----------------------------1-masala----------------------------------------
const user = { name: "Ali", age: 25 };

function getUserInfo(user) {
  return `Ismi: ${user.name}, Yoshi: ${user.age}`;
}
const result = getUserInfo(user);
console.log(result);

// ----------------------------2-masala----------------------------------------
const product = { name: "Telefon", price: 1000 };

function soliq(product) {
  product.priceWithTax = product.price * 1.12;
  return product;
}
const result = soliq(product);
console.log(result);

// ----------------------------3-masala----------------------------------------
const car = { model: "Cobalt", year: 2022, color: "oq" };

function malumot(car) {
  return `${car.color} rangli ${car.model}, ${car.year}-yil`;
}
const result = malumot(car);
console.log(result);

// ----------------------------4-masala----------------------------------------
const user = { name: "Ali", email: "ali@gmail.com" };

function email(user) {
  return "email" in user;
}
const result = email(user);
console.log(result);

//  ----------------------------5-masala----------------------------------------
const book = { title: "JS Fundamentals", author: "Mirzo" };

function checkProperty(obj, key) {
  return key in obj;
}
const result = checkProperty(book, "author");
console.log(result);
const result2 = checkProperty(book, "price");
console.log(result2);

// ---------------------------- 6.1-masala----------------------------------------
const employees = [
  { name: "Ali", salary: 1000 },
  { name: "Vali", salary: 1500 },
];

function getTotalSalary(employees) {
  let total = 0;
  for (let i = 0; i < employees.length; i++) {
    total += employees[i].salary;
  }
  return total;
}
const result = getTotalSalary(employees);
console.log(result);

//  ----------------------------6.2-masala----------------------------------------
const car = { model: "Cobalt", distance: 150, time: 3 };

function calculateSpeed(car) {
  car.speed = car.distance / car.time;
  return car;
}
const result = calculateSpeed(car);
console.log(result);

//  ----------------------------7-masala----------------------------------------
const worker = { name: "Ali", start: 9, end: 18 };

function calculateWorkTime(worker) {
  worker.hoursWorked = worker.end - worker.start;
  return worker;
}
const result = calculateWorkTime(worker);
console.log(result);

//  ----------------------------8-masala----------------------------------------
const cube = { side: 4 };

function calculateVolume(cube) {
  cube.volume = cube.side ** 3;
  return cube;
}
const result = calculateVolume(cube);
console.log(result);

// ---------------------------- 9-masala----------------------------------------
const user1 = { username: "test", password: "12345678" };
const user2 = { username: "test", password: "1234" };

function isPasswordStrong(user) {
  user.isStrong = user.password.length > 8;
  return user;
}
const result = isPasswordStrong(user1);
console.log(result);
const result2 = isPasswordStrong(user2);
console.log(result2);

//  ----------------------------10-masala----------------------------------------
const odam = { name: "Laylo", age: 20 };

function calculateBirthYear(odam) {
  odam.birthYear = 2025 - odam.age;
  return person;
}
const result = calculateBirthYear(odam);
console.log(result);

//  ----------------------------11-masala----------------------------------------
const user = Object.freeze({ name: "Ulug'bek", age: 20 });

function updateUser(user) {
  if (Object.isFrozen(user)) {
    return "Obyekt muzlatilgan";
  }
}
const result = updateUser(user);
console.log(result);

//  ----------------------------12-masala----------------------------------------
const car = Object.freeze({ model: "Malibu" });

function checkFrozenStatus(obj) {
  return Object.isFrozen(obj) ? "Muzlatilgan" : "Oddiy";
}
const result = checkFrozenStatus(car);
console.log(result);

//  ----------------------------13-masala----------------------------------------
const person = { name: "Ali" };
Object.seal(person);
function addProperty(obj, key, value) {
  if (Object.isSealed(obj)) {
    return "Yangi xususiyat qo‘shib bo‘lmaydi";
  } else {
    obj[key] = value;
    return obj;
  }
}
const result = addProperty(person, "age", 25);
console.log(result);

// ---------------------------- 14-masala----------------------------------------
const phone = Object.seal({ brand: "iPhone" });

function isItSealed(obj) {
  return Object.isSealed(obj) ? "Yopilgan" : "Yopilmagan";
}
const result = isItSealed(phone);
console.log(result);

//---------------------------- 15-masala----------------------------------------
const book = { title: "JS Fundamentals", author: "Mirzo" };

function checkProperty(obj, key) {
  return key in obj;
}
console.log(checkProperty(book, "author"));
console.log(checkProperty(book, "price"));
