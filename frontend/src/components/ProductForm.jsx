import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { uploadApi } from "@/services/api";
import { ImagePlus, Link as LinkIcon, Loader2 } from "lucide-react";

const EMPTY_FORM = {
  name: "",
  description: "",
  price: "",
  image_url: "",
  category: "",
  is_available: true,
};

const ProductForm = ({ open, onClose, onSubmit, initialData, isLoading }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageMode, setImageMode] = useState("url");
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        description: initialData.description || "",
        price: initialData.price || "",
        image_url: initialData.image_url || "",
        category: initialData.category || "",
        is_available: initialData.is_available ?? true,
      });
      setPreviewUrl(initialData.image_url || "");
    } else {
      setForm(EMPTY_FORM);
      setPreviewUrl("");
    }
    setImageMode("url");
  }, [initialData, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "image_url") setPreviewUrl(value);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setUploading(true);
      setPreviewUrl(URL.createObjectURL(file));
      const res = await uploadApi.uploadImage(file);
      setForm((prev) => ({ ...prev, image_url: res.data.url }));
    } catch {
      alert("Upload ảnh thất bại, vui lòng thử lại");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, price: Number(form.price) });
  };

  const isEditing = !!initialData;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-1">
            <Label htmlFor="name">Tên sản phẩm *</Label>
            <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Ví dụ: Cà Phê Sữa Đá" required />
          </div>

          <div className="space-y-1">
            <Label htmlFor="description">Mô tả</Label>
            <Textarea id="description" name="description" value={form.description} onChange={handleChange} rows={3} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label htmlFor="price">Giá (VNĐ) *</Label>
              <Input id="price" name="price" type="number" min="0" value={form.price} onChange={handleChange} required />
            </div>
            <div className="space-y-1">
              <Label>Danh mục</Label>
              <Select value={form.category} onValueChange={(val) => setForm((p) => ({ ...p, category: val }))}>
                <SelectTrigger><SelectValue placeholder="Chọn danh mục" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="matcha">Matcha</SelectItem>
                  <SelectItem value="coffee">Cà Phê</SelectItem>
                  <SelectItem value="cacao">Cacao</SelectItem>
                  <SelectItem value="tea">Trà & Trà Sữa</SelectItem>
                  <SelectItem value="blend">Đá Xay</SelectItem>
                  <SelectItem value="topping">Topping</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Phần ảnh: tab chọn URL hoặc Upload */}
          <div className="space-y-2">
            <Label>Hình ảnh</Label>
            <div className="flex gap-2">
              <Button type="button" size="sm" variant={imageMode === "url" ? "default" : "outline"}
                onClick={() => setImageMode("url")}
                className={imageMode === "url" ? "bg-primary text-white" : "border-primary/20 text-primary hover:bg-primary/5"}>
                <LinkIcon className="w-3 h-3 mr-1" /> Nhập URL
              </Button>
              <Button type="button" size="sm" variant={imageMode === "upload" ? "default" : "outline"}
                onClick={() => setImageMode("upload")}
                className={imageMode === "upload" ? "bg-primary text-white" : "border-primary/20 text-primary hover:bg-primary/5"}>
                <ImagePlus className="w-3 h-3 mr-1" /> Upload file
              </Button>
            </div>

            {imageMode === "url" ? (
              <Input name="image_url" value={form.image_url} onChange={handleChange} placeholder="https://..." className="border-primary/20" />
            ) : (
              <div className="flex items-center gap-3">
                <Input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} className="border-primary/20" />
                {uploading && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
              </div>
            )}

            {/* Preview ảnh */}
            {previewUrl && (
              <img src={previewUrl} alt="preview" className="w-24 h-24 object-cover rounded-lg border border-primary/20" />
            )}
          </div>

          <div className="space-y-1">
            <Label>Trạng thái</Label>
            <Select value={String(form.is_available)} onValueChange={(val) => setForm((p) => ({ ...p, is_available: val === "true" }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Còn hàng</SelectItem>
                <SelectItem value="false">Hết hàng</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="pt-2">
            <Button type="button" variant="outline" onClick={onClose} className="border-primary/20 text-primary hover:bg-primary/5">Hủy</Button>
            <Button type="submit" disabled={isLoading || uploading} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              {isLoading ? "Đang lưu..." : isEditing ? "Lưu thay đổi" : "Thêm sản phẩm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductForm;
