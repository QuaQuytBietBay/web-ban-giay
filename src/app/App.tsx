import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProductCard, Product } from "./components/ProductCard";
import { CartSheet, CartItem } from "./components/CartSheet";
import { Tabs, TabsList, TabsTrigger } from "./components/ui/tabs";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";

const products: Product[] = [
  {
    id: 1,
    name: "Nike Air Max 2026",
    price: 2500000,
    image: "https://images.unsplash.com/photo-1693743107371-ad6e933c7c28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWtlJTIwc25lYWtlcnMlMjB3aGl0ZXxlbnwxfHx8fDE3NzMxNTIyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Giày thể thao",
    isNew: true,
  },
  {
    id: 2,
    name: "Adidas Running Pro",
    price: 1800000,
    image: "https://images.unsplash.com/photo-1582898967731-b5834427fd66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBibGFja3xlbnwxfHx8fDE3NzMxNTU0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Giày chạy bộ",
  },
  {
    id: 3,
    name: "Classic Leather Shoes",
    price: 1500000,
    image: "https://images.unsplash.com/photo-1616663308968-58162d332720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzaG9lcyUyMGJyb3dufGVufDF8fHx8MTc3MzE0NTU4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Giày da",
  },
  {
    id: 4,
    name: "Sport Red Edition",
    price: 2200000,
    image: "https://images.unsplash.com/photo-1744702970181-17eaede0c904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydCUyMHNob2VzJTIwcmVkfGVufDF8fHx8MTc3MzE1MDE3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Giày thể thao",
    isNew: true,
  },
  {
    id: 5,
    name: "Blue Casual Sneakers",
    price: 1600000,
    image: "https://images.unsplash.com/photo-1687586370460-ace8afa5cb07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMGJsdWV8ZW58MXx8fHwxNzczMTU1NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Giày casual",
  },
  {
    id: 6,
    name: "Basketball Pro",
    price: 2800000,
    image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwc2hvZXN8ZW58MXx8fHwxNzczMTI2OTE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Giày bóng rổ",
  },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ]);
    }

    toast.success("Đã thêm vào giỏ hàng!", {
      description: product.name,
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
    toast.info("Đã xóa khỏi giỏ hàng");
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category.toLowerCase().includes(selectedCategory));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartCount={totalCartItems} onCartClick={() => setIsCartOpen(true)} />
      <Hero />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4">Sản phẩm nổi bật</h2>
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList>
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              <TabsTrigger value="thể thao">Thể thao</TabsTrigger>
              <TabsTrigger value="chạy">Chạy bộ</TabsTrigger>
              <TabsTrigger value="da">Giày da</TabsTrigger>
              <TabsTrigger value="casual">Casual</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-red-500">ShoesStore</h3>
              <p className="text-gray-400">
                Cửa hàng giày uy tín với đa dạng mẫu mã và chất lượng tốt nhất.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Thông tin</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Về chúng tôi</a></li>
                <li><a href="#" className="hover:text-white">Liên hệ</a></li>
                <li><a href="#" className="hover:text-white">Tuyển dụng</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hỗ trợ</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Chính sách đổi trả</a></li>
                <li><a href="#" className="hover:text-white">Hướng dẫn mua hàng</a></li>
                <li><a href="#" className="hover:text-white">Câu hỏi thường gặp</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liên hệ</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Hotline: 1900 xxxx</li>
                <li>Email: info@shoesstore.vn</li>
                <li>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 ShoesStore. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <CartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <Toaster />
    </div>
  );
}
