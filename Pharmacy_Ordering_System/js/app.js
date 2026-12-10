/* Frontend demo only.
   DATABASE CONNECTION POINT:
   Replace localStorage operations with API requests to your backend.
   Never connect browser JavaScript directly to a production database or expose DB credentials.
*/
const $ = (s) => document.querySelector(s);
const money = (n) => `$${Number(n).toFixed(2)}`;
let cart = JSON.parse(localStorage.getItem("medcare_cart") || "[]");
let activeCategory = "All";

function saveCart(){ localStorage.setItem("medcare_cart", JSON.stringify(cart)); }
function toast(message){ const el=$("#toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2300); }
function categories(){ return ["All",...new Set(products.map(p=>p.category))]; }
function renderCategories(){
  $("#categoryFilter").innerHTML=categories().map(c=>`<option value="${c}">${c==="All"?"All categories":c}</option>`).join("");
  $("#categoryPills").innerHTML=categories().map(c=>`<button class="${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
}
function renderProducts(){
  const q=$("#searchInput").value.trim().toLowerCase();
  const list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)));
  $("#productGrid").innerHTML=list.length?list.map(p=>`
    <article class="product-card">
      <div class="product-visual"><span>${p.emoji}</span><b class="product-tag">${p.tag}</b></div>
      <div class="product-info"><small>${p.category.toUpperCase()}</small><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">+ Add to cart</button></div>
      </div>
    </article>`).join(""):`<div class="empty-state">No products found. Try another search.</div>`;
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();renderCart();toast("Product added to your cart.");}
function cartTotal(){return cart.reduce((sum,x)=>{const p=products.find(p=>p.id===x.id);return sum+(p?p.price*x.qty:0)},0);}
function renderCart(){
  $("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  $("#cartSubtotal").textContent=money(cartTotal());$("#checkoutTotal").textContent=money(cartTotal());
  $("#cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);if(!p)return "";return `
    <div class="cart-row"><div class="cart-emoji">${p.emoji}</div><div><h4>${p.name}</h4><small>${money(p.price)} each</small>
      <div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div>
    </div><div><b>${money(p.price*x.qty)}</b><br><button class="remove-btn" data-remove="${p.id}">Remove</button></div></div>`}).join(""):`<div class="empty-state">Your cart is empty.<br>Browse products to get started.</div>`;
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.add("show"); }
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show"); }
function setCategory(c){activeCategory=c;$("#categoryFilter").value=c;renderCategories();renderProducts();}

document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add)addToCart(Number(add.dataset.add));
  const cat=e.target.closest("[data-category]");if(cat)setCategory(cat.dataset.category);
  const qty=e.target.closest("[data-qty]");if(qty){const item=cart.find(x=>x.id===Number(qty.dataset.qty));if(item){item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);saveCart();renderCart();}}
  const rem=e.target.closest("[data-remove]");if(rem){cart=cart.filter(x=>x.id!==Number(rem.dataset.remove));saveCart();renderCart();}
});
$("#searchInput").addEventListener("input",renderProducts);
$("#categoryFilter").addEventListener("change",e=>setCategory(e.target.value));
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#checkoutOpen").addEventListener("click",()=>{if(!cart.length){toast("Your cart is empty.");return;}closeCart();$("#checkoutModal").classList.add("show");});
$("#checkoutClose").addEventListener("click",()=>$("#checkoutModal").classList.remove("show"));
$("#checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")$("#checkoutModal").classList.remove("show");});
$("#checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();if(!cart.length)return;
  const form=Object.fromEntries(new FormData(e.target).entries());
  const order={orderNumber:"MC-"+Date.now().toString().slice(-8),createdAt:new Date().toISOString(),customer:form,items:cart.map(x=>({...x,product:products.find(p=>p.id===x.id)?.name,unitPrice:products.find(p=>p.id===x.id)?.price})),total:cartTotal(),status:"Pending"};
  // DEMO ONLY: replace this with POST /api/orders on your backend.
  const orders=JSON.parse(localStorage.getItem("medcare_orders")||"[]");orders.unshift(order);localStorage.setItem("medcare_orders",JSON.stringify(orders));
  cart=[];saveCart();renderCart();e.target.reset();$("#checkoutModal").classList.remove("show");
  toast(`Order ${order.orderNumber} placed successfully (demo).`);
  console.log("Demo order saved locally:",order);
});
$("#contactForm").addEventListener("submit",e=>{e.preventDefault();toast("Message form demo: connect it to your backend to send.");e.target.reset();});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#mainNav").classList.remove("open");});
$("#year").textContent=new Date().getFullYear();
renderCategories();renderProducts();renderCart();