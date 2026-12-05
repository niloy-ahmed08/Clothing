
import { useEffect, useMemo, useState } from "react";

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

import { useAppDispatch, useAppSelector } from "../ReduxHooks";
import type { Product } from "../Slice/ProductSlice";
import { addToCart } from "../Slice/CartSlice";
import { toggleWishlist } from "../Slice/WishlistSlice";
import Checkout from "../Pages/Checkout";

const products: Product[] = [
  {
    id: 1,
    name: "Premium Casual Shirt",
    category: "Casual Wear",
    price: 1250,
    oldPrice: 1650,
    image:
      "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=800",
    description:
      "A premium casual shirt designed with comfortable fabric and a modern fit. Perfect for everyday style.",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 2,
    name: "Elegant Formal Punjabi",
    category: "Traditional Wear",
    price: 1850,
    oldPrice: 2200,
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800",
    description:
      "An elegant traditional Punjabi with a premium finish. Perfect for special occasions and celebrations.",
    sizes: ["M", "L", "XL", "XXL"],
  },
  {
    id: 3,
    name: "Women's Summer Dress",
    category: "Women's Fashion",
    price: 1450,
    oldPrice: 1900,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
    description:
      "A beautiful summer dress with a comfortable fit and stylish design for everyday fashion.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 4,
    name: "Classic Winter Jacket",
    category: "Outerwear",
    price: 2450,
    oldPrice: 2900,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    description:
      "A stylish winter jacket made for comfort, warmth and a clean modern look.",
    sizes: ["M", "L", "XL", "XXL"],
  },
];

const categories = [
  "All Products",
  "Men",
  "Women",
  "Kids",
  "Traditional Wear",
  "Casual Wear",
  "Shoes",
  "Accessories",
];

const ExplorAll = () => {
  const dispatch = useAppDispatch();

  const wishlist = useAppSelector(
    (state) => state.wishlist.items
  );

  const [activeCategory, setActiveCategory] =
    useState("All Products");

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Body Scroll Control
  useEffect(() => {
    document.body.style.overflow = selectedProduct
      ? "hidden"
      : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedProduct]);

  // Category Filter
  const filteredProducts = useMemo(() => {
    if (activeCategory === "All Products") {
      return products;
    }

    return products.filter((product) => {
      switch (activeCategory) {
        case "Men":
          return ["Casual Wear", "Outerwear"].includes(
            product.category
          );

        case "Women":
          return product.category === "Women's Fashion";

        case "Kids":
          return product.category === "Kids Fashion";

        case "Traditional Wear":
          return product.category === "Traditional Wear";

        case "Casual Wear":
          return product.category === "Casual Wear";

        case "Shoes":
          return product.category === "Shoes";

        case "Accessories":
          return product.category === "Accessories";

        default:
          return false;
      }
    });
  }, [activeCategory]);

  // Open Product Details
  const openDetails = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] || "");
    setQuantity(1);
    setIsCheckoutOpen(false);
  };

  // Close Product Details
  const closeDetails = () => {
    setSelectedProduct(null);
    setIsCheckoutOpen(false);
    setQuantity(1);
  };

  // Close Checkout
  const closeCheckout = () => {
    setIsCheckoutOpen(false);
  };

  // Wishlist Toggle
  const handleWishlist = (product: Product) => {
    dispatch(toggleWishlist(product));
  };

  // Add To Cart


