import { Button } from "./ui/button";

export function Hero() {
  return (
    <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Bộ Sưu Tập Giày 2026
          </h2>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Khám phá những mẫu giày thời trang mới nhất với giá tốt nhất
          </p>
          <div className="flex gap-4">
            <Button size="lg" variant="secondary">
              Mua ngay
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              Xem thêm
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
