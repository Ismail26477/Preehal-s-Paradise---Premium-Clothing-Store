import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Phone,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { categories } from "@/data/products";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { totalItems: cartItems } = useCart();
  const { totalItems: wishlistItems } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-navy text-primary-foreground py-2 text-sm">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3" />
            <a href="tel:9805283345" className="hover:text-gold transition-colors">
              98052 83345
            </a>
          </div>
          <p className="hidden md:block text-center text-xs tracking-wider">
            ✨ FREE SHIPPING ON ORDERS ABOVE ₹1999 ✨
          </p>
          <div className="text-xs tracking-wide">
            COD Available
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-elegant"
            : "bg-background"
        )}
      >
        <div className="container">
          <div className="flex items-center justify-between h-20">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <h1 className="font-serif text-2xl md:text-3xl font-bold text-navy tracking-wide">
                  Preehal's
                </h1>
                <p className="text-gold text-xs tracking-[0.3em] uppercase font-medium -mt-1">
                  Paradise
                </p>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                to="/"
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold",
                  location.pathname === "/" && "text-gold"
                )}
              >
                Home
              </Link>

              {categories.map((category) => (
                <div
                  key={category.id}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(category.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={`/category/${category.slug}`}
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold",
                      location.pathname.includes(category.slug) && "text-gold"
                    )}
                  >
                    {category.name.split("'s")[0]}
                    <ChevronDown className="h-3 w-3" />
                  </Link>

                  <AnimatePresence>
                    {activeDropdown === category.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-2 bg-card shadow-elegant rounded-lg p-4 min-w-[200px]"
                      >
                        {category.subcategories.map((sub) => (
                          <Link
                            key={sub}
                            to={`/category/${category.slug}?sub=${sub.toLowerCase()}`}
                            className="block py-2 px-3 text-sm hover:text-gold hover:bg-muted rounded transition-colors"
                          >
                            {sub}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <Link
                to="/about"
                className="text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold"
              >
                Contact
              </Link>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-2 md:gap-4">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 hover:text-gold transition-colors"
              >
                <Search className="h-5 w-5" />
              </button>

              <Link
                to="/wishlist"
                className="p-2 hover:text-gold transition-colors relative"
              >
                <Heart className="h-5 w-5" />
                {wishlistItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-navy text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {wishlistItems}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="p-2 hover:text-gold transition-colors relative"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-navy text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {cartItems}
                  </span>
                )}
              </Link>

              <Link
                to="/account"
                className="hidden md:block p-2 hover:text-gold transition-colors"
              >
                <User className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t overflow-hidden"
            >
              <div className="container py-4">
                <div className="max-w-2xl mx-auto relative">
                  <Input
                    placeholder="Search for products..."
                    className="pr-12 h-12 text-base"
                    autoFocus
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute right-1 top-1/2 -translate-y-1/2"
                  >
                    <Search className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween" }}
            className="fixed inset-0 top-[calc(2.5rem+5rem)] z-40 bg-background lg:hidden"
          >
            <nav className="container py-6 space-y-4">
              <Link
                to="/"
                className="block py-3 text-lg font-medium border-b hover:text-gold"
              >
                Home
              </Link>
              {categories.map((category) => (
                <div key={category.id} className="border-b pb-3">
                  <Link
                    to={`/category/${category.slug}`}
                    className="block py-2 text-lg font-medium hover:text-gold"
                  >
                    {category.name}
                  </Link>
                  <div className="pl-4 space-y-2 mt-2">
                    {category.subcategories.map((sub) => (
                      <Link
                        key={sub}
                        to={`/category/${category.slug}?sub=${sub.toLowerCase()}`}
                        className="block py-1 text-muted-foreground hover:text-gold"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link
                to="/about"
                className="block py-3 text-lg font-medium border-b hover:text-gold"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="block py-3 text-lg font-medium border-b hover:text-gold"
              >
                Contact
              </Link>
              <Link
                to="/account"
                className="block py-3 text-lg font-medium hover:text-gold"
              >
                My Account
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
