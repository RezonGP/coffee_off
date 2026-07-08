import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cartStore.jsx";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { orderApi } from "@/services/api";

const formatPrice = (price) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);

const CartPage = () => {
  const { cart, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    try {
      setIsCheckingOut(true);
      await orderApi.create({ items: cart });
      toast.success("🎉 Đặt hàng thành công!");
      clearCart();
    } catch {
      toast.error("Có lỗi xảy ra khi đặt hàng");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-24">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-500 mb-2">
          Giỏ hàng trống
        </h2>
        <p className="text-gray-400 mb-6">Hãy thêm vài ly cà phê vào giỏ nào!</p>
        <Link to="/">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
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
            className="flex gap-3 sm:gap-4 bg-card p-3 sm:p-4 rounded-xl border border-primary/10"
          >
            <img
              src={item.image_url}
              alt={item.name}
              className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg bg-primary/5 flex-shrink-0"
              onError={(e) => {
                e.target.src = `https://placehold.co/80x80/F8F6F0/033F15?text=🍵`;
              }}
            />

            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900 truncate">
                    {item.name}
                  </h3>
                  <p className="text-primary text-xs sm:text-sm font-medium mt-0.5">
                    {formatPrice(item.price)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-red-400 hover:text-red-600 hover:bg-red-50 h-8 w-8 flex-shrink-0"
                  onClick={() => handleRemove(item)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 sm:h-8 sm:w-8"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>

                  <span className="w-6 sm:w-8 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>

                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 sm:h-8 sm:w-8"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>

                <div className="text-right">
                  <span className="text-xs text-gray-400 mr-1 sm:hidden">Thành tiền:</span>
                  <span className="font-bold text-sm sm:text-base text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-primary/10 p-6 space-y-4">
        <div className="flex justify-between items-center text-lg">
          <span className="text-gray-600">Tổng cộng:</span>
          <span className="text-2xl font-bold text-primary">
            {formatPrice(totalPrice)}
          </span>
        </div>

        <Button
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={handleCheckout}
          disabled={isCheckingOut}
        >
          {isCheckingOut ? "Đang xử lý..." : "Đặt hàng ngay"}
        </Button>

        <Link to="/" className="block text-center text-sm text-gray-500 hover:text-primary">
          Tiếp tục mua sắm
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
