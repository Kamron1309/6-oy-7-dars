import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<UzumMarket />} />
            <Route path="/mothers-kids" element={<MothersKids />} />
            <Route path="/product/:id" element={<ProductPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function Header() {
  return (
    <header className="bg-orange-500 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">Uzum Market</Link>
          <div className="space-x-6">
            <Link to="/" className="hover:underline font-medium">Arzon narxlar</Link>
            <Link to="/mothers-kids" className="hover:underline font-medium">Muddatli to'lov</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p>© 2025 Uzum Market. Barcha huquqlar himoyalangan.</p>
      </div>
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

  if (loading) return <div className="flex justify-center items-center h-64 text-xl">Yuklanmoqda...</div>;
  if (error) return <div className="flex justify-center items-center h-64 text-xl text-red-500">{error}</div>;

  return (
    <div className="uzum-market">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Foydali xaridlar uchun mikroqarz oling</h1>
          <div className="inline-block bg-yellow-400 text-orange-800 px-4 py-2 rounded-full font-bold text-sm mb-2">
            <span>Stavka pasaytirilgan: 20% ga</span>
          </div>
          <div className="text-lg font-semibold">15–30 SENTABR</div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Arzon narxlar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="service-item p-6">
              <div className="text-4xl mb-4">🛒</div>
              <h3 className="text-xl font-semibold">Arzon narxlar kafolati</h3>
            </div>
            <div className="service-item p-6">
              <div className="text-4xl mb-4">🛍️</div>
              <h3 className="text-xl font-semibold">Zamonaviy bozor</h3>
            </div>
            <div className="service-item p-6">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold">Hamroh</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative">
          <img 
            src={product.image || product.img || '/placeholder-image.jpg'} 
            alt={product.title || product.name}
            className="w-full h-48 object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/250x200?text=Rasm+Yuklanmadi';
            }}
          />
          {product.oldPrice && product.price && (
            <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
              {Math.round((1 - parseFloat(product.price) / parseFloat(product.oldPrice)) * 100)}%
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.title || product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description || product.desc}</p>

        {product.rating && (
          <div className="flex items-center mb-3">
            <span className="text-yellow-400">★</span>
            <span className="ml-1 font-medium">{product.rating}</span>
            <span className="ml-2 text-gray-500 text-sm">({product.reviews || product.reviewCount} sharh)</span>
          </div>
        )}
        
        <div className="mb-4">
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm mr-2">{product.oldPrice} сум</span>
          )}
          <span className="text-orange-500 font-bold text-lg">{product.price} сум</span>
        </div>

        <Link 
          to={`/product/${product.id}`} 
          className="block w-full bg-orange-500 text-white text-center py-2 rounded-md hover:bg-orange-600 transition-colors duration-200"
        >
          Mahsulot sahifasiga o'tish
        </Link>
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

  if (loading) return <div className="flex justify-center items-center h-64 text-xl">Yuklanmoqda...</div>;
  if (error) return <div className="flex justify-center items-center h-64 text-xl text-red-500">{error}</div>;

  return (
    <div className="mothers-kids">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Muddatli to'lov toplami</h1>
          <p className="text-xl">Hozir sotib oling keyin to'lang</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Maxsus takliflar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

  if (loading) return <div className="flex justify-center items-center h-64 text-xl">Mahsulot ma'lumotlari yuklanmoqda...</div>;
  if (error) return <div className="flex justify-center items-center h-64 text-xl text-red-500">Xatolik: {error}</div>;
  if (!product) return <div className="flex justify-center items-center h-64 text-xl text-red-500">Mahsulot topilmadi</div>;

  return (
    <div className="product-page bg-white">
      <div className="container mx-auto px-4 py-6">
        <nav className="breadcrumb text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-orange-500">Bosh sahifa</Link> &gt; <br />
          <Link to="/" className="hover:text-orange-500">Barcha toifalar</Link> &gt; <br />
          <Link to="/" className="hover:text-orange-500">Elektronika</Link> &gt; <br />
          <Link to="/" className="hover:text-orange-500">Smartfonlar va telefonlar</Link> &gt;<br /> 
          <Link to="/" className="hover:text-orange-500">Smartfonlar Android</Link><br />
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="product-gallery">
            <div className="bg-gray-100 rounded-lg p-4">
              <img 
                src={product.image || product.img || `/api/placeholder/400/500?text=${product.name}+${color}`} 
                alt={`${product.name} in ${color}`}
                className="w-full max-w-md mx-auto"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x500?text=Rasm+Yuklanmadi';
                }}
              />
            </div>
          </div>

          <div className="product-info">
            <h1 className="text-2xl font-bold mb-4">{product.name || product.title}, {memory.replace('-', '/')} GB, 6.9" IPS-display, 50 MP, 7000 mAh, 33 Vt tez quvvatlash</h1>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex text-yellow-400">★★★★★</div>
              <span className="font-medium">4.9 (11 sharh)</span>
              <span className="text-gray-500">- 100+ buyurtma</span>
            </div>

            <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold inline-block mb-6">
              77%
            </div>

            <div className="product-variants space-y-6 mb-6">
              <div className="variant-section">
                <h3 className="font-semibold mb-2">Rang: <span className="text-orange-500 capitalize">{color}</span></h3>
                <div className="flex space-x-3">
                  <button 
                    className={`p-1 border-2 rounded-full ${color === 'tilla' ? 'border-orange-500' : 'border-gray-300'}`}
                    onClick={() => handleColorChange('tilla')}
                  >
                    <span className="block w-8 h-8 bg-gradient-to-r from-yellow-200 to-yellow-600 rounded-full"></span>
                  </button>
                  <button 
                    className={`p-1 border-2 rounded-full ${color === 'qora' ? 'border-orange-500' : 'border-gray-300'}`}
                    onClick={() => handleColorChange('qora')}
                  >
                    <span className="block w-8 h-8 bg-gray-900 rounded-full"></span>
                  </button>
                  <button 
                    className={`p-1 border-2 rounded-full ${color === 'kok' ? 'border-orange-500' : 'border-gray-300'}`}
                    onClick={() => handleColorChange('kok')}
                  >
                    <span className="block w-8 h-8 bg-blue-500 rounded-full"></span>
                  </button>
                </div>
              </div>

              <div className="variant-section">
                <h3 className="font-semibold mb-2">Xotira: <span className="text-orange-500">{memory.replace('-', '/')} GB</span></h3>
                <div className="flex space-x-3">
                  <button 
                    className={`px-4 py-2 border rounded-lg ${memory === '6-128' ? 'border-orange-500 bg-orange-50 text-orange-500' : 'border-gray-300'}`}
                    onClick={() => handleMemoryChange('6-128')}
                  >
                    6GB / 128GB
                  </button>
                  <button 
                    className={`px-4 py-2 border rounded-lg ${memory === '8-256' ? 'border-orange-500 bg-orange-50 text-orange-500' : 'border-gray-300'}`}
                    onClick={() => handleMemoryChange('8-256')}
                  >
                    8GB / 256GB
                  </button>
                  <button 
                    className={`px-4 py-2 border rounded-lg ${memory === '8-128' ? 'border-orange-500 bg-orange-50 text-orange-500' : 'border-gray-300'}`}
                    onClick={() => handleMemoryChange('8-128')}
                  >
                    8GB / 128GB
                  </button>
                </div>
                <p className="text-gray-500 text-sm mt-2">O'lchamlar hagida batafsil</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="feature p-3 bg-gray-50 rounded">
                <h4 className="font-semibold">Displey</h4>
                <p className="text-sm">IPS LCD 144Hz</p>
                <p className="text-xs text-gray-600">Formirovaniye displeya v kajdoy chastote</p>
              </div>
              
              <div className="feature p-3 bg-gray-50 rounded">
                <h4 className="font-semibold">Kamera</h4>
                <p className="text-sm">50MP</p>
                <p className="text-xs text-gray-600">ABZ, 300+</p>
              </div>
              
              <div className="feature p-3 bg-gray-50 rounded">
                <h4 className="font-semibold">Protsessor</h4>
                <p className="text-sm">Snapdragon 685</p>
                <p className="text-xs text-gray-600">Yesli soderzhatsya ukazaniya avtomatizirovannoy protsessii</p>
              </div>
              
              <div className="feature p-3 bg-gray-50 rounded">
                <h4 className="font-semibold">Batareya</h4>
                <p className="text-sm">7000 mAh</p>
                <p className="text-xs text-gray-600">Rabotayte dnyami, a ne chasami</p>
                <p className="text-xs text-gray-600">2,26 dnya ispolzovaniya (1600 tsiklov)</p>
              </div>
            </div>

            <div className="price-section mb-6">
              <span className="text-3xl font-bold text-orange-500">{product.price} so'm</span>
              {product.oldPrice && (
                <span className="ml-2 text-gray-400 line-through text-xl">{product.oldPrice} so'm</span>
              )}
            </div>

            <div className="product-actions flex space-x-4">
              <button className="flex-1 bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                Sotib olish
              </button>
              <button className="flex-1 border border-orange-500 text-orange-500 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
                Savatchaga qo'shish
              </button>
            </div>
          </div>
        </div>

        <div className="product-tabs flex border-b mb-6">
          <div className="tab px-4 py-2 border-b-2 border-orange-500 text-orange-500 font-semibold">Tovar</div>
          <div className="tab px-4 py-2 text-gray-500 hover:text-orange-500 cursor-pointer">Opisaniye</div>
          <div className="tab px-4 py-2 text-gray-500 hover:text-orange-500 cursor-pointer">Xarakteristiki</div>
          <div className="tab px-4 py-2 text-gray-500 hover:text-orange-500 cursor-pointer">Pomoshchnik</div>
        </div>

        <div className="product-details">
          <h2 className="text-2xl font-bold mb-6">{product.name || product.title}</h2>
          
          <div className="detail-section mb-6">
            <h3 className="text-xl font-semibold mb-2">Rabotayte dnyami, a ne chasami</h3>
            <p className="mb-2">2,26 dnya ispolzovaniya (1600 tsiklov)</p>
            <p>7000mAh Massivnyy akkumulyator, modeliruyemyy s kryshkoy 7.5mAh</p>
          </div>
          
          <div className="detail-section mb-6">
            <h3 className="text-xl font-semibold mb-2">Dizayn</h3>
            <p className="mb-2">Chetverougolnaya izognutaya konstruktsiya dlya udobstva v ruke</p>
            <p>Zashchita otklyucheniya 0°A</p>
          </div>
          
          <div className="detail-section mb-6">
            <h3 className="text-xl font-semibold mb-2">Displey</h3>
            <p>Inversivnyy 6,9-dyumovyy displey</p>
          </div>
          
          <div className="detail-section mb-6">
            <h3 className="text-xl font-semibold mb-2">Protsessor</h3>
            <p className="mb-2">Snapdragon® 685 s podderzhkoy 5G</p>
            <p>490,000+ ALBARENTSY</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;