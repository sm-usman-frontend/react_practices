import { useState } from "react";

// Products ka sample array
const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 1000,
  },
  {
    id: 2,
    name: "Phone",
    category: "Electronics",
    price: 700,
  },
  {
    id: 3,
    name: "Shoes",
    category: "Fashion",
    price: 100,
  },
  {
    id: 4,
    name: "Watch",
    category: "Fashion",
    price: 200,
  },
];

// Arrow function
const getProductNames = (items) => {
  return items.map(({ name }) => name);
};

// filter() example
const getFilteredProducts = (items, category) => {
  return items.filter(({ category: productCategory }) => {
    return productCategory === category;
  });
};

// find() example
const findProduct = (items, id) => {
  return items.find(({ id: productId }) => productId === id);
};

// reduce() example
const getTotalPrice = (items) => {
  return items.reduce((total, { price }) => total + price, 0);
};

// Rest operator
const getFirstProduct = (...items) => {
  return items[0];
};

function Day1Practice() {
  const [selectedCategory, setSelectedCategory] = useState("Electronics");

  // Filter products
  const filteredProducts = getFilteredProducts(
    products,
    selectedCategory
  );

  // map() se names
  const productNames = getProductNames(products);

  // reduce() se total price
  const totalPrice = getTotalPrice(products);

  // find() se ek product
  const foundProduct = findProduct(products, 1);

  // Rest operator
  const firstProduct = getFirstProduct(...products);

  // Spread operator se array ki copy
  const productsCopy = [...products];

  return (
    <section className="practice-card">
      <h2>Day 1–2 Practice</h2>

      <p className="practice-description">
        Rebuild small logic using JavaScript ES6+ features.
      </p>

      <div className="practice-box">
        <h3>Filter Products</h3>

        <div className="category-buttons">
          <button
            className="small-btn"
            onClick={() => setSelectedCategory("Electronics")}
          >
            Electronics
          </button>

          <button
            className="small-btn"
            onClick={() => setSelectedCategory("Fashion")}
          >
            Fashion
          </button>
        </div>

        <div className="product-list">
          {filteredProducts.map(({ id, name, category, price }) => (
            <div className="product-item" key={id}>
              <h4>{name}</h4>
              <p>Category: {category}</p>
              <p>Price: ${price}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="practice-box">
        <h3>Array Methods Output</h3>

        <p>
          <strong>map():</strong> {productNames.join(", ")}
        </p>

        <p>
          <strong>reduce():</strong> Total Price = ${totalPrice}
        </p>

        <p>
          <strong>find():</strong> {foundProduct.name}
        </p>

        <p>
          <strong>rest operator:</strong> {firstProduct.name}
        </p>

        <p>
          <strong>spread operator:</strong> {productsCopy.length} products
          copied
        </p>
      </div>
    </section>
  );
}

export default Day1Practice;