let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart(){
const count=document.getElementById("cart-count");
if(count){
count.innerText=cart.length;
}
}

updateCart();

const cartItems=document.getElementById("cart-items");

if(cartItems){

cartItems.innerHTML="";

let total = 0;

cart.forEach((item,index) => {
  const div = document.createElement("div");
  div.innerHTML = item.name + " — " + item.price + " ₽ <button onclick='removeItem("+index+")'>Удалить</button>";
  cartItems.appendChild(div);
  total += Number(item.price); // <--- преобразуем в число
});

cartItems.innerHTML += "<h3>Итого: " + total + " ₽</h3>";
cartItems.innerHTML += '<a href="checkout.html"><button>Оформить заказ</button></a>';

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}
const sort=document.getElementById("sort");

if(sort){

sort.addEventListener("change",function(){

const products=[...document.querySelectorAll(".product")];

const container=document.querySelector(".products");

products.sort((a,b)=>{

const priceA=parseInt(a.querySelector("p").innerText);

const priceB=parseInt(b.querySelector("p").innerText);

if(sort.value==="cheap") return priceA-priceB;

if(sort.value==="expensive") return priceB-priceA;

return 0;

});

container.innerHTML="";

products.forEach(p=>container.appendChild(p.parentElement));

});

}
function filterPrice(){

const min=document.getElementById("minPrice").value;

const max=document.getElementById("maxPrice").value;

const products=document.querySelectorAll(".product");

products.forEach(product=>{

const price=parseInt(product.querySelector("p").innerText);

if((!min || price>=min) && (!max || price<=max)){

product.parentElement.style.display="block";

}else{

product.parentElement.style.display="none";

}

});

}
function filterPrice(){

const min=document.getElementById("minPrice").value;

const max=document.getElementById("maxPrice").value;

const products=document.querySelectorAll(".product");

products.forEach(product=>{

const price=parseInt(product.querySelector("p").innerText);

if((!min || price>=min) && (!max || price<=max)){

product.parentElement.style.display="block";

}else{

product.parentElement.style.display="none";

}

});

}
function filterCategory(category){
  localStorage.setItem("category", category);
  window.location.href = "catalog.html";
}
const selectedCategory = localStorage.getItem("category");

let filteredProducts = products;

if(selectedCategory){
  filteredProducts = products.filter(p => p.category === selectedCategory);
}

displayProducts(filteredProducts);