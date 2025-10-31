const SIZE_CHART = [
  { size:"S", shoulder:12, sleeve:23, bust:70, length:50 },
  { size:"M", shoulder:12.5, sleeve:23.5, bust:72, length:52 },
  { size:"L", shoulder:13, sleeve:24, bust:74, length:54 },
  { size:"XL", shoulder:13.5, sleeve:24.5, bust:76, length:56 }
];

let cart = [];
const qs = s => document.querySelector(s);
const qsa = s => [...document.querySelectorAll(s)];
function currency(n){ return `৳ ${n.toLocaleString("en-BD")}`; }

// Build size chart
function buildSizeChart(){
  const tbody = qs("#sizeRows");
  tbody.innerHTML = SIZE_CHART.map(r=>`
    <tr>
      <td>${r.size}</td>
      <td>${r.shoulder}</td>
      <td>${r.sleeve}</td>
      <td>${r.bust}</td>
      <td>${r.length}</td>
    </tr>`).join("");
}

// Cart functions
function addToCart(id, name, price, size, img){
  const existing = cart.find(i=>i.id===id && i.size===size);
  if(existing){ existing.qty++; }
  else cart.push({id,name,price,size,img,qty:1});
  updateCart();
  toast(`${name} (${size}) added to cart`);
}

function updateCart(){
  const count = cart.reduce((a,b)=>a+b.qty,0);
  qs("#cartCount").textContent = count;
  const box = qs("#cartItems");
  if(cart.length===0){
    box.innerHTML = "<p class='muted'>Your cart is empty.</p>";
  } else {
    box.innerHTML = cart.map(i=>`
      <div class="cart-item">
        <img src="${i.img}" alt="${i.name}">
        <div><h4>${i.name}</h4><div>Size: ${i.size}</div></div>
        <div>${i.qty}×</div>
      </div>`).join("");
  }
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  qs("#cartTotal").textContent = currency(total);
}

function toast(msg){
  const t = qs("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2000);
}

function openCart(){qs("#cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){qs("#cartDrawer").setAttribute("aria-hidden","true");}
function checkout(){
  if(cart.length===0){toast("Cart is empty.");return;}
  toast("Pay via bKash/Nagad/Rocket (01641667676)");
}

window.addEventListener("DOMContentLoaded",()=>{
  qs("#year").textContent = new Date().getFullYear();
  buildSizeChart();
  qsa(".add-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const card = btn.closest(".product-card");
      const id = btn.dataset.id;
      const name = card.querySelector("h3").textContent;
      const price = parseInt(card.querySelector(".price").textContent.replace(/[৳, ]/g,""));
      const size = card.querySelector("select").value;
      const img = card.querySelector("img").src;
      addToCart(id,name,price,size,img);
    });
  });
  qs("#openCartBtn").addEventListener("click",openCart);
  qs("#closeCartBtn").addEventListener("click",closeCart);
  qs("#checkoutBtn").addEventListener("click",checkout);
});