const handleAddToCart = () => {
  if (!selectedProduct) return;

  dispatch(
    addToCart({
      product: selectedProduct,
      quantity,
      size: selectedSize,
    })
  );

  closeDetails();
};


  // Shop Now
  const handleShopNow = () => {
    setIsCheckoutOpen(true);
  };

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
            Find Your Style
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl md:text-5xl">
            Explore All Products
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            Discover our latest collection and find your perfect style.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-black hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.some(
                (item) => item.id === product.id
              );

              return (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Product Image */}
                  <div className="relative h-[320px] overflow-hidden bg-gray-100">

                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => openDetails(product)}
                      className="h-full w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Category */}
                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                      {product.category}
                    </span>

                    {/* Wishlist */}
                    <button
                      onClick={() => handleWishlist(product)}
                      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md transition-all duration-300 hover:scale-110"
                      aria-label="Toggle wishlist"
                    >
                      {isWishlisted ? (
                        <FaHeart
                          size={18}
                          className="text-red-500"
                        />
                      ) : (
                        <FaRegHeart size={18} />
                      )}
                    </button>

                    {/* Details Arrow */}
                    <button
                      onClick={() => openDetails(product)}
                      className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-md transition-all duration-300 hover:bg-black hover:text-white group-hover:opacity-100"
                      aria-label="View product details"
                    >
                      <HiArrowUpRight size={20} />
                    </button>
                  </div>

                  {/* Product Information */}
                  <div className="p-4">

                    {/* Rating */}
                    <div className="mb-2 flex items-center gap-1 text-yellow-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar key={star} size={11} />
                      ))}

                      <span className="ml-1 text-xs text-gray-400">
                        (5.0)
                      </span>
                    </div>

                    {/* Product Name */}
                    <h3
                      onClick={() => openDetails(product)}
                      className="cursor-pointer truncate text-base font-semibold text-gray-900 transition-colors hover:text-gray-500"
                    >
                      {product.name}
                    </h3>

                    {/* Price */}
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-lg font-bold text-black">
                        ৳{product.price}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        ৳{product.oldPrice}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold text-gray-800">
              No products found
            </p>

            <p className="mt-2 text-sm text-gray-500">
              There are no products in this category yet.
            </p>
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && !isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-5">

          <div className="relative max-h-[95vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* Close Button */}
            <button
              onClick={closeDetails}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:bg-black hover:text-white"
            >
              <HiXMark size={23} />
            </button>

            <div className="grid md:grid-cols-2">

              {/* Product Image */}
              <div className="h-[300px] bg-gray-100 sm:h-[420px] md:h-full">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="flex flex-col justify-center p-6 sm:p-9">

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                  {selectedProduct.category}
                </p>

                <h2 className="text-2xl font-bold text-black sm:text-3xl">
                  {selectedProduct.name}
                </h2>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex gap-1 text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} size={13} />
                    ))}
                  </div>

                  <span className="text-xs text-gray-400">
                    Customer Rating
                  </span>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-2xl font-bold text-black">
                    ৳{selectedProduct.price}
                  </span>

                  <span className="text-base text-gray-400 line-through">
                    ৳{selectedProduct.oldPrice}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-7 text-gray-600">
                  {selectedProduct.description}
                </p>

                {/* Size Selection */}
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-semibold text-black">
                    Select Size
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition ${
                          selectedSize === size
                            ? "border-black bg-black text-white"
                            : "border-gray-200 bg-white text-black hover:border-black"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-semibold text-black">
                    Quantity
                  </h3>

                  <div className="flex h-11 w-fit items-center overflow-hidden rounded-lg border border-gray-200">

                    <button
                      onClick={() =>
                        setQuantity((prev) => Math.max(1, prev - 1))
                      }
                      className="flex h-full w-11 items-center justify-center text-black transition hover:bg-gray-100"
                    >
                      <FaMinus size={11} />
                    </button>

                    <span className="flex h-full w-12 items-center justify-center border-x border-gray-200 text-sm font-semibold text-black">
                      {quantity}
                    </span>

                    <button
                      onClick={() =>
                        setQuantity((prev) => prev + 1)
                      }
                      className="flex h-full w-11 items-center justify-center text-black transition hover:bg-gray-100"
                    >
                      <FaPlus size={11} />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <button
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-2 rounded-lg border border-black bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                  >
                    <FaShoppingBag size={15} />
                    Add To Cart
                  </button>

                  <button
                    onClick={handleShopNow}
                    className="rounded-lg border border-gray-300 bg-white px-5 py-3.5 text-sm font-semibold text-black transition hover:border-black hover:bg-gray-100"
                  >
                    Shop Now
                  </button>

                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout */}
      {isCheckoutOpen && selectedProduct && (
        <Checkout
          product={selectedProduct}
          quantity={quantity}
          size={selectedSize}
          onClose={closeCheckout}
        />
      )}
    </section>
  );
};

export default ExplorAll;
