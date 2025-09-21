import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<UzumMarket />} />
          <Route path="/mothers-kids" element={<MothersKids />} />
          <Route path="/product/:id" element={<ProductPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

function Header() {
  return (
    <header className="app-header">
      <nav className="main-nav">
        <Link to="/" className="nav-brand">Uzum Market</Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Arzon narxlar</Link>
          <Link to="/mothers-kids" className="nav-link">Muddatli to'lov</Link>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="app-footer">
      <p>© 2025 Uzum Market. Barcha huquqlar himoyalangan.</p>
    </footer>
  );
}

function UzumMarket() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/market');
        console.log('API ma\'lumotlari:', response.data);
        setProducts(response.data);
        setLoading(false);
      } catch (err) {
        setError('Mahsulotlarni yuklashda xatolik yuz berdi');
        setLoading(false);
        console.error('Xato:', err);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="loading">Yuklanmoqda...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="uzum-market">
      <div className="loan-banner">
        <div className="loan-content">
          <h1>Foydali xaridlar uchun mikroqarz oling</h1>
          <div className="discount-badge">
            <span>Stavka pasaytirilgan: 20% ga</span>
          </div>
          <div className="date-range">15–30 SENTABR</div>
        </div>
      </div>

      <div className="products-section">
        <h2>Arzon narxlar</h2>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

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
}

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image">
          <img 
            src={product.image || product.img || '/placeholder-image.jpg'} 
            alt={product.title || product.name}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/250x200?text=Rasm+Yuklanmadi';
            }}
          />
          {product.oldPrice && product.price && (
            <span className="discount-tag">
              {Math.round((1 - parseFloat(product.price) / parseFloat(product.oldPrice)) * 100)}%
            </span>
          )}
        </div>
      </Link>

      <div className="product-info">
        <h3 className="product-title">{product.title || product.name}</h3>
        <p className="product-desc">{product.description || product.desc}</p>

        {product.rating && (
          <div className="product-rating">
            <span className="rating-star">★</span>
            <span className="rating-value">{product.rating}</span>
            <span className="review-count">({product.reviews || product.reviewCount} sharh)</span>
          </div>
        )}
        <div className="product-pricing">
          {product.oldPrice && (
            <span className="old-price">{product.oldPrice} сум</span>
          )}
          <span className="current-price">{product.price} сум</span>
        </div>

        <Link to={`/product/${product.id}`} className="add-to-cart-btn">Mahsulot sahifasiga o'tish</Link>
      </div>
    </div>
  );
}

