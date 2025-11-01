// 1. Person Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    return `Salom, mening ismim ${this.name}, yoshim ${this.age}da.`;
  }
}

const person1 = new Person("Alijon", 20);
console.log(person1.greet());



// 2. Bank Account
class BankAccount {
  constructor(balance = 0) {
    this.balance = balance;
  }
  deposit(amount) {
    this.balance += amount;
    return `Hisobingizga ${amount} so'm qo'shildi. Balans: ${this.balance}`;
  }
  withdraw(amount) {
    if (amount > this.balance) return "Xatolik: mablag' yetarli emas!";
    this.balance -= amount;
    return `Siz ${amount} so'm oldingiz. Qolgan balans: ${this.balance}`;
  }
}

const account = new BankAccount(50000);
console.log(account.deposit(20000));
console.log(account.withdraw(10000));
console.log(account.withdraw(70000));



// 3. Rectangle Class
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
  perimeter() {
    return 2 * (this.width + this.height);
  }
}

const rect1 = new Rectangle(5, 10);
console.log(`Maydon: ${rect1.area()}, Perimetr: ${rect1.perimeter()}`);

// 4. Student Grade Book
class Student {
  constructor(name, id, grades = []) {
    this.name = name;
    this.id = id;
    this.grades = grades;
  }
  calculateAverage() {
    const total = this.grades.reduce((a, b) => a + b, 0);
    return total / this.grades.length;
  }
}

const student1 = new Student("Dilshod", 101, [90, 85, 95]);
console.log(`${student1.name} o'rtacha bahosi: ${student1.calculateAverage()}`);

// 5. Clock Class
class Clock {
  displayTime() {
    const now = new Date();
    return `Hozirgi vaqt: ${now.toLocaleTimeString()}`;
  }
}

const clock = new Clock();
console.log(clock.displayTime());


// 6. Employee Management
class Employee {
  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  }
  giveRaise(percent) {
    this.salary += this.salary * (percent / 100);
    return `${this.name} maoshi ${percent}% oshirildi. Yangi maosh: ${this.salary}`;
  }
}

const emp = new Employee("Aziz", "Manager", 3000000);
console.log(emp.giveRaise(10));


// 7. Order Management
class Order {
  constructor() {
    this.items = [];
  }
  addItem(item, quantity) {
    this.items.push({ item, quantity });
  }
  removeItem(item) {
    this.items = this.items.filter(i => i.item !== item);
  }
  calculateTotal() {
    return this.items.reduce((t, i) => t + i.quantity, 0);
  }
}

const order = new Order();
order.addItem("Olma", 3);
order.addItem("Banan", 5);
order.removeItem("Olma");
console.log(`Buyurtmalar soni: ${order.calculateTotal()}`);


// 8. Calculator Class
class Calculator {
  add(a, b) { return a + b; }
  subtract(a, b) { return a - b; }
  multiply(a, b) { return a * b; }
  divide(a, b) { return b !== 0 ? a / b : "0 ga bo'lib bo'lmaydi"; }
}

const calc = new Calculator();
console.log(`Qo'shish: ${calc.add(5, 3)}`);
console.log(`Ayirish: ${calc.subtract(10, 4)}`);
console.log(`Ko'paytirish: ${calc.multiply(6, 7)}`);
console.log(`Bo'lish: ${calc.divide(8, 2)}`);


// 9. Stack Implementation
class Stack {
  constructor() {
    this.items = [];
  }
  push(item) { this.items.push(item); }
  pop() { return this.items.pop(); }
  isEmpty() { return this.items.length === 0; }
}

const stack = new Stack();
stack.push("kitob");
stack.push("ruchka");
console.log(stack.pop());
console.log(stack.isEmpty());

// 10. Vehicle and Car Inheritance
class Vehicle {
  constructor(speed) {
    this.speed = speed;
  }
}
class Car extends Vehicle {
  constructor(speed, fuel) {
    super(speed);
    this.fuel = fuel;
  }
}

