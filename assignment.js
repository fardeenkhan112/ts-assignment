// 1. PRIMITIVE TYPES
let myName = "Fardeen khan";
let myAge = 19;
let isStudent = true;
let myScore = null;
let address = undefined;
console.log("=== PRIMITIVE TYPES ===");
console.log("Name:", myName);
console.log("Age:", myAge);
console.log("Is Student:", isStudent);
console.log("Score:", myScore);
console.log("Address:", address);
// 2. ARRAY TYPES
let languages = ["HTML", "CSS", "JavaScript", "TypeScript"];
let marks = [85, 90, 78, 95];
let passed = [true, true, false, true];
console.log("\n=== ARRAY TYPES ===");
console.log("Languages:", languages);
console.log("Marks:", marks);
console.log("Passed:", passed);
// 3. OBJECT TYPES
let student = {
    name: "Ali Ahmed",
    age: 22,
    grade: "A",
    isPass: true
};
let phone = {
    brand: "Google",
    model: "Pixel 7",
    price: 75000,
    color: "Red"
};
console.log("\n=== OBJECT TYPES ===");
console.log("Student:", student);
console.log("Phone:", phone);
// Interface objects
let user1 = {
    name: "Ali Ahmed",
    email: "ali@gmail.com",
    age: 22,
    isActive: true
};
let user2 = {
    name: "Sara Khan",
    email: "sara@gmail.com",
    age: 20,
    isActive: false
};
let product1 = {
    title: "Pixel 7 Pro",
    price: 85000,
    inStock: true
};
let product2 = {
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
function add(a, b) {
    return a + b;
}
function getStudentInfo(name, age, grade) {
    return `Student: ${name}, Age: ${age}, Grade: ${grade}`;
}
function isPassed(marks) {
    return marks >= 50;
}
function printUser(user) {
    console.log(`Name: ${user.name} | Email: ${user.email} | Age: ${user.age} | Active: ${user.isActive}`);
}
function printProducts(products) {
    products.forEach(function (p, i) {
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
let orderStatus = "active";
let userId = 101;
let orderId = "ORD-001";
console.log("Order Status:", orderStatus);
console.log("User ID:", userId);
console.log("Order ID:", orderId);
// 7. ARRAY OF INTERFACES
let allUsers = [user1, user2];
let allProducts = [
    product1,
    product2,
    { title: "Samsung Galaxy S24", price: 180000, inStock: true }
];
console.log("All Users:", allUsers);
console.log("All Products:");
allProducts.forEach(function (p) {
    console.log(`  - ${p.title}: Rs.${p.price}`);
});

