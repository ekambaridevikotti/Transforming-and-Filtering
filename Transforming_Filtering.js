function processProducts(products) {
  
  // Using map() to extract product names
  const productNames = products.map(product => product.name);

  // Using forEach() to log based on price condition
  products.forEach(product => {
    if (product.price > 50) {
      console.log(`${product.name} is above $50`);
    } else {
      console.log(`${product.name} is below $50`);
    }
  });

  return productNames;
}

// Example Input
const items = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 20 }
];

// Calling the function
processProducts(items);
