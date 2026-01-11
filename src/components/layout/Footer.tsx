import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Youtube, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-navy-light border-t border-border/30">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-navy font-bold text-xl">ET</span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground">EnergyTech</h3>
                <p className="text-xs text-muted-foreground">Giải pháp năng lượng</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6">
              Chuyên cung cấp thiết bị công nghiệp, pin lithium, inverter và giải pháp năng lượng mặt trời chất lượng cao.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-foreground mb-6">Liên kết nhanh</h4>
            <ul className="space-y-3">
              <li><Link to="/products" className="text-muted-foreground hover:text-primary transition-colors">Sản phẩm</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">Về chúng tôi</Link></li>
              <li><Link to="/news" className="text-muted-foreground hover:text-primary transition-colors">Tin tức</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-foreground mb-6">Danh mục sản phẩm</h4>
            <ul className="space-y-3">
              <li><Link to="/products?category=pin-lithium-bms" className="text-muted-foreground hover:text-primary transition-colors">Pin Lithium & BMS</Link></li>
              <li><Link to="/products?category=inverter-bien-tan" className="text-muted-foreground hover:text-primary transition-colors">Inverter & Biến Tần</Link></li>
              <li><Link to="/products?category=nang-luong-mat-troi" className="text-muted-foreground hover:text-primary transition-colors">Năng Lượng Mặt Trời</Link></li>
              <li><Link to="/products?category=he-thong-luu-tru" className="text-muted-foreground hover:text-primary transition-colors">Hệ Thống Lưu Trữ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-foreground mb-6">Liên hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <span className="text-muted-foreground">123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:1900xxxx" className="text-muted-foreground hover:text-primary transition-colors">1900 xxxx</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:info@energytech.vn" className="text-muted-foreground hover:text-primary transition-colors">info@energytech.vn</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2024 EnergyTech. Tất cả quyền được bảo lưu.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-primary transition-colors">Chính sách bảo mật</Link>
              <Link to="/terms" className="hover:text-primary transition-colors">Điều khoản sử dụng</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
