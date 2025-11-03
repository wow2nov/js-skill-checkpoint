// Question #8: Fetching User List from Server

// เริ่มเขียนโค้ดตรงนี้
let newUsers = [];  

async function fetchUsers() {  
    const response = await fetch("https://jsonplaceholder.typicode.com/users")                
    const data = await response.json();  
    newUsers = data.map(user => user.name);
    console.log(newUsers); 
};

fetchUsers();