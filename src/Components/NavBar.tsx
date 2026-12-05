
import { useState } from "react";
import { Link } from "react-router";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { useAppSelector } from "../ReduxHooks";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Men", path: "/shop/men" },
    { name: "Women", path: "/shop/women" },
    { name: "Collections", path: "/collections" },
    { name: "About", path: "/about" },
  ];

  // Temporary counts - later connect with Redux Toolkit
 

  const cartItems = useAppSelector(
  (state) => state.cart.items
);

const wishlistItems = useAppSelector(
  (state) => state.wishlist.items
);

const cartCount = cartItems.length;
const wishlistCount = wishlistItems.length;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
        </button>

        {/* Brand Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-[0.2em]"
        >
          AUREVÉ
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Navbar Actions */}
        <div className="flex items-center gap-5">

          {/* Search */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search"
          >
            <FiSearch size={21} />
          </button>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative"
            aria-label="Wishlist"
          >
            <FiHeart size={21} />

            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Shopping Bag */}
          <Link
            to="/cart"
            className="relative"
            aria-label="Shopping bag"
          >
            <FiShoppingBag size={21} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

        </div>
      </nav>

      {/* Expandable Search */}
      {isSearchOpen && (
        <div className="border-t border-gray-100 px-5 py-4">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <FiSearch size={20} />

            <input
              type="text"
              placeholder="Search for products..."
              className="w-full outline-none text-sm py-2"
              autoFocus
            />

            <button
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
            >
              <FiX size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="flex flex-col px-6 py-5 gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-gray-800 hover:text-gray-500"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}

    </header>
  );
};

export default NavBar;
