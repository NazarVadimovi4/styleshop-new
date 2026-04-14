const params = new URLSearchParams(window.location.search);

const name = params.get("name");
const price = params.get("price");
const img = params.get("img");
const desc = params.get("desc");

document.getElementById("product-name").innerText = name;
document.getElementById("product-price").innerText = price + " ₽";
document.getElementById("product-img").src = img;

if(desc){
  let p = document.createElement("p");
  p.innerText = decodeURIComponent(desc.replace(/\+/g,' '));
  document.querySelector(".product-info").insertBefore(p, document.getElementById("add-cart"));
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("add-cart").onclick = function(){
  cart.push({name,price});
  localStorage.setItem("cart", JSON.stringify(cart));
  showToast("Товар добавлен в корзину");
};
function showToast(text){

let toast=document.createElement("div");
toast.className="toast";
toast.innerText=text;

document.body.appendChild(toast);

setTimeout(()=>{
toast.classList.add("show");
},100);

setTimeout(()=>{
toast.classList.remove("show");

setTimeout(()=>{
toast.remove();
},300);

},2000);

}
const products = [
  {
    id: 1,
    name: "Футболка Oversize",
    price: 2990,
    category: "tshirts",
    image: "images/tshirt1.jpg",
    description: "Стильная oversize футболка из хлопка",
    material: "100% хлопок",
  country: "Турция",
  quality: "Премиум качество, мягкая ткань, не теряет форму после стирки"
  },
  {
    id: 2,
    name: "Куртка демисезонная",
    price: 6990,
    category: "jackets",
    image: "images/jacket1.jpg",
    description: "Лёгкая куртка на весну и осень"
  }
];
