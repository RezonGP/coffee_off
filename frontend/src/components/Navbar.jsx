import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Coffee, LogOut, LayoutDashboard } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/store/cartStore.jsx";
import { useAuth } from "@/store/authStore.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const { totalItems } = useCart();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Đã đăng xuất");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-amber-800">
          <Coffee className="w-6 h-6" />
          <span>Cà Phê Xưa</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-gray-600 hover:text-amber-800 transition-colors">
            Thực Đơn
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/admin" className="flex items-center gap-1 text-sm text-gray-600 hover:text-amber-800 transition-colors">
                <LayoutDashboard className="w-4 h-4" />
                Admin
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1 text-gray-500 hover:text-red-600">
                <LogOut className="w-4 h-4" />
                Đăng xuất
              </Button>
            </>
          ) : (
            <Link to="/login" className="text-sm text-gray-600 hover:text-amber-800 transition-colors">
              Đăng nhập
            </Link>
          )}

          <Link to="/cart">
            <Button variant="outline" size="sm" className="relative gap-2">
              <ShoppingCart className="w-4 h-4" />
              <span>Giỏ hàng</span>
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-amber-700">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
