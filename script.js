// ================= FAKE DATABASE =================
let db = JSON.parse(localStorage.getItem("inventoryDB"));

if (!db) {
    db = {
        products: [
            {name:"Rice",category:"Grocery",price:1000,quantity:50},
            {name:"Milk",category:"Dairy",price:25,quantity:0},
            {name:"Oil",category:"Grocery",price:150,quantity:80},
            {name:"Soap",category:"Cosmetic",price:40,quantity:0},
            {name:"Pen",category:"Stationery",price:10,quantity:300}
        ],
        suppliers: [],
        customers: [],
        sales: []
    };

    localStorage.setItem("inventoryDB", JSON.stringify(db));
}

// SAVE
function saveDB(){
    localStorage.setItem("inventoryDB", JSON.stringify(db));
}

// NAVIGATION
function showSection(id){
    document.querySelectorAll(".content > div").forEach(d=>d.style.display="none");
    document.getElementById(id).style.display="block";
}

// ================= PRODUCTS =================
function addProduct(){
    db.products.push({
        name: name.value,
        category: category.value,
        price: price.value,
        quantity: quantity.value
    });

    saveDB();
    displayProducts();

    name.value="";
    category.value="";
    price.value="";
    quantity.value="";
}

function displayProducts(){

productTable.innerHTML =
"<tr><th>Name</th><th>Category</th><th>Price</th><th>Qty</th><th>Status</th><th>Action</th></tr>";

db.products.forEach((p,i)=>{

let status = p.quantity > 0
? `<button class="status-btn green" onclick="toggleStock(${i})">In Stock</button>`
: `<button class="status-btn red" onclick="toggleStock(${i})">Out</button>`;

let r = productTable.insertRow();

r.innerHTML = `
<td>${p.name}</td>
<td>${p.category}</td>
<td>${p.price}</td>
<td>${p.quantity}</td>
<td>${status}</td>
<td>
<button onclick="editProduct(${i})">Edit</button>
<button class="delete-btn" onclick="deleteProduct(${i})">Delete</button>
</td>
`;
});

totalProducts.innerText = db.products.length;
}

function toggleStock(i){
    db.products[i].quantity = db.products[i].quantity > 0 ? 0 : 10;
    saveDB();
    displayProducts();
}

function editProduct(i){
let p = db.products[i];

name.value = p.name;
category.value = p.category;
price.value = p.price;
quantity.value = p.quantity;

db.products.splice(i,1);
}

function deleteProduct(i){
db.products.splice(i,1);
saveDB();
displayProducts();
}

// ================= SUPPLIERS =================
function addSupplier(){
db.suppliers.push({
    name: sname.value,
    contact: contact.value,
    city: city.value
});
saveDB();
displaySuppliers();
}

function displaySuppliers(){
supplierTable.innerHTML =
"<tr><th>Name</th><th>Contact</th><th>City</th></tr>";

db.suppliers.forEach(s=>{
let r = supplierTable.insertRow();
r.innerHTML = `<td>${s.name}</td><td>${s.contact}</td><td>${s.city}</td>`;
});
}

// ================= CUSTOMERS =================
function addCustomer(){
db.customers.push({
    name: cname.value,
    contact: ccontact.value
});
saveDB();
displayCustomers();
}

function displayCustomers(){
customerTable.innerHTML =
"<tr><th>Name</th><th>Contact</th></tr>";

db.customers.forEach(c=>{
let r = customerTable.insertRow();
r.innerHTML = `<td>${c.name}</td><td>${c.contact}</td>`;
});
}

// ================= SALES =================
function addSale(){
db.sales.push({
    product: productSale.value,
    qty: qtySale.value
});
saveDB();
displaySales();
}

function displaySales(){
salesTable.innerHTML =
"<tr><th>Product</th><th>Qty</th></tr>";

db.sales.forEach(s=>{
let r = salesTable.insertRow();
r.innerHTML = `<td>${s.product}</td><td>${s.qty}</td>`;
});
}

// LOAD
window.onload = function(){
    displayProducts();
    displaySuppliers();
    displayCustomers();
    displaySales();
};