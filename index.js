// Chapter 04 - Data Structures in JavaScript (Objects)
// Jawaabaha 25-ka su'aalood ee Word-ka, sida PowerPoint-ka loo baray


// 1. Student object - display all information
let student1 = {
  name: "Ali",
  age: 20,
  major: "Computer Science",
  grade: "B"
};
console.log(student1);


// 2. Car object - dot notation
let car2 = {
  brand: "Toyota",
  model: "Corolla",
  color: "Blue",
  year: 2023
};
console.log(car2.brand);
console.log(car2.model);


// 3. Book object - bracket notation
let book3 = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  pages: 180,
  genre: "Fiction"
};
console.log(book3["title"]);
console.log(book3["author"]);


// 4. Change age and grade - dot notation
let student4 = {
  name: "Ali",
  age: 20,
  major: "Computer Science",
  grade: "B"
};
student4.age = 21;
student4.grade = "A";
console.log(student4);


// 5. Change city - bracket notation
let customer5 = {
  name: "Hodan",
  phone: "0612345678",
  city: "Mogadishu"
};
customer5["city"] = "Hargeisa";
console.log(customer5);


// 6. Add new properties
let student6 = {
  name: "Amina",
  major: "Data Science"
};
student6.nationality = "Somali";          // dot notation
student6["phoneNumber"] = "0615555555";   // bracket notation
console.log(student6);


// 7. greet() method
let student7 = {
  name: "Ahmed",
  age: 22,
  major: "Information Technology",
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};
student7.greet(); // Hello, my name is Ahmed


// 8. showBalance() method
let bankAccount8 = {
  holderName: "Mohamed",
  balance: 2500,
  showBalance: function() {
    console.log(this.holderName);
    console.log(this.balance);
  }
};
bankAccount8.showBalance();


// 9. calculateTotal() method
let product9 = {
  name: "Laptop",
  price: 750,
  quantity: 10,
  calculateTotal: function() {
    return this.price * this.quantity;
  }
};
console.log(product9.calculateTotal()); // 7500


// 10. for...in loop
let employee10 = {
  name: "Fatima",
  position: "Developer",
  department: "IT",
  salary: 900
};
for (let key in employee10) {
  console.log(key + ": " + employee10[key]);
}


// 11. Object.keys()
let student11 = {
  name: "Hassan",
  age: 21,
  major: "Computer Science",
  grade: "A"
};
Object.keys(student11).forEach(function(key) {
  console.log(key);
});


// 12. Object.values()
let student12 = {
  name: "Maryan",
  age: 20,
  major: "Data Science",
  grade: "B"
};
Object.values(student12).forEach(function(value) {
  console.log(value);
});


// 13. Object.entries()
let product13 = {
  name: "Phone",
  price: 350,
  category: "Electronics",
  stock: 20
};
Object.entries(product13).forEach(function([key, value]) {
  console.log(key + ": " + value);
});


// 14. Student with courses array
let student14 = {
  name: "Ahmed",
  age: 21,
  major: "Computer Science",
  courses: ["JavaScript", "Python", "SQL"]
};
console.log(student14.name);
console.log(student14.courses);


// 15. Employee with skills array
let employee15 = {
  name: "Hodan",
  position: "Data Analyst",
  skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(employee15.name);
console.log(employee15.skills);


// 16. Restaurant with menu array
let restaurant16 = {
  name: "Hodan Restaurant",
  location: "Mogadishu",
  menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log(restaurant16.name);
console.log(restaurant16.menu[0]);
console.log(restaurant16.menu[restaurant16.menu.length - 1]);


// 17. Update courses array
let student17 = {
  name: "Amina",
  courses: ["Statistics", "Python", "Machine Learning", "Database"]
};
student17.courses.push("NLP");
student17.courses[3] = "SQL";
console.log(student17);


// 18. Nested address object
let student18 = {
  name: "Abdullahi",
  address: {
    city: "Mogadishu",
    district: "Hodan",
    street: "Makaar"
  }
};
console.log(student18.name);
console.log(student18.address.city);


// 19. Nested account object
let customer19 = {
  name: "Khadra",
  account: {
    accountNumber: "ACC5001",
    accountType: "Savings",
    balance: 3200
  }
};
console.log(customer19.name);
console.log(customer19.account.balance);


// 20. Nested contact object - change phone
let employee20 = {
  name: "Hassan",
  position: "IT Manager",
  contact: {
    phone: "0611122334",
    email: "hassan@company.com"
  }
};
employee20.contact.phone = "0619988776";
console.log(employee20.contact);


// 21. Array and nested object together
let student21 = {
  name: "Mohamed",
  studentId: "S001",
  courses: ["JavaScript", "Database", "Networking"],
  address: {
    city: "Mogadishu",
    district: "Wadajir"
  }
};
console.log(student21.name);
console.log(student21.courses[1]);
console.log(student21.address.city);


// 22. Product with features and supplier
let product22 = {
  name: "Laptop",
  price: 900,
  features: ["8GB RAM", "256GB SSD", "Core i5"],
  supplier: {
    name: "SomTech",
    country: "Somalia"
  }
};
console.log(product22.name);
console.log(product22.features);
console.log(product22.supplier.name);


// 23. Constructor function
function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}

let student23A = new Student("Ali", 20, "Computer Science");
let student23B = new Student("Amina", 22, "Data Science");

console.log(student23A);
console.log(student23B);

// "this" wuxuu xogta ku kaydiyaa object-ka hadda la abuurayo,
// sidaas darteed arday kasta wuxuu leeyahay xog u gaar ah
console.log(student23A.name); // Ali
console.log(student23B.name); // Amina


// 24. Car class with showInfo()
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }

  showInfo() {
    console.log(this.brand + " " + this.year);
  }
}

let car24A = new Car("Toyota", 2022);
let car24B = new Car("BMW", 2024);

car24A.showInfo();
car24B.showInfo();


// 25. JSON parse() and stringify()
let jsonData25 = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

let student25 = JSON.parse(jsonData25);   // JSON string -> JS object
console.log(student25.name);
console.log(student25.courses);

student25.university = "Jamhuriya University";

let jsonString25 = JSON.stringify(student25);  // JS object -> JSON string
console.log(jsonString25);