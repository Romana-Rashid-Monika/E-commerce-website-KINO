let cart = [];
//load products
const loadProducts = () => {
  Promise.all([
    fetch("products.json").then(res => res.json()),
    fetch("skin.json").then(res => res.json()),
    fetch("drySkin.json").then(res => res.json())
  ])
  .then(([productsData, skinData,drySkinData]) => {
    // You can combine them or handle separately
    const combinedData = [...productsData, ...skinData,...drySkinData];
    displayProducts(combinedData);
  })
  .catch(error => {
    console.error("Error loading products:", error);
  });
};

const displayProducts = (data) => {
  const products = document.getElementById("products-container");
  products.innerHTML = "";

  for (const i of data) {
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="flex">
        <div class="card bg-base-100 w-96 shadow-sm">
          <figure class="px-10 pt-10">
            <a href="product.html?id=${i.id}" ><img src=${i.image} alt="${i.name}" /></a>
          </figure>
          <div class="card-body items-center text-center">
            <h2 class="card-title">${i.name}</h2>
            <p class="font-bold">Size:${i.size}</p>
            <p class="font-bold">Quality:${i.quality}</p>
            <p class="font-bold">Guarentee:${i.guarentee}</p>
            <p class="font-bold">Warrenty:${i.warrenty}</p>
            <p class="font-bold">Color:${i.color}</p>
            <p class="font-bold">Price:${i.price}</p>
            <p class="font-bold">Rating:${i.rating}</p>
            <div class="card-actions">
              <button class="flex items-center btn btn-primary px-28 py-3 text-white bg-red-400 add-to-cart-btn">Add To Cart</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Attach event listener to the button
    div.querySelector(".add-to-cart-btn").addEventListener("click", () => addToCart(i));

    products.appendChild(div);
  }
};

loadProducts();

//load products
const load_Products = () => {
  fetch("skin.json")
    .then((res) => res.json())
    .then((data) => display_Products(data));
}
const display_Products = (data) => {
  const skin = document.getElementById("products-container")
  skin.innerHTML = ""
  for (const i of data) {
    console.log(i);
    const div = document.createElement("div")
    div.innerHTML = `


<div class="flex">
      <div class="card bg-base-100 w-96 shadow-sm">
  <figure class="px-10 pt-10">
    <a href="product.html?id=${i.id}" ><img src=${i.image} alt="${i.name}" /></a>
  </figure>
  <div class="card-body items-center text-center">
    <h2 class="card-title">${i.name}</h2>
    <p class="font-bold">Size:${i.size}</p>
    <p class="font-bold">Quality:${i.quality}</p>
    <p class="font-bold">Guarentee:${i.guarentee}</p>
    <p class="font-bold">warrenty:${i.warrenty}</p>
    <p class="font-bold">Color:${i.color}</p>
    <p class="font-bold">Price:${i.price}</p>
    <p class="font-bold">Rating:${i.rating}</p>
    <div class="card-actions">
      <button class="flex items-center btn btn-primary px-28 py-3 text-white bg-red-400 add-to-cart-btn">Add To Cart</button>
    </div>
   </div>
  </div>

`
div.querySelector(".add-to-cart-btn").addEventListener("click", () => addToCart(i));
    skin.appendChild(div);

  }
}
//load products
const load_drySkin = () => {
  fetch("drySkin.json")
    .then((res) => res.json())
    .then((data) => display_drySkin(data));
}
const display_drySkin = (data) => {
  const drySkin = document.getElementById("products-container")
  drySkin.innerHTML = ""
  for (const i of data) {
    console.log(i);
    const div = document.createElement("div")
    div.innerHTML = `


<div class="flex">
      <div class="card bg-base-100 w-96 shadow-sm">
  <figure class="px-10 pt-10">
    <a href="product.html?id=${i.id}" ><img src=${i.image} alt="${i.name}" /></a>
  </figure>
  <div class="card-body items-center text-center">
    <h2 class="card-title">${i.name}</h2>
    <p class="font-bold">Size:${i.size}</p>
    <p class="font-bold">Quality:${i.quality}</p>
    <p class="font-bold">Guarentee:${i.guarentee}</p>
    <p class="font-bold">warrenty:${i.warrenty}</p>
    <p class="font-bold">Color:${i.color}</p>
    <p class="font-bold">Price:${i.price}</p>
    <p class="font-bold">Rating:${i.rating}</p>
    <div class="card-actions">
      <button class="flex items-center btn btn-primary px-28 py-3 text-white bg-red-400 add-to-cart-btn">Add To Cart</button>
    </div>
   </div>
  </div>

`
div.querySelector(".add-to-cart-btn").addEventListener("click", () => addToCart(i));
    drySkin.appendChild(div);

  }
}

//Define the addToCart function
const addToCart = (product) => {
  // Check if product already exists in cart
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1; // increase quantity
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
};

//remove From Cart function
const removeFromCart = (productName) => {
  const item = cart.find(i => i.name === productName);
  if (item) {
    if (item.quantity > 1) {
      item.quantity -= 1; // decrease quantity
    } else {
      cart = cart.filter(i => i.name !== productName); // remove completely
    }
  }
  updateCartUI();
};

//Create a cart display function
const updateCartUI = () => {
  const cartContainer = document.getElementById("cart-container");
  cartContainer.innerHTML = "";
let total = 0;
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity; 
    total += itemTotal;
    const div = document.createElement("div");
    div.innerHTML = `
      <p>${item.name} - $${item.price} × ${item.quantity} = $${itemTotal}</p>
      <button class="btn btn-sm btn-error">Remove</button>
    `;

    // Attach remove event
    div.querySelector("button").addEventListener("click", () => removeFromCart(item.name));

    cartContainer.appendChild(div);
  });
};

//Product.html er start
// Get product ID from URL
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    // Fetch all products again (or from localStorage)
    Promise.all([
      fetch("products.json").then(res => res.json()),
      fetch("skin.json").then(res => res.json()),
      fetch("drySkin.json").then(res => res.json())
    ])
    .then(([productsData, skinData, drySkinData]) => {
      const combinedData = [...productsData, ...skinData, ...drySkinData];
      const product = combinedData.find(p => p.id == productId);

      if (product) {
  const detailDiv = document.getElementById("product-detail");
  detailDiv.innerHTML = `
    <h2 class="text-2xl font-bold">${product.name}</h2>
    <img src="${product.image}" alt="${product.name}" class="w-64 mb-4" />
    <p>Size: ${product.size}</p>
    <p>Quality: ${product.quality}</p>
    <p>Price: ${product.price}</p>
    <p>Rating: ${product.rating}</p>
    <button class="btn btn-primary mt-3 add-to-cart-btn">Add To Cart</button>
  `;

  // Attach event listener
  document.querySelector(".add-to-cart-btn").addEventListener("click", () => addToCart(product));
  //button 1,2 ,3 er other add_ToCart
  document.getElementById("btn1").addEventListener("click", () => add_ToCart(product, 1));
document.getElementById("btn2").addEventListener("click", () => add_ToCart(product, 2));
document.getElementById("btn3").addEventListener("click", () => add_ToCart(product, 3));
}
});


    
//product.html er button 1 2 3 er add_ToCart
const add_ToCart = (product, quantity) => {
  // Check if product already exists in cart
  const existing = cart.find(item => item.name === product.name);
   if (existing) { 
    existing.quantity += quantity; 
  } else {
     cart.push({ ...product, quantity });
     }

  updateCartUI();
};