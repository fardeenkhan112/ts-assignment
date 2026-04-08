// TypeScript Assignment
// Topics: Types, Interface, Primitive Types,
//         Arrays, Objects, Functions
export {};

// 1. PRIMITIVE TYPES
let myName: string = "Fardeen khan";
let myAge: number = 19;
let isStudent: boolean = true;
let myScore: null = null;
let address: undefined = undefined;

console.log("=== PRIMITIVE TYPES ===");
console.log("Name:", myName);
console.log("Age:", myAge);
console.log("Is Student:", isStudent);
console.log("Score:", myScore);
console.log("Address:", address);

// 2. ARRAY TYPES
let languages: string[] = ["HTML", "CSS", "JavaScript", "TypeScript"];
let marks: number[] = [85, 90, 78, 95];
let passed: boolean[] = [true, true, false, true];

console.log("\n=== ARRAY TYPES ===");
console.log("Languages:", languages);
console.log("Marks:", marks);
console.log("Passed:", passed);

// 3. OBJECT TYPES
let student: { name: string; age: number; grade: string; isPass: boolean } = {
  name: "Ali Ahmed",
  age: 22,
  grade: "A",
  isPass: true
};

let phone: { brand: string; model: string; price: number; color: string } = {
  brand: "Google",
  model: "Pixel 7",
  price: 75000,
  color: "Red"
};

console.log("\n=== OBJECT TYPES ===");
console.log("Student:", student);
console.log("Phone:", phone);

// 4. INTERFACE
interface User {
  name: string;
  email: string;
  age: number;
  isActive: boolean;
}

interface Product {
  title: string;
  price: number;
  inStock: boolean;
}

// Interface objects
let user1: User = {
  name: "Ali Ahmed",
  email: "ali@gmail.com",
  age: 22,
  isActive: true
};

let user2: User = {
  name: "Sara Khan",
  email: "sara@gmail.com",
  age: 20,
  isActive: false
};

let product1: Product = {
  title: "Pixel 7 Pro",
  price: 85000,
  inStock: true
};

let product2: Product = {
  title: "iPhone 15",
  price: 250000,
  inStock: false
};

console.log("\n=== INTERFACE ===");
console.log("User 1:", user1);
console.log("User 2:", user2);
console.log("Product 1:", product1);
console.log("Product 2:", product2);

// 5. FUNCTIONS WITH STRONG TYPES

function add(a: number, b: number): number {
  return a + b;
}
function getStudentInfo(name: string, age: number, grade: string): string {
  return `Student: ${name}, Age: ${age}, Grade: ${grade}`;
}
function isPassed(marks: number): boolean {
  return marks >= 50;
}
function printUser(user: User): void {
  console.log(`Name: ${user.name} | Email: ${user.email} | Age: ${user.age} | Active: ${user.isActive}`);
}
function printProducts(products: Product[]): void {
  products.forEach(function(p, i) {
    console.log(`${i + 1}. ${p.title} — Rs.${p.price} — ${p.inStock ? "✅ Available" : "❌ Out of Stock"}`);
  });
}


console.log("add(5, 10):", add(5, 10));
console.log("add(100, 200):", add(100, 200));
console.log(getStudentInfo("Ali", 22, "A"));
console.log(getStudentInfo("Sara", 20, "A+"));
console.log("Marks 75 passed?", isPassed(75));
console.log("Marks 30 passed?", isPassed(30));

printUser(user1);
printUser(user2);

printProducts([product1, product2]);

// 6. TYPE ALIAS (Custom Type)
type Status = "active" | "inactive" | "pending";
type ID = number | string;

let orderStatus: Status = "active";
let userId: ID = 101;
let orderId: ID = "ORD-001";

console.log("Order Status:", orderStatus);
console.log("User ID:", userId);
console.log("Order ID:", orderId);

// 7. ARRAY OF INTERFACES
let allUsers: User[] = [user1, user2];

let allProducts: Product[] = [
  product1,
  product2,
  { title: "Samsung Galaxy S24", price: 180000, inStock: true }
];

console.log("All Users:", allUsers);
console.log("All Products:");
allProducts.forEach(function(p) {
  console.log(`  - ${p.title}: Rs.${p.price}`);
});