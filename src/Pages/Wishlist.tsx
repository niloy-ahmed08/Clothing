
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

import {
  FaHeart,
  FaShoppingBag,
  FaTrash,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

import { useAppDispatch, useAppSelector } from "../ReduxHooks";

import { addToCart } from "../Slice/CartSlice";
import { removeFromWishlist } from "../Slice/WishlistSlice";
import type { Product } from "../Slice/ProductSlice";

const Wishlist = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const wishlist = useAppSelector(
    (state) => state.wishlist.items
  );

  const handleRemove = (id: number) => {
    dispatch(removeFromWishlist(id));
  };

  const handleAddToCart = (product: Product) => {
    dispatch(
      addToCart({
        product,
        quantity: 1,
        size: product.sizes?.[0] || "M",
      })
    );
  };

  return (
    <section className="min-h-screen bg-white px-4 py-12 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 border-b border-gray-200 pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[4px] text-gray-500">
              Your Collection
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-black md:text-5xl">
              My Wishlist
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Your favorite pieces, all in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FaHeart className="text-black" />
            {wishlist.length} Saved Items
          </div>
        </div>

        {/* Empty Wishlist */}
        {wishlist.length === 0 ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center text-center">

            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              <FaHeart className="text-4xl text-gray-400" />
            </div>

            <h2 className="text-2xl font-semibold text-black">
              Your Wishlist is Empty
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
              Looks like you haven't saved anything yet.
              Explore our collection and find something you love.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-8 flex items-center gap-3 bg-black px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-gray-800"
            >
              Explore Collection
              <FaArrowRight />
            </button>

          </div>
        ) : (
          <>
            {/* Product Grid */}
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {wishlist.map((product: Product) => (
                <div key={product.id} className="group">

                  {/* Image */}
                  <div className="relative overflow-hidden bg-gray-100">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-[330px] w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <button
                      onClick={() => handleRemove(product.id)}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:bg-black hover:text-white"
                      aria-label="Remove from wishlist"
                    >
                      <FaTrash size={14} />
                    </button>

                  </div>

                  {/* Details */}
                  <div className="pt-5">

                    <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                      {product.category}
                    </p>

                    <h3 className="text-base font-semibold text-gray-900">
                      {product.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-3">
                      <span className="text-lg font-bold text-black">
                        ${product.price}
                      </span>

                      {product.oldPrice > product.price && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.oldPrice}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="mt-5 flex w-full items-center justify-center gap-3 border border-black bg-black py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
                    >
                      <FaShoppingBag />
                      Add to Cart
                    </button>

                  </div>
                </div>
              ))}

            </div>

            {/* Continue Shopping */}
            <div className="mt-12 border-t border-gray-200 pt-7">
              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-3 text-sm font-semibold text-gray-700 transition hover:text-black"
              >
                <FaArrowLeft />
                Continue Shopping
              </button>
            </div>
          </>
        )}

      </div>
    </section>
  );
};

export default Wishlist;