function MothersKids() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/market');
        setProducts(response.data.slice(0, 6));
        setLoading(false);
      } catch (err) {
        setError('Mahsulotlarni yuklashda xatolik yuz berdi');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="loading">Yuklanmoqda...</div>;
  if (error) return <div className="error">{error}</div>;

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
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get current selections from URL or use defaults
  const color = searchParams.get('color') || 'tilla';
  const memory = searchParams.get('memory') || '8-256';

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/market/${id}`);
        
        if (!response.data) {
          throw new Error('Mahsulot topilmadi');
        }
        
        setProduct(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    } else {
      setError('Mahsulot ID si topilmadi');
      setLoading(false);
    }
  }, [id]);

  const handleColorChange = (newColor) => {
    setSearchParams({ color: newColor, memory });
  };

  const handleMemoryChange = (newMemory) => {
    setSearchParams({ color, memory: newMemory });
  };

  if (loading) return <div className="loading">Mahsulot ma'lumotlari yuklanmoqda...</div>;
  if (error) return <div className="error">Xatolik: {error}</div>;
  if (!product) return <div className="error">Mahsulot topilmadi</div>;

  return (
    <div className="product-page">
      <nav className="breadcrumb">
        <Link to="/">Bosh sahifa</Link> &gt; <br />
        <Link to="/">Barcha toifalar</Link> &gt; <br />
        <Link to="/">Elektronika</Link> &gt; <br />
        <Link to="/">Smartfonlar va telefonlar</Link> &gt;<br /> 
        <Link to="/">Smartfonlar Android</Link><br />
      </nav>

      <div className="product-container">
        <div className="product-gallery">
          <div className="product-image">
            <img 
              src={product.image || product.img || `/api/placeholder/400/500?text=${product.name}+${color}`} 
              alt={`${product.name} in ${color}`} 
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x500?text=Rasm+Yuklanmadi';
              }}
            />
          </div>
        </div>

        <div className="product-info">
          <h1>{product.name || product.title}, {memory.replace('-', '/')} GB, 6.9" IPS-display, 50 MP, 7000 mAh, 33 Vt tez quvvatlash</h1>
          
          <div className="rating">
            <div className="stars">★★★★★</div>
            <span className="score">4.9 (11 sharh)</span>
            <span className="orders">- 100+ buyurtma</span>
          </div>

          <div className="discount-badge">77%</div>

          <div className="product-variants">
            <div className="variant-section">
              <h3>Rang: <span className="selected-color">{color}</span></h3>
              <div className="color-options">
                <button 
                  className={`color-option ${color === 'tilla' ? 'active' : ''}`}
                  onClick={() => handleColorChange('tilla')}
                  aria-label="Tilla rang"
                >
                  <span className="color-swatch tilla"></span>
                </button>
                <button 
                  className={`color-option ${color === 'qora' ? 'active' : ''}`}
                  onClick={() => handleColorChange('qora')}
                  aria-label="Qora rang"
                >
                  <span className="color-swatch qora"></span>
                </button>
                <button 
                  className={`color-option ${color === 'kok' ? 'active' : ''}`}
                  onClick={() => handleColorChange('kok')}
                  aria-label="Ko'k rang"
                >
                  <span className="color-swatch kok"></span>
                </button>
              </div>
            </div>

            <div className="variant-section">
              <h3>Xotira: <span className="selected-memory">{memory.replace('-', '/')} GB</span></h3>
              <div className="memory-options">
                <button 
                  className={`memory-option ${memory === '6-128' ? 'active' : ''}`}
                  onClick={() => handleMemoryChange('6-128')}
                >
                  6GB / 128GB
                </button>
                <button 
                  className={`memory-option ${memory === '8-256' ? 'active' : ''}`}
                  onClick={() => handleMemoryChange('8-256')}
                >
                  8GB / 256GB
                </button>
                <button 
                  className={`memory-option ${memory === '8-128' ? 'active' : ''}`}
                  onClick={() => handleMemoryChange('8-128')}
                >
                  8GB / 128GB
                </button>
              </div>
              <p className="size-info">O'lchamlar hagida batafsil</p>
            </div>
          </div>

          <div className="product-features">
            <div className="feature">
              <h4>Displey</h4>
              <p>IPS LCD 144Hz</p>
              <p>Formirovaniye displeya v kajdoy chastote</p>
            </div>
            
            <div className="feature">
              <h4>Kamera</h4>
              <p>50MP</p>
              <p>ABZ, 300+</p>
            </div>
            
            <div className="feature">
              <h4>Protsessor</h4>
              <p>Snapdragon 685</p>
              <p>Yesli soderzhatsya ukazaniya avtomatizirovannoy protsessii</p>
            </div>
            
            <div className="feature">
              <h4>Batareya</h4>
              <p>7000 mAh</p>
              <p>Rabotayte dnyami, a ne chasami</p>
              <p>2,26 dnya ispolzovaniya (1600 tsiklov)</p>
            </div>
          </div>

          <div className="price-section">
            <span className="current-price">{product.price} so'm</span>
            {product.oldPrice && (
              <span className="original-price">{product.oldPrice} so'm</span>
            )}
          </div>

          <div className="product-actions">
            <button className="buy-button">Sotib olish</button>
            <button className="cart-button">Savatchaga qo'shish</button>
          </div>
        </div>
      </div>

      <div className="product-tabs">
        <div className="tab active">Tovar</div>
        <div className="tab">Opisaniye</div>
        <div className="tab">Xarakteristiki</div>
        <div className="tab">Pomoshchnik</div>
      </div>

      <div className="product-details">
        <h2>{product.name || product.title}</h2>
        
        <div className="detail-section">
          <h3>Rabotayte dnyami, a ne chasami</h3>
          <p>2,26 dnya ispolzovaniya (1600 tsiklov)</p>
          <p>7000mAh Massivnyy akkumulyator, modeliruyemyy s kryshkoy 7.5mAh</p>
        </div>
        
        <div className="detail-section">
          <h3>Dizayn</h3>
          <p>Chetverougolnaya izognutaya konstruktsiya dlya udobstva v ruke</p>
          <p>Zashchita otklyucheniya 0°A</p>
        </div>
        
        <div className="detail-section">
          <h3>Displey</h3>
          <p>Inversivnyy 6,9-dyumovyy displey</p>
        </div>
        
        <div className="detail-section">
          <h3>Protsessor</h3>
          <p>Snapdragon® 685 s podderzhkoy 5G</p>
          <p>490,000+ ALBARENTSY</p>
        </div>
      </div>
    </div>
  );
}

export default App;