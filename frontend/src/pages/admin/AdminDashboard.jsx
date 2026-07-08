import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Package, CheckCircle, XCircle, Coffee } from "lucide-react";
import { toast } from "sonner";

import { productApi, statsApi } from "@/services/api";
import ProductForm from "@/components/ProductForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const formatPrice = (price) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);

// Card thống kê nhỏ ở đầu trang
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-xl border p-4 flex items-center gap-4">
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Gọi song song 2 API cùng lúc (nhanh hơn gọi tuần tự)
      const [productsRes, statsRes] = await Promise.all([
        productApi.getAll(),
        statsApi.getStats(),
      ]);
      setProducts(productsRes.data.data);
      setStats(statsRes.data.data);
    } catch {
      toast.error("Không thể tải dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleOpenCreate = () => { setSelectedProduct(null); setFormOpen(true); };
  const handleOpenEdit = (p) => { setSelectedProduct(p); setFormOpen(true); };
  const handleCloseForm = () => { setFormOpen(false); setSelectedProduct(null); };

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (selectedProduct) {
        await productApi.update(selectedProduct.id, formData);
        toast.success("Cập nhật sản phẩm thành công!");
      } else {
        await productApi.create(formData);
        toast.success("Thêm sản phẩm thành công!");
      }
      handleCloseForm();
      fetchData();
    } catch {
      toast.error("Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await productApi.delete(deleteTarget.id);
      toast.success(`Đã xóa "${deleteTarget.name}"`);
      setDeleteTarget(null);
      fetchData();
    } catch {
      toast.error("Xóa thất bại, vui lòng thử lại");
    }
  };

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Tổng sản phẩm" value={stats?.total ?? "—"} color="bg-amber-700" />
        <StatCard icon={CheckCircle} label="Còn hàng" value={stats?.available ?? "—"} color="bg-green-500" />
        <StatCard icon={XCircle} label="Hết hàng" value={stats?.unavailable ?? "—"} color="bg-red-400" />
        <StatCard icon={Coffee} label="Hot / Cold / Blend" value={stats ? `${stats.hot}/${stats.cold}/${stats.blend}` : "—"} color="bg-blue-500" />
      </div>

      {/* Header bảng */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý sản phẩm</h1>
          <p className="text-gray-500 text-sm mt-1">{products.length} sản phẩm</p>
        </div>
        <Button onClick={handleOpenCreate} className="bg-amber-800 hover:bg-amber-700 text-white gap-2">
          <Plus className="w-4 h-4" /> Thêm sản phẩm
        </Button>
      </div>

      {/* Bảng sản phẩm */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="w-16">ID</TableHead>
              <TableHead>Tên sản phẩm</TableHead>
              <TableHead>Danh mục</TableHead>
              <TableHead>Giá</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 6 }).map((_, j) => (
                    <TableCell key={j}><div className="h-4 bg-gray-100 rounded animate-pulse" /></TableCell>
                  ))}
                </TableRow>
              ))
            ) : products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-gray-400">
                  Chưa có sản phẩm nào.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.id} className="hover:bg-amber-50/30">
                  <TableCell className="font-mono text-gray-400 text-sm">#{product.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={product.image_url} alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover bg-amber-50 flex-shrink-0"
                        onError={(e) => { e.target.src = `https://placehold.co/40x40/f5f0e8/92400e?text=☕`; }} />
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-400 truncate max-w-[200px]">{product.description || "—"}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {product.category
                      ? <Badge variant="secondary" className="capitalize">{product.category}</Badge>
                      : <span className="text-gray-300">—</span>}
                  </TableCell>
                  <TableCell className="font-semibold text-amber-800">{formatPrice(product.price)}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${
                      product.is_available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${product.is_available ? "bg-green-500" : "bg-red-400"}`} />
                      {product.is_available ? "Còn hàng" : "Hết hàng"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(product)}
                        className="h-8 w-8 text-gray-500 hover:text-amber-800">
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(product)}
                        className="h-8 w-8 text-gray-500 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <ProductForm open={formOpen} onClose={handleCloseForm} onSubmit={handleSubmit}
        initialData={selectedProduct} isLoading={isSubmitting} />

      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa sản phẩm</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc muốn xóa <span className="font-semibold text-gray-900">"{deleteTarget?.name}"</span>?
              Hành động này không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white">Xóa</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;
