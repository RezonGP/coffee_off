
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cartStore.jsx";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const formatPrice = (price) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);

const CartPage = () => {
  const { cart, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-24">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-500 mb-2">
          Giỏ hàng trống
        </h2>
        <p className="text-gray-400 mb-6">Hãy thêm vài ly cà phê vào giỏ nào!</p>
        <Link to="/">
          <Button className="bg-amber-800 hover:bg-amber-700 text-white">
            Xem thực đơn
          </Button>
        </Link>
      </div>
    );
  }

  const handleRemove = (item) => {
    removeFromCart(item.id);
    toast.error(`Đã xóa "${item.name}" khỏi giỏ hàng`);
  };

  const handleClearCart = () => {
    clearCart();
    toast.info("Đã xóa toàn bộ giỏ hàng");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">🛒 Giỏ Hàng</h1>
        <Button variant="ghost" size="sm" onClick={handleClearCart}
          className="text-red-500 hover:text-red-700 hover:bg-red-50">
          Xóa tất cả
        </Button>
      </div>

      <div className="space-y-4 mb-8">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white p-4 rounded-xl border"
          >
            <img
              src={item.image_url}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-lg bg-amber-50 flex-shrink-0"
              onError={(e) => {
                e.target.src = `https://placehold.co/80x80/f5f0e8/92400e?text=☕`;
              }}
            />

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
              <p className="text-amber-800 font-medium">{formatPrice(item.price)}</p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline" size="icon"
                className="h-8 w-8"
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                <Minus className="w-3 h-3" />
              </Button>

              <span className="w-8 text-center font-semibold">{item.quantity}</span>

              <Button
                variant="outline" size="icon"
                className="h-8 w-8"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>

            <div className="text-right min-w-[90px]">
              <p className="font-bold text-gray-900">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>

            {/* Nút xóa */}
            <Button
              variant="ghost" size="icon"
              className="text-red-400 hover:text-red-600 hover:bg-red-50"
              onClick={() => handleRemove(item)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border p-6 space-y-4">
        <div className="flex justify-between items-center text-lg">
          <span className="text-gray-600">Tổng cộng:</span>
          <span className="text-2xl font-bold text-amber-800">
            {formatPrice(totalPrice)}
          </span>
        </div>

        <Button
          size="lg"
          className="w-full bg-amber-800 hover:bg-amber-700 text-white"
          onClick={() => toast.success("🎉 Đặt hàng thành công! (Tính năng demo)")}
        >
          Đặt hàng ngay
        </Button>

        <Link to="/" className="block text-center text-sm text-gray-500 hover:text-amber-800">
          Tiếp tục mua sắm
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
