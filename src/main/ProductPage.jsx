import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import './ProductPage.css';

const ProductPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { id } = useParams(); // Get product ID from URL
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
        // Fetch specific product by ID
        const response = await fetch(`https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/market/${id}`);
        
        if (!response.ok) {
          throw new Error('Mahsulot topilmadi');
        }
        
        const data = await response.json();
        setProduct(data);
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
        <a href="/">Bosh sahifa</a> &gt; 
        <a href="/">Barcha toifalar</a> &gt; 
        <a href="/">Elektronika</a> &gt; 
        <a href="/">Smartfonlar va telefonlar</a> &gt; 
        <a href="/">Smartfonlar Android</a>
      </nav>

      <div className="product-container">
        <div className="product-gallery">
          <div className="product-image">
            <img 
              src={product.image || `/api/placeholder/400/500?text=${product.name}+${color}`} 
              alt={`${product.name} in ${color}`} 
            />
          </div>
        </div>

        <div className="product-info">
          <h1>{product.name}, {memory.replace('-', '/')} GB, 6.9" IPS-display, 50 MP, 7000 mAh, 33 Vt tez quvvatlash</h1>
          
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

<Link to={`/product/${product.id}`} className="product-link">
  Ko'rish
</Link>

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
            <span className="original-price">{product.originalPrice} so'm</span>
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
        <h2>{product.name}</h2>
        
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
};

export default ProductPage;