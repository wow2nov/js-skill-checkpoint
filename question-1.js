// Question #1: Inventory Management

const inventory = {
  apple: { price: 35, quantity: 100 },
  banana: { price: 10, quantity: 50 },
};

// เริ่มเขียนโค้ดตรงนี้
inventory.apple.quantity = 200
// console.log(inventory);


inventory.orange = {price: 20, quantity: 300};
// console.log(inventory);

let total = 0; 

for(let item of Object.values(inventory)) { 
  total += item.price * item.quantity;
}
console.log(`Total inventory value: ${total} baht`);


