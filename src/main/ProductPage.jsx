import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
  useSearchParams,
} from "react-router-dom";
import axios from "axios";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Header />
        <main className="flex-1">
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
    <header className="bg-white shadow sticky top-0 z-10">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-purple-600">
          Uzum Market
        </Link>
        <div className="space-x-6">
          <Link to="/" className="hover:text-purple-600 font-medium">
            Arzon narxlar
          </Link>
          <Link to="/mothers-kids" className="hover:text-purple-600 font-medium">
            Muddatli to'lov
          </Link>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-4 text-center">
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
        const res = await axios.get(
          "https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/market"
        );
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        setError("Mahsulotlarni yuklashda xatolik yuz berdi");
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="p-6 text-center">Yuklanmoqda...</div>;
  if (error) return <div className="p-6 text-red-600 text-center">{error}</div>;

  return (
    <div>
      <div className="bg-purple-600 text-white py-12 text-center">
        <h1 className="text-3xl font-bold">Foydali xaridlar uchun mikroqarz oling</h1>
        <div className="mt-3 bg-white text-purple-700 inline-block px-4 py-1 rounded-full text-sm font-medium">
          Stavka pasaytirilgan: 20% ga
        </div>
        <p className="mt-2">15–30 SENTABR</p>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">Arzon narxlar</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative">
          <img
            src={product.image || product.img || "/placeholder-image.jpg"}
            alt={product.title || product.name}
            className="w-full h-48 object-cover"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/250x200?text=Rasm+Yuklanmadi";
            }}
          />
          {product.oldPrice && product.price && (
            <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
              {Math.round(
                (1 - parseFloat(product.price) / parseFloat(product.oldPrice)) *
                  100
              )}
              %
            </span>
          )}
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-800 mb-1">
          {product.title || product.name}
        </h3>
        <p className="text-sm text-gray-600 flex-1">
          {product.description || product.desc}
        </p>
        {product.rating && (
          <div className="mt-2 flex items-center text-yellow-500 text-sm">
            ★ <span className="ml-1">{product.rating}</span>
            <span className="ml-1 text-gray-500">
              ({product.reviews || product.reviewCount} sharh)
            </span>
          </div>
        )}
        <div className="mt-2 flex items-center space-x-2">
          {product.oldPrice && (
            <span className="line-through text-gray-500 text-sm">
              {product.oldPrice} so'm
            </span>
          )}
          <span className="text-lg font-bold text-purple-600">
            {product.price} so'm
          </span>
        </div>
        <Link
          to={`/product/${product.id}`}
          className="mt-3 bg-purple-600 text-white text-center py-2 rounded hover:bg-purple-700 transition"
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
        const res = await axios.get(
          "https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/market"
        );
        setProducts(res.data.slice(0, 6));
        setLoading(false);
      } catch (err) {
        setError("Mahsulotlarni yuklashda xatolik yuz berdi");
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="p-6 text-center">Yuklanmoqda...</div>;
  if (error) return <div className="p-6 text-red-600 text-center">{error}</div>;

  return (
    <div>
      <div className="bg-purple-500 text-white py-12 text-center">
        <h1 className="text-3xl font-bold">Muddatli to'lov toplami</h1>
        <p className="mt-2">Hozir sotib oling, keyin to'lang</p>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">Maxsus takliflar</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ProductPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const color = searchParams.get("color") || "tilla";
  const memory = searchParams.get("memory") || "8-256";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/market/${id}`
        );
        if (!res.data) throw new Error("Mahsulot topilmadi");
        setProduct(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  const handleColorChange = (c) => setSearchParams({ color: c, memory });
  const handleMemoryChange = (m) => setSearchParams({ color, memory: m });

  if (loading) return <div className="p-6 text-center">Yuklanmoqda...</div>;
  if (error) return <div className="p-6 text-red-600 text-center">Xatolik: {error}</div>;
  if (!product) return <div className="p-6 text-center">Mahsulot topilmadi</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-500 mb-6 space-x-2">
        <Link to="/" className="hover:text-purple-600">Bosh sahifa</Link> &gt;
        <Link to="/" className="hover:text-purple-600"> Elektronika</Link> &gt;
        <Link to="/" className="hover:text-purple-600"> Smartfonlar</Link>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <img
            src={product.image || product.img}
            alt={product.name}
            className="w-full rounded-lg shadow"
            onError={(e) =>
              (e.target.src =
                "https://via.placeholder.com/400x500?text=Rasm+Yuklanmadi")
            }
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold mb-2">
            {product.name}, {memory.replace("-", "/")} GB
          </h1>

          <div className="flex items-center text-yellow-500 space-x-2 mb-3">
            <span>★★★★★</span>
            <span className="text-gray-600">(11 sharh)</span>
            <span className="text-gray-500">- 100+ buyurtma</span>
          </div>

          <div className="mb-4">
            <span className="text-3xl font-bold text-purple-600">
              {product.price} so'm
            </span>
            {product.oldPrice && (
              <span className="ml-3 line-through text-gray-500">
                {product.oldPrice} so'm
              </span>
            )}
          </div>

          <div className="mb-4">
            <h3 className="font-semibold">Rang:</h3>
            <div className="flex space-x-2 mt-2">
              {["tilla", "qora", "kok"].map((c) => (
                <button
                  key={c}
                  onClick={() => handleColorChange(c)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    color === c ? "border-purple-600" : "border-gray-300"
                  }`}
                  style={{
                    backgroundColor:
                      c === "tilla" ? "gold" : c === "qora" ? "black" : "blue",
                  }}
                ></button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold">Xotira:</h3>
            <div className="flex space-x-2 mt-2">
              {["6-128", "8-256", "8-128"].map((m) => (
                <button
                  key={m}
                  onClick={() => handleMemoryChange(m)}
                  className={`px-4 py-2 rounded border ${
                    memory === m
                      ? "bg-purple-600 text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  {m.replace("-", "/")} GB
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <button className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700">
              Sotib olish
            </button>
            <button className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300">
              Savatchaga qo'shish
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">Mahsulot tafsilotlari</h2>
        <p className="text-gray-700">
          7000 mAh batareya, Snapdragon protsessor, IPS LCD displey va yuqori sifatli kamera bilan jihozlangan.
        </p>
      </div>
    </div>
  );
}

export default App;
