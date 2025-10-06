const allProducts = [
  { title: "Laptop", owner: "Alice", price: 999 },
  { title: "Smartphone", owner: "Bob", price: 499 },
  { title: "Tablet", owner: "Alice", price: 299 },
  { title: "Smartwatch", owner: "Bob", price: 199 },
];

let currentIndex = 0;
let filteredProducts = [...allProducts];

function displayProduct(index) {
  const product = filteredProducts[index];
  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productOwner").textContent = product.owner;
  document.getElementById("productPrice").textContent = product.price;
}

function nextProduct() {
  currentIndex = (currentIndex + 1) % filteredProducts.length;
  displayProduct(currentIndex);
}

function prevProduct() {
  currentIndex =
    (currentIndex - 1 + filteredProducts.length) % filteredProducts.length;
  displayProduct(currentIndex);
}

function applyFilter() {
  const owner = document.getElementById("ownerFilter").value;
  filteredProducts =
    owner === "all"
      ? allProducts
      : allProducts.filter((p) => p.owner === owner);
  currentIndex = 0;
  displayProduct(currentIndex);
}

// Initial display
displayProduct(currentIndex);
