import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Tag } from "lucide-react";
import { toast } from "sonner";

import { productApi } from "@/services/api";
import { useCart } from "@/store/cartStore.jsx";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const formatPrice = (price) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productApi.getById(id);
        setProduct(response.data.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("Không tìm thấy sản phẩm này!");
        } else {
          setError("Có lỗi xảy ra, vui lòng thử lại.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-24 mb-6" />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-square bg-gray-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-6 bg-gray-200 rounded w-1/4" />
            <div className="h-20 bg-gray-200 rounded" />
            <div className="h-12 bg-gray-200 rounded w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-gray-500 text-lg mb-6">{error}</p>
        <Button onClick={() => navigate("/")} variant="outline">
          Quay về trang chủ
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="mb-6 gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại
      </Button>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="aspect-square rounded-xl overflow-hidden bg-primary/5 border border-primary/10">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = `https://placehold.co/600x600/F8F6F0/033F15?text=${encodeURIComponent(product.name)}`;
            }}
          />
        </div>

        <div className="flex flex-col justify-center space-y-5">
          {product.category && (
            <Badge variant="secondary" className="w-fit gap-1 capitalize">
              <Tag className="w-3 h-3" />
              {product.category}
            </Badge>
          )}

          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <p className="text-gray-600 leading-relaxed">
            {product.description || "Sản phẩm chưa có mô tả."}
          </p>

          <div className="text-4xl font-bold text-primary">
            {formatPrice(product.price)}
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${product.is_available ? "bg-green-500" : "bg-red-400"
                }`}
            />
            <span className="text-sm text-gray-500">
              {product.is_available ? "Còn hàng" : "Tạm hết hàng"}
            </span>
          </div>

          <Button
            size="lg"
            onClick={handleAddToCart}
            disabled={!product.is_available}
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 w-full md:w-auto"
          >
            <ShoppingCart className="w-5 h-5" />
            Thêm vào giỏ hàng
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
