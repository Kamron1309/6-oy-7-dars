import React from 'react';

const MothersKids = () => {
  const products = [
    {
      id: 1,
      title: "Bolalar kiyimi",
      description: "100% paxta, 2-4 yosh",
      rating: 4.8,
      reviews: 342,
      price: "45 000 сум",
      oldPrice: "60 000 сум",
      image: "kids1.jpg"
    },
    {
      id: 2,
      title: "Ona va bola uchun to'plam",
      description: "Hamrohlik to'plami, 12 dona",
      rating: 4.9,
      reviews: 128,
      price: "120 000 сум",
      oldPrice: null,
      image: "mothers1.jpg"
    },
    {
      id: 3,
      title: "Bolalar o'yinchoqlari",
      description: "Rivojlantiruvchi o'yinchoq to'plami",
      rating: 4.7,
      reviews: 256,
      price: "85 000 сум",
      oldPrice: "110 000 сум",
      image: "toys1.jpg"
    }
  ];

  return (
    <div className="mothers-kids">
      <div className="page-banner">
        <h1>Muddatli to'lov toplami</h1>
        <p>Hozir sotib oling keyin to'lang</p>
      </div>

      <div className="products-section">
        <h2>Maxsus takliflar</h2>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image || "placeholder.jpg"} alt={product.title} />
                {product.oldPrice && (
                  <span className="discount-tag">
                    {Math.round((1 - parseFloat(product.price.replace(/\s/g, '')) / parseFloat(product.oldPrice.replace(/\s/g, ''))) * 100)}%
                  </span>
                )}
              </div>
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-desc">{product.description}</p>
                {product.rating && (
                  <div className="product-rating">
                    <span className="rating-star">★</span>
                    <span className="rating-value">{product.rating}</span>
                    <span className="review-count">({product.reviews} sharh)</span>
                  </div>
                )}
                <div className="product-pricing">
                  {product.oldPrice && (
                    <span className="old-price">{product.oldPrice}</span>
                  )}
                  <span className="current-price">{product.price}</span>
                </div>
                <button className="add-to-cart-btn">Savatga qo'shish</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MothersKids;