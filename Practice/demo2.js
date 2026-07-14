const productPrices = [25, 60, 45, 80, 30, 15];

// Apply 10% discount
const discountedPrices = productPrices.map(price => price * 0.9);

// Get products below $50
const affordableProducts = productPrices.filter(price => price < 50);

// Calculate total cost
const totalCost = affordableProducts.reduce(
  (sum, price) => sum + price,
  0
);

console.log("Original Prices:", productPrices);
console.log("Discounted Prices:", discountedPrices);
console.log("Affordable Products:", affordableProducts);
console.log("Total Cost:", totalCost);