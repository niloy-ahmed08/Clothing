
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { useAppSelector } from "../ReduxHooks";
import { products } from "../products";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  // Live Search
  const searchResults = products
    .filter((product) =>
      product.name
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase())
    )
    .slice(0, 5);

  // Search Submit
  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = searchTerm.trim();

    if (!query) return;

    navigate(`/?search=${encodeURIComponent(query)}`);

    setIsSearchOpen(false);
  };

  // Product Suggestion Click
  const handleProductClick = (id: number) => {
    const selectedProduct = products.find(
      (product) => product.id === id
    );

    if (!selectedProduct) return;

    navigate(
      `/?search=${encodeURIComponent(selectedProduct.name)}`
    );

    setIsSearchOpen(false);
    setSearchTerm("");
  };

  // Navigation Links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/Feauture" },
    { name: "Men", path: "/allproduct" },
    { name: "Women", path: "/Feauture" },
    { name: "Collections", path: "/allproduct" },
    { name: "About", path: "/Feauture" },
  ];

  // Cart
  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Wishlist
  const wishlistItems = useAppSelector(
    (state) => state.wishlist.items
  );

  const wishlistCount = wishlistItems.length;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <FiX size={23} />
          ) : (
            <FiMenu size={23} />
          )}
        </button>

        {/* Logo */}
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

          {/* Search Icon */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="text-gray-800 transition hover:text-gray-500"
            aria-label="Open search"
          >
            {isSearchOpen ? (
              <FiX size={21} />
            ) : (
              <FiSearch size={21} />
            )}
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

          {/* Cart */}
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

      {/* Live Search Section */}
      {isSearchOpen && (
        <div className="absolute left-0 top-full z-50 w-full border-t border-gray-100 bg-white">

          {/* Search Input */}
          <form
            onSubmit={handleSearch}
            className="mx-auto max-w-3xl px-5 py-4"
          >
            <div className="flex items-center gap-3 border-b border-gray-200 pb-3">

              <FiSearch size={20} />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full py-2 text-sm outline-none"
                autoFocus
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="text-gray-400 hover:text-black"
                  aria-label="Clear search"
                >
                  <FiX size={18} />
                </button>
              )}

            </div>
          </form>

          {/* Search Suggestions */}
          {searchTerm.trim() && (
            <div className="mx-auto max-w-3xl px-5 pb-5">

              {searchResults.length > 0 ? (
                <div className="flex flex-col gap-3">

                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleProductClick(product.id)}
                      className="flex items-center gap-4 w-full text-left"
                    >
                      {/* Product Image */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-14 object-cover"
                      />

                      {/* Product Title */}
                      <h3 className="text-sm font-medium text-gray-900">
                        {product.name}
                      </h3>
                    </button>
                  ))}

                </div>
              ) : (
                <p className="py-3 text-sm text-gray-500">
                  No Products Found
                </p>
              )}

            </div>
          )}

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
