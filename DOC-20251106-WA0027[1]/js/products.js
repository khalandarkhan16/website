// Simple product data (could be replaced by API)
const PRODUCTS = [
  {id:1,name:"Wireless Noise-Cancelling Headphones",price:129.99,desc:"Comfortable over-ear headphones with 30hr battery",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80"},
  {id:2,name:"Smartwatch Series 5",price:199.00,desc:"Fitness tracking, notifications, long battery life",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&q=80"},
  {id:3,name:"Mechanical Gaming Keyboard",price:89.50,desc:"RGB backlit, tactile switches",image:"https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop&q=80"},
  {id:4,name:"4K Ultra HD Monitor",price:329.99,desc:"27 inch, HDR, 60Hz",image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&q=80"},
  {id:5,name:"Portable Bluetooth Speaker",price:49.99,desc:"Water-resistant, 12hr playtime",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop&q=80"},
  {id:6,name:"USB-C Fast Charger",price:24.99,desc:"65W PD, compact",image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop&q=80"},
  {id:7,name:"Wireless Gaming Mouse",price:79.99,desc:"Ergonomic design, 16000 DPI sensor",image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop&q=80"},
  {id:8,name:"4K Webcam Pro",price:149.99,desc:"1080p 60fps, auto-focus, built-in mic",image:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80"},
  {id:9,name:"1TB NVMe SSD",price:89.99,desc:"Ultra-fast read/write speeds, PCIe 4.0",image:"https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=400&fit=crop&q=80"},
  {id:10,name:"Tablet Pro 10.5",price:299.99,desc:"10.5 inch display, 128GB storage, stylus included",image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop&q=80"},
  {id:11,name:"True Wireless Earbuds",price:79.99,desc:"Active noise cancellation, 24hr battery",image:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop&q=80"},
  {id:12,name:"USB-C Hub Multiport",price:39.99,desc:"7-in-1 adapter, HDMI, USB 3.0, SD card reader",image:"https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=400&fit=crop&q=80"}
];

const productList = document.getElementById('productList');

function renderProducts(items = PRODUCTS){
  productList.innerHTML = items.map(p => `
    <article class="product-card">
      <div class="image-container">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Crect width=\'200\' height=\'200\' fill=\'%23f3f3f3\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%236b7280\' font-family=\'Arial\' font-size=\'14\'%3EImage%3C/text%3E%3C/svg%3E';" />
      </div>
      <div class="card-content">
        <h3>${p.name}</h3>
        <p class="muted">${p.desc}</p>
        <p class="price">$${p.price.toFixed(2)}</p>
        <button class="btn btn-primary" data-id="${p.id}">
          <svg class="btn-cart-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          Add to cart
        </button>
      </div>
    </article>
  `).join('');
  // attach handlers
  document.querySelectorAll('.product-card .btn').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = Number(e.currentTarget.dataset.id);
      addToCartById(id);
    });
  });
}

// basic search
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
if(searchBtn){
  searchBtn.addEventListener('click', ()=>{
    const q = searchInput.value.trim().toLowerCase();
    if(!q){ renderProducts(); return; }
    const filtered = PRODUCTS.filter(p=> p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    renderProducts(filtered);
  });
}

// initial render
renderProducts();
