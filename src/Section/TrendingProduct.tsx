
import { useState } from "react";

import {
  FaRegHeart,
  FaHeart,
  FaStar,
  FaShoppingBag,
  FaPlus,
  FaMinus,
} from "react-icons/fa";

import {
  HiArrowUpRight,
  HiXMark,
} from "react-icons/hi2";

import {
  useAppDispatch,
  useAppSelector,
} from "../ReduxHooks";

import type { Product } from "../Slice/ProductSlice";

import { addToCart } from "../Slice/CartSlice";
import { toggleWishlist } from "../Slice/WishlistSlice";
import Checkout from "../Pages/Checkout";

const products: Product[] = [
  {
    id: 1,
    name: "Premium Casual Shirt",
    category: "Men's Fashion",
    price: 1250,
    oldPrice: 1650,
    image:
      "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=800&auto=format&fit=crop&q=85",
    description:
      "Upgrade your everyday style with this premium casual shirt. Designed with quality fabric, a comfortable fit and a modern look.",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 2,
    name: "Elegant Formal Punjabi",
    category: "Traditional Wear",
    price: 1850,
    oldPrice: 2200,
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=85",
    description:
      "A sophisticated traditional outfit designed for special occasions and elegant everyday styling.",
    sizes: ["M", "L", "XL", "XXL"],
  },
  {
    id: 3,
    name: "Women's Summer Dress",
    category: "Women's Fashion",
    price: 1450,
    oldPrice: 1900,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=85",
    description:
      "Discover effortless summer fashion with this beautiful dress, designed for comfort and elegance.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 4,
    name: "Classic Winter Jacket",
    category: "Outerwear",
    price: 2450,
    oldPrice: 2900,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=85",
    description:
      "Stay warm and stylish with this premium winter jacket featuring a timeless modern design.",
    sizes: ["M", "L", "XL", "XXL"],
  },
];

const TrendingProduct = () => {
  const dispatch = useAppDispatch();

  const wishlist = useAppSelector(
    (state) => state.wishlist.items
  );

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Wishlist
  const handleWishlist = (product: Product) => {
    dispatch(toggleWishlist(product));
  };

  // Open Product Details
  const openDetails = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    setIsCheckoutOpen(false);
    document.body.style.overflow = "hidden";
  };

  // Close Product Details
  const closeDetails = () => {
    setSelectedProduct(null);
    setIsCheckoutOpen(false);
    document.body.style.overflow = "";
  };

  // Add Product to Redux Cart
  const handleAddToCart = () => {
    if (!selectedProduct) return;

    dispatch(
      addToCart({
        product: selectedProduct,
        quantity,
        size: selectedSize,
      })
    );

    alert("Product added to cart successfully!");
    closeDetails();
  };

  // Open Checkout
  const handleShopNow = () => {
    if (!selectedProduct) return;
    setIsCheckoutOpen(true);
  };

  // Close Checkout
  const closeCheckout = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <>
      <section className="bg-white px-5 py-16 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-orange-600">
                Our Collection
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
                Trending Products
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Discover the latest styles made for you.
              </p>
            </div>

            <span className="hidden text-xs font-semibold uppercase tracking-widest text-gray-400 sm:block">
              New Season / 2026
            </span>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {products.map((product) => (
              <div key={product.id} className="group">

                {/* Image */}
                <div className="relative overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="aspect-[3/4] w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-110"
                    onClick={() => openDetails(product)}
                  />

                  {/* Trending Badge */}
                  <span className="absolute left-3 top-3 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-900">
                    Trending
                  </span>

                  {/* Wishlist */}
                  <button
                    onClick={() => handleWishlist(product)}
                    aria-label="Toggle wishlist"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition duration-300 hover:scale-110"
                  >
                    {wishlist.some(
                      (item) => item.id === product.id
                    ) ? (
                      <FaHeart
                        size={17}
                        className="text-red-500"
                      />
                    ) : (
                      <FaRegHeart
                        size={17}
                        className="text-gray-800"
                      />
                    )}
                  </button>

                  {/* Details Button */}
                  <button
                    onClick={() => openDetails(product)}
                    className="absolute bottom-4 right-0 flex translate-x-0 items-center gap-2 bg-black px-4 py-3 text-xs font-semibold text-white transition-all duration-500 hover:bg-orange-600 md:translate-x-full md:group-hover:translate-x-0"
                  >
                    View Details
                    <HiArrowUpRight size={18} />
                  </button>
                </div>

                {/* Product Info */}
                <div className="pt-4">
                  <p className="text-xs text-gray-500">
                    {product.category}
                  </p>

                  <h3 className="mt-1 text-sm font-semibold text-gray-900 transition-colors group-hover:text-orange-600 md:text-base">
                    {product.name}
                  </h3>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          onClick={closeDetails}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm md:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl animate-[modalIn_0.3s_ease-out] overflow-y-auto bg-white shadow-2xl"
          >

            {/* Close Button */}
            <button
              onClick={closeDetails}
              aria-label="Close details"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-black hover:text-white"
            >
              <HiXMark size={22} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">

              {/* Modal Image */}
              <div className="relative bg-gray-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="max-h-[350px] w-full object-cover md:aspect-[4/5] md:max-h-none"
                />
              </div>

              {/* Modal Content */}
              <div className="flex flex-col justify-center p-6 md:p-10">

                <p className="text-xs font-semibold uppercase tracking-[3px] text-orange-600">
                  {selectedProduct.category}
                </p>

                <h2 className="mt-3 text-2xl font-bold text-gray-900 md:text-3xl">
                  {selectedProduct.name}
                </h2>

                {/* Rating */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex gap-1 text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} size={13} />
                    ))}
                  </div>

                  <span className="text-xs text-gray-400">
                    Customer Reviews
                  </span>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-2xl font-bold text-gray-900">
                    ৳{selectedProduct.price}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ৳{selectedProduct.oldPrice}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-7 text-gray-500">
                  {selectedProduct.description}
                </p>

                {/* Size Selection */}
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-bold">
                    Select Size: {selectedSize}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-10 min-w-11 border px-3 text-sm font-semibold transition ${
                          selectedSize === size
                            ? "border-black bg-black text-white"
                            : "border-gray-200 hover:border-black"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-bold">
                    Quantity
                  </h3>

                  <div className="flex h-11 w-32 items-center justify-between border border-gray-200 px-3">
                    <button
                      onClick={() =>
                        setQuantity((prev) =>
                          Math.max(1, prev - 1)
                        )
                      }
                      aria-label="Decrease quantity"
                    >
                      <FaMinus size={11} />
                    </button>

                    <span className="text-sm font-semibold">
                      {quantity}
                    </span>

                    <button
                      onClick={() =>
                        setQuantity((prev) => prev + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      <FaPlus size={11} />
                    </button>
                  </div>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="mt-7 flex w-full items-center justify-center gap-3 bg-black py-4 text-sm font-semibold text-white transition duration-300 hover:bg-orange-600"
                >
                  <FaShoppingBag size={16} />
                  Add To Cart
                </button>

                {/* Shop Now */}
                <button
                  onClick={handleShopNow}
                  className="mt-3 flex w-full items-center justify-center gap-3 bg-[#28251f] py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#a88b59]"
                >
                  Shop Now
                  <HiArrowUpRight size={18} />
                </button>

                <p className="mt-4 text-center text-xs text-gray-400">
                  Premium Quality • Secure Shopping
                </p>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && selectedProduct && (
        <Checkout
          product={selectedProduct}
          quantity={quantity}
          size={selectedSize}
          onClose={closeCheckout}
        />
      )}
    </>
  );
};

export default TrendingProduct;
