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
    <nav className="sticky top-0 z-50 border-b bg-card/85 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg sm:text-xl text-primary">
          <img
            src="/logo.jpg"
            alt="23HAITA Logo"
            className="w-8 h-8 rounded-lg object-cover border border-primary/10 shadow-sm"
          />
          <span className="max-w-[120px] xs:max-w-none">23haita.matcha</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/" className="text-xs sm:text-sm text-gray-600 hover:text-primary transition-colors">
            Thực Đơn
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/admin" className="flex items-center gap-1 text-xs sm:text-sm text-gray-600 hover:text-primary transition-colors">
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1 text-gray-500 hover:text-red-600 px-2 sm:px-3">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Đăng xuất</span>
              </Button>
            </>
          ) : (
            <Link to="/login" className="text-xs sm:text-sm text-gray-600 hover:text-primary transition-colors">
              Đăng nhập
            </Link>
          )}

          <Link to="/cart">
            <Button variant="outline" size="sm" className="relative gap-1 sm:gap-2 px-2 sm:px-3 border-primary/20 hover:bg-primary/5">
              <ShoppingCart className="w-4 h-4 text-primary" />
              <span className="hidden sm:inline text-primary">Giỏ hàng</span>
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary text-white">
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
