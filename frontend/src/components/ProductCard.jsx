
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/store/cartStore.jsx";

const formatPrice = (price) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/products/${product.id}`}>
        <div className="overflow-hidden aspect-[4/3] bg-primary/5">
          <img
            src={product.image_url || "/placeholder-coffee.jpg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = `https://placehold.co/400x300/F8F6F0/033F15?text=${encodeURIComponent(product.name)}`;
            }}
          />
        </div>
      </Link>

      <CardContent className="p-4">
        {product.category && (
          <Badge variant="secondary" className="mb-2 text-xs capitalize">
            {product.category}
          </Badge>
        )}

        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {product.description || "Không có mô tả"}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <span className="font-bold text-primary text-lg">
          {formatPrice(product.price)}
        </span>

        <Button
          size="sm"
          onClick={handleAddToCart}
          disabled={!product.is_available}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          {product.is_available ? "Thêm" : "Hết hàng"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
