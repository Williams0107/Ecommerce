// src/Components/Categories.jsx
import React from "react";
import "./Categories.css";

const Categories = () => {
  const categories = [
    { id: 1, name: "Beauty", image: "https://tse1.explicit.bing.net/th/id/OIP.Adv78L2cV50EgvbpUinlogHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 2, name: "Fashion", image: "https://tse2.mm.bing.net/th/id/OIF.0SDgRvxA0ON0hncHEyeptA?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 3, name: "Home & Living", image: "https://img.icons8.com/?size=100&id=59727&format=png&color=000000" },
    { id: 4, name: "Sports", image: "https://img.icons8.com/?size=100&id=18744&format=png&color=000000" },
    // { id: 5, name: "Beauty", image: "https://img.icons8.com/?size=100&id=19587&format=png&color=000000" },
  ];

  return (
    <section className="categories">
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <img src={category.image} alt={category.name} className="category-icon" />
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
