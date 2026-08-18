

import laptopImg from "../assets/laptop.png";
import phoneImg from "../assets/phone.png";
import watchImg from "../assets/watch.png";
import shoesImg from "../assets/shoes.png";
import headphonesImg from "../assets/headphones.png";

// Card component props receive karta hai
function Card({ title, image, price }) {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <div className="card-content">
        <h3>{title}</h3>
        <p>${price}</p>
      </div>
    </div>
  );
}

// 5 cards ka array
const products = [
  {
    id: 1,
    title: "Laptop",
    image: laptopImg,
    price: 1000,
  },
  {
    id: 2,
    title: "Phone",
    image: phoneImg,
    price: 700,
  },
  {
    id: 3,
    title: "Watch",
    image: watchImg,
    price: 200,
  },
  {
    id: 4,
    title: "Shoes",
    image: shoesImg,
    price: 100,
  },
  {
    id: 5,
    title: "Headphones",
    image: headphonesImg,
    price: 150,
  },
];

function Day4Practice() {
  return (
    <section className="practice-card">
      <h2>Day 4 Practice</h2>

      <p className="practice-description">
        Build a Card component using props and render 5 cards from an array.
      </p>

      <div className="cards-grid">
        {products.map(({ id, title, image, price }) => (
          <Card
            key={id}
            title={title}
            image={image}
            price={price}
          />
        ))}
      </div>
    </section>
  );
}

export default Day4Practice;