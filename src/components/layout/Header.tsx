import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/CartContext';
import { categories } from '@/data/products';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  };

  const navItems = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Sản phẩm', href: '/products', hasDropdown: true },
    { label: 'Về chúng tôi', href: '/about' },
    { label: 'Tin tức', href: '/news' },
    { label: 'Liên hệ', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="bg-navy-light border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="hidden md:flex items-center gap-6">
              <a href="tel:1900xxxx" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>1900 xxxx</span>
              </a>
              <a href="mailto:info@energytech.vn" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@energytech.vn</span>
              </a>
            </div>
            <div className="text-muted-foreground">
              <span className="text-primary">Miễn phí vận chuyển</span> cho đơn hàng trên 10 triệu
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="glass border-b border-border/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-navy font-bold text-xl">ET</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-serif text-xl font-bold text-foreground">EnergyTech</h1>
                <p className="text-xs text-muted-foreground">Giải pháp năng lượng</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setIsCategoriesOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setIsCategoriesOpen(false)}
                >
                  <Link to={item.href}>
                    <Button variant="nav" className="flex items-center gap-1">
                      {item.label}
                      {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                    </Button>
                  </Link>
                  
                  {/* Dropdown for categories */}
                  {item.hasDropdown && (
                    <AnimatePresence>
                      {isCategoriesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 w-64 mt-2 py-2 glass rounded-lg border border-border/30 shadow-elevated"
                        >
                          {categories.map((category) => (
                            <Link
                              key={category.id}
                              to={`/products?category=${category.slug}`}
                              className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors"
                            >
                              {category.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="text-foreground/80"
                >
                  <Search className="w-5 h-5" />
                </Button>
                
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.form
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 300 }}
                      exit={{ opacity: 0, width: 0 }}
                      onSubmit={handleSearch}
                      className="absolute right-0 top-full mt-2 overflow-hidden"
                    >
                      <Input
                        type="search"
                        placeholder="Tìm kiếm sản phẩm..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-navy-light border-border/50 focus:border-primary"
                        autoFocus
                      />
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Cart */}
              <Link to="/cart">
                <Button variant="ghost" size="icon" className="relative text-foreground/80">
                  <ShoppingCart className="w-5 h-5" />
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-5 h-5 gradient-gold text-navy text-xs font-bold rounded-full flex items-center justify-center"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </Button>
              </Link>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-foreground/80"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-b border-border/30 overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 text-foreground/80 hover:text-primary border-b border-border/20 last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile search */}
              <form onSubmit={handleSearch} className="mt-4">
                <Input
                  type="search"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-navy-light border-border/50"
                />
              </form>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