const car = new Car(180, "Benzin");
console.log(car);

// 11. Zoo Animal Tracker
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }
  speak() {
    return `${this.name} ovoz chiqaryapti.`;
  }
}
class Dog extends Animal {
  speak() { return `${this.name} vov-vov deydi.`; }
}
class Cat extends Animal {
  speak() { return `${this.name} miyov deydi.`; }
}
class Lion extends Animal {
  speak() { return `${this.name} rrraaa deydi.`; }
}

const dog = new Dog("Sharik", "it");
console.log(dog.speak());
const cat = new Cat("Mosh", "mushuk");
console.log(cat.speak());
const lion = new Lion("Simba", "arslon");
console.log(lion.speak());

// 12. E-commerce Product Filter
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  static filterProducts(products, maxPrice) {
    return products.filter(p => p.price <= maxPrice);
  }
}

const products = [
  new Product("Telefon", 300),
  new Product("Noutbuk", 800),
  new Product("Quloqchin", 100)
];
console.log(Product.filterProducts(products, 500));


// 13. User Authentication
class User {
  constructor(username, password) {
    this.username = username;
    this.password = password;
    this.loggedIn = false;
  }
  login(username, password) {
    if (this.username === username && this.password === password) {
      this.loggedIn = true;
      return "Tizimga kirdingiz!";
    }
    return "Login yoki parol xato!";
  }
  logout() {
    this.loggedIn = false;
    return "Tizimdan chiqdingiz!";
  }
}

const user1 = new User("alijon", "12345");
console.log(user1.login("alijon", "12345"));
console.log(user1.logout());


// 14. Flight Booking System
class Flight {
  constructor(flightNumber, departureTime, destination) {
    this.flightNumber = flightNumber;
    this.departureTime = departureTime;
    this.destination = destination;
    this.seats = 3;
  }
  bookSeat() {
    if (this.seats > 0) {
      this.seats--;
      return "Joy band qilindi.";
    }
    return "Bo'sh joy yo'q.";
  }
  cancelSeat() {
    this.seats++;
    return "Joy bekor qilindi.";
  }
  getAvailableSeats() {
    return this.seats;
  }
}

const flight1 = new Flight("UZ100", "18:00", "Toshkent");
console.log(flight1.bookSeat());
console.log(flight1.bookSeat());
console.log(flight1.cancelSeat());
console.log(`Bo'sh joylar: ${flight1.getAvailableSeats()}`);

// 15. Course Registration
class Course {
  constructor(courseName, courseCode) {
    this.courseName = courseName;
    this.courseCode = courseCode;
    this.students = [];
  }
  addStudent(name) {
    this.students.push(name);
  }
  removeStudent(name) {
    this.students = this.students.filter(s => s !== name);
  }
}

const jsCourse = new Course("JavaScript", "JS101");
jsCourse.addStudent("Alijon");
jsCourse.addStudent("Dilshod");
jsCourse.removeStudent("Dilshod");
console.log(jsCourse.students);


// 16. Digital Wallet
class Wallet {
  constructor(balance = 0) {
    this.balance = balance;
  }
  addFunds(amount) {
    this.balance += amount;
  }
  spendFunds(amount) {
    if (amount > this.balance) return "Xatolik: mablag' yetarli emas!";
    this.balance -= amount;
  }
}

const wallet = new Wallet(100000);
wallet.addFunds(50000);
wallet.spendFunds(120000);
console.log(wallet.balance);


// 17. User Notification System
class Notification {
  constructor(message, date) {
    this.message = message;
    this.date = date;
  }
  sendNotification() {
    console.log(`Xabar: ${this.message} (${this.date})`);
  }
  clearNotification() {
    console.log("Xabar o'chirildi.");
  }
}

const notif = new Notification("Yangi dars mavjud!", "2025-11-01");
notif.sendNotification();
notif.clearNotification();
