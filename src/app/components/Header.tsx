import { ShoppingCart, Search, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "./ui/sheet";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Menu điều hướng chính
                  </SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-6">
                  <a href="#" className="hover:text-red-600">Trang chủ</a>
                  <a href="#" className="hover:text-red-600">Nam</a>
                  <a href="#" className="hover:text-red-600">Nữ</a>
                  <a href="#" className="hover:text-red-600">Thể thao</a>
                  <a href="#" className="hover:text-red-600">Sale</a>
                </nav>
              </SheetContent>
            </Sheet>
            <h1 className="text-2xl font-bold text-red-600">ShoesStore</h1>
          </div>

          <nav className="hidden md:flex gap-6">
            <a href="#" className="hover:text-red-600 transition-colors">
              Trang chủ
            </a>
            <a href="#" className="hover:text-red-600 transition-colors">
              Nam
            </a>
            <a href="#" className="hover:text-red-600 transition-colors">
              Nữ
            </a>
            <a href="#" className="hover:text-red-600 transition-colors">
              Thể thao
            </a>
            <a href="#" className="hover:text-red-600 transition-colors">
              Sale
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 max-w-xs">
              <Input
                type="search"
                placeholder="Tìm kiếm..."
                className="w-full"
              />
              <Button variant="ghost" size="icon">
                <Search className="w-5 h-5" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {cartCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
