import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Package, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { productAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subcategory: string;
  images: string[];
  stockQuantity: number;
  trending: boolean;
  new: boolean;
  bestseller: boolean;
}

interface FormData {
  name: string;
  description: string;
  price: string;
  category: string;
  subcategory: string;
  images: string;
  stock: string;
  trending: boolean;
  new: boolean;
  bestseller: boolean;
}

function ProductForm({ 
  formData, 
  onInputChange, 
  onSelectChange, 
  onSubmit, 
  submitText 
}: { 
  formData: FormData;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSelectChange: (name: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  submitText: string;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Product Name *</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={onInputChange}
          required
          autoComplete="off"
        />
      </div>

      <div>
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={onInputChange}
          required
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="price">Price (₹) *</Label>
          <Input
            id="price"
            name="price"
            type="number"
            value={formData.price}
            onChange={onInputChange}
            required
          />
        </div>
        <div>
          <Label htmlFor="stock">Stock *</Label>
          <Input
            id="stock"
            name="stock"
            type="number"
            value={formData.stock}
            onChange={onInputChange}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="category">Category *</Label>
          <Select value={formData.category} onValueChange={(value) => onSelectChange('category', value)} required>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="living-room">Living Room</SelectItem>
              <SelectItem value="bedroom">Bedroom</SelectItem>
              <SelectItem value="dining">Dining</SelectItem>
              <SelectItem value="office">Office</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="subcategory">Subcategory *</Label>
          <Input
            id="subcategory"
            name="subcategory"
            value={formData.subcategory}
            onChange={onInputChange}
            placeholder="e.g., Sofa, Chair"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="images">Image URLs (comma-separated) *</Label>
        <Textarea
          id="images"
          name="images"
          value={formData.images}
          onChange={onInputChange}
          placeholder="https://image1.jpg, https://image2.jpg"
          required
          rows={2}
        />
      </div>

      <div className="flex gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="trending"
            checked={formData.trending}
            onChange={onInputChange}
            className="w-4 h-4"
          />
          <span className="text-sm">Trending</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="new"
            checked={formData.new}
            onChange={onInputChange}
            className="w-4 h-4"
          />
          <span className="text-sm">New</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="bestseller"
            checked={formData.bestseller}
            onChange={onInputChange}
            className="w-4 h-4"
          />
          <span className="text-sm">Bestseller</span>
        </label>
      </div>

      <Button type="submit" variant="gold" className="w-full">
        {submitText}
      </Button>
    </form>
  );
}

export function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    subcategory: '',
    images: '',
    stock: '',
    trending: false,
    new: false,
    bestseller: false,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await productAPI.getAllProducts();
      setProducts(response.data || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch products',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  }, []);

  const handleSelectChange = useCallback((name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      subcategory: '',
      images: '',
      stock: '',
      trending: false,
      new: false,
      bestseller: false,
    });
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      const productData = {
        ...formData,
        price: Number(formData.price),
        stockQuantity: Number(formData.stock),
        images: formData.images.split(',').map(img => img.trim()),
      };
      delete (productData as any).stock;

      await productAPI.createProduct(productData);
      
      toast({
        title: 'Success',
        description: 'Product added successfully',
      });
      
      resetForm();
      setIsAddDialogOpen(false);
      fetchProducts();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add product',
        variant: 'destructive',
      });
    }
  };

  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingProduct) return;

    try {
      const productData = {
        ...formData,
        price: Number(formData.price),
        stockQuantity: Number(formData.stock),
        images: formData.images.split(',').map(img => img.trim()),
      };
      delete (productData as any).stock;

      await productAPI.updateProduct(editingProduct._id, productData);
      
      toast({
        title: 'Success',
        description: 'Product updated successfully',
      });
      
      setIsEditDialogOpen(false);
      setEditingProduct(null);
      resetForm();
      fetchProducts();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update product',
        variant: 'destructive',
      });
    }
  };

  const openDeleteDialog = (productId: string) => {
    setDeletingProductId(productId);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteProduct = async () => {
    if (!deletingProductId) return;

    try {
      await productAPI.deleteProduct(deletingProductId);
      
      toast({
        title: 'Product Deleted Successfully',
        description: 'The product has been removed from your inventory.',
      });
      
      setIsDeleteDialogOpen(false);
      setDeletingProductId(null);
      fetchProducts();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete product',
        variant: 'destructive',
      });
    }
  };

  const openEditDialog = useCallback((product: Product) => {
    console.log('Opening edit dialog for product:', product);
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      category: product.category || '',
      subcategory: product.subcategory || '',
      images: Array.isArray(product.images) ? product.images.join(', ') : '',
      stock: product.stockQuantity?.toString() || '',
      trending: product.trending || false,
      new: product.new || false,
      bestseller: product.bestseller || false,
    });
    setIsEditDialogOpen(true);
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );



  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-serif font-bold">Product Management</h2>
          <p className="text-muted-foreground">Manage your furniture inventory</p>
        </div>

        <Dialog 
          open={isAddDialogOpen} 
          onOpenChange={(open) => {
            setIsAddDialogOpen(open);
            if (!open) resetForm();
          }}
        >
          <DialogTrigger asChild>
            <Button variant="gold">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <ProductForm 
              formData={formData}
              onInputChange={handleInputChange}
              onSelectChange={handleSelectChange}
              onSubmit={handleAddProduct} 
              submitText="Add Product" 
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Products Table */}
      <div className="rounded-xl border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-semibold">Product</th>
                <th className="text-left p-4 font-semibold">Category</th>
                <th className="text-left p-4 font-semibold">Price</th>
                <th className="text-left p-4 font-semibold">Stock</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-right p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-muted-foreground">
                    Loading products...
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-muted-foreground">
                    No products found
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product._id} className="border-t border-border/50 hover:bg-muted/30">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.subcategory}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="capitalize">{product.category.replace('-', ' ')}</span>
                    </td>
                    <td className="p-4 font-semibold text-gold">
                      ₹{product.price.toLocaleString('en-IN')}
                    </td>
                    <td className="p-4">
                      <span className={(product.stockQuantity || 0) > 10 ? 'text-green-500' : 'text-amber-500'}>
                        {product.stockQuantity || 0} units
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        {product.trending && (
                          <span className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded">
                            Trending
                          </span>
                        )}
                        {product.new && (
                          <span className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded">
                            New
                          </span>
                        )}
                        {product.bestseller && (
                          <span className="px-2 py-1 text-xs bg-gold/20 text-gold rounded">
                            Bestseller
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEditDialog(product)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDeleteDialog(product._id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog 
        open={isEditDialogOpen} 
        onOpenChange={(open) => {
          setIsEditDialogOpen(open);
          if (!open) {
            setEditingProduct(null);
            resetForm();
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <ProductForm 
            formData={formData}
            onInputChange={handleInputChange}
            onSelectChange={handleSelectChange}
            onSubmit={handleEditProduct} 
            submitText="Update Product" 
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingProductId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteProduct}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
