import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const UzumMarket = () => {
  const products = [
    {
      id: 1,
      title: "DİŞ KALİYIER",
      description: "2 LAYIN!",
      rating: 4.9,
      reviews: 4952,
      price: "1 500 сум",
      oldPrice: null,
      image: "product1.jpg"
    },
    {
      id: 2,
      title: "Smartfon Xiaomi Redmi Note 13",
      description: "6/126 Gb, 8/126 Gb, 8/256Gb,...",
      rating: 5.0,
      reviews: 8,
      price: "229 800 сум",
      oldPrice: "400 000 сум",
      image: "product2.jpg"
    },
    {
      id: 3,
      title: "Kit yevish kukuri Olia tanfori",
      description: '"kyoz tazeliği", avromat, 3 kg',
      rating: 4.5,
      reviews: 123,
      price: "1 200 сум",
      oldPrice: null,
      image: "product3.jpg"
    },
    {
      id: 4,
      title: "Yanglı tuğ'ligar chaqakogar",
      description: "uzinin tanıtı uyulan 100% paxta, 3 dora",
      rating: 5.0,
      reviews: 1,
      price: "11 980 сум",
      oldPrice: null,
      image: "product4.jpg"
    },
    {
      id: 5,
      title: "Söbbede perhenya Zarçand",
      description: "Bromie cookies, 450 g",
      rating: null,
      reviews: null,
      price: "239 сум",
      oldPrice: null,
      image: "product5.jpg"
    },
    {
      id: 6,
      title: "Telerizor Samsung Crystal UHD 4K",
      description: '4.7, 50; 55; 65" CU/T00 Smart TV',
      rating: 5.0,
      reviews: 10,
      price: "597 800 сум",
      oldPrice: "6 000 000 сум",
      image: "product6.jpg"
    }
  ];

  return (
    <div className="uzum-market">
      {/* Mikroqarz banneri */}
      <div className="loan-banner">
        <div className="loan-content">
          <h1>Foydali xaridlar uchun mikroqarz oling</h1>
          <div className="discount-badge">
            <span>Stavka pasaytirilgan: 20% ga</span>
          </div>
          <div className="date-range">15–30 SENTABR</div>
        </div>
      </div>

      {/* Mahsulotlar ro'yxati */}
      <div className="products-section">
        <h2>Arzon narxlar</h2>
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

      {/* Xizmatlar bo'limi */}
      <div className="services-section">
        <div className="service-item">
          <div className="service-icon">🛒</div>
          <h3>Arzon narxlar kafolati</h3>
        </div>
        <div className="service-item">
          <div className="service-icon">🛍️</div>
          <h3>Zamonaviy bozor</h3>
        </div>
        <div className="service-item">
          <div className="service-icon">👥</div>
          <h3>Hamroh</h3>
        </div>
      </div>
    </div>
  );
};

export default UzumMarket;