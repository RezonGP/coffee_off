import { useState, useEffect } from "react";
import { productApi } from "@/services/api";
import ProductCard from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const CATEGORIES = [
  { value: "all", label: "Tất cả" },
  { value: "hot", label: "☕ Hot" },
  { value: "cold", label: "🧊 Cold" },
  { value: "blend", label: "🥤 Blend" },
];

const ProductSkeleton = () => (
  <div className="rounded-lg overflow-hidden border bg-white animate-pulse">
    <div className="aspect-[4/3] bg-gray-200" />
    <div className="p-4 space-y-2">
      <div className="h-4 bg-gray-200 rounded w-1/3" />
      <div className="h-5 bg-gray-200 rounded w-2/3" />
      <div className="h-4 bg-gray-200 rounded w-full" />
    </div>
    <div className="p-4 pt-0 flex justify-between">
      <div className="h-6 bg-gray-200 rounded w-1/4" />
      <div className="h-8 bg-gray-200 rounded w-1/4" />
    </div>
  </div>
);

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchInput, setSearchInput] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {};
      if (search) params.search = search;
      if (activeCategory !== "all") params.category = activeCategory;
      const response = await productApi.getAll(params);
      setProducts(response.data.data);
    } catch {
      setError("Không thể tải danh sách sản phẩm. Hãy kiểm tra backend!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, activeCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSearch("");
    setSearchInput("");
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">☕ Thực Đơn</h1>
        <p className="text-gray-500 text-lg">Khám phá các loại cà phê đặc sắc của chúng tôi</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6 max-w-md mx-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Tìm kiếm sản phẩm..."
            className="pl-9"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <Button type="submit" className="bg-amber-800 hover:bg-amber-700 text-white">
          Tìm
        </Button>
      </form>

      <div className="flex gap-2 justify-center mb-8 flex-wrap">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat.value}
            variant={activeCategory === cat.value ? "default" : "outline"}
            size="sm"
            onClick={() => handleCategoryChange(cat.value)}
            className={activeCategory === cat.value ? "bg-amber-800 hover:bg-amber-700 text-white" : ""}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)
          : products.map((product) => <ProductCard key={product.id} product={product} />)
        }
      </div>

      {!loading && !error && products.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🔍</p>
          <p>Không tìm thấy sản phẩm nào phù hợp.</p>
          <Button variant="link" className="text-amber-800 mt-2" onClick={() => handleCategoryChange("all")}>
            Xem tất cả sản phẩm
          </Button>
        </div>
      )}
    </div>
  );
};

export default HomePage;
