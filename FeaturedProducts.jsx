// src/Components/FeaturedProducts.jsx
import React from "react";
// import FaugetImage from '../assets/Fauget(1).png';

const FeaturedProducts = () => {
  const products = [
    { id: 1, 
      name: "Wireless Headphones", 
      price: "$149" ,
    image:"https://i5.walmartimages.com/seo/Noise-Cancelling-Bluetooth-Headphones-Wireless-over-Ear-Folding-Rechargeable-Headset-with-Mic-TR905_c83adbec-3e78-4b35-9a68-1f83516f54b1.898fbcba65d51673ff672d9f5a835abc.jpeg?odnHeight=640&odnWidth=640&odnBg=FFFFFF"
  },
    { id: 2, 
      name: "Smart Watch", 
      price: "$149" ,
    image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
  },
    { id: 3, 
      name: "Gaming Mouse", 
      price: "$39",
      image:"https://th.bing.com/th/id/OIP.-hYhcP2lAFZZOCIXRErAEgHaFu?w=243&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    // <br />
       { id: 4, 
      name: "Sport Wear", 
      price: "$99",
      image:"https://tse3.mm.bing.net/th/id/OIF.wMeOGpBhb11hq8OOF9YR9g?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    { id: 5, 
      name: "Digital Watch", 
      price: "$149",
      image:"https://tse2.mm.bing.net/th/id/OIP.AG9htQuEI4PxOPHbeemTAgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    { id: 6, 
      name: "Gaming Mouse", 
      price: "$39",
      image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
    },
    {
      id: 7,
      name: "Wireless Earbuds",
      price: "$79",
      image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
    },
    {
      id: 8,
      name: "4K Action Camera",
      price: "$199",
      image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
    },
    {
      id: 9,
      name: "Bluetooth Speaker",
      price: "$59",
      image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
    },
    {
      id: 10,
      name: "Fitness Tracker",
      price: "$89",
      image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
    },
    { id: 11, 
      name: "Smartphone Gimbal", 
      price: "$129",
      image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
    },
    {
      id: 12,
      name: "Noise-Cancelling Headphones",
      price: "$199",
      image:"https://images.priceoye.pk/y8-ultra-smart-watch-pakistan-priceoye-q9bta.jpg"
    }
  ];

  return (
    <section className="featured-products">
      <h2>Featured Products</h2>   
        <div className="product-grid">
    {products.map((product) => (
      <div className="product-card" key={product.id}>
        <div className="image-placeholder">
          <img className="product-image" src={product.image} alt={product.name} />
        </div>
        <h3>{product.name}</h3>
        <p>{product.price}</p>
        <button>Add to Cart</button>
      </div>
    ))}
  </div>
    </section>
  );
};

export default FeaturedProducts;
