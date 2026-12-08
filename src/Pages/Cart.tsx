
import { useNavigate } from "react-router";
import { FaShoppingBag, FaTrash, FaArrowLeft, FaArrowRight, FaPlus, FaMinus } from "react-icons/fa";

import { useAppDispatch, useAppSelector } from "../ReduxHooks";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../Slice/CartSlice";

const Cart = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const handleRemove = (id: number, size: string) => {
    dispatch(removeFromCart({ id, size }));
  };

  const handleIncrease = (id: number, size: string) => {
    dispatch(increaseQuantity({ id, size }));
  };

  const handleDecrease = (id: number, size: string) => {
    dispatch(decreaseQuantity({ id, size }));
  };

  const handleCheckout = () => {
    navigate("/checkout", {
      state: { cartItems, subtotal, total },
    });
  };

  return (
    <section className="min-h-screen bg-white px-4 py-12 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 border-b border-gray-200 pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[4px] text-gray-500">
              Your Selection
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-black md:text-5xl">
              Shopping Cart
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Review your selected pieces before checkout.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FaShoppingBag className="text-black" />
            {totalQuantity} Items
          </div>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center text-center">

            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              <FaShoppingBag className="text-4xl text-gray-400" />
            </div>

            <h2 className="text-2xl font-semibold text-black">
              Your Cart is Empty
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
              You haven't added anything to your cart yet.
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
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

            {/* Cart Products */}
            <div className="lg:col-span-2">

              <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
                <h2 className="text-lg font-bold text-black">
                  Your Products
                </h2>

                <button
                  onClick={() => dispatch(clearCart())}
                  className="text-xs font-semibold uppercase tracking-wider text-gray-500 transition hover:text-red-600"
                >
                  Clear Cart
                </button>
              </div>

              <div className="space-y-6">

                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex flex-col gap-5 border-b border-gray-200 pb-6 sm:flex-row"
                  >

                    {/* Image */}
                    <div className="h-40 w-full overflow-hidden bg-gray-100 sm:w-32 sm:shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between">

                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                            {item.category}
                          </p>

                          <h3 className="text-base font-semibold text-black">
                            {item.name}
                          </h3>

                          <p className="mt-2 text-sm text-gray-500">
                            Size: {item.size}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            handleRemove(item.id, item.size)
                          }
                          aria-label="Remove product"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-black hover:bg-black hover:text-white"
                        >
                          <FaTrash size={13} />
                        </button>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                        {/* Quantity */}
                        <div className="flex items-center border border-gray-300">
                          <button
                            onClick={() =>
                              handleDecrease(item.id, item.size)
                            }
                            disabled={item.quantity <= 1}
                            className="flex h-9 w-9 items-center justify-center text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <FaMinus size={11} />
                          </button>

                          <span className="w-10 text-center text-sm font-semibold text-black">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              handleIncrease(item.id, item.size)
                            }
                            className="flex h-9 w-9 items-center justify-center text-gray-700 transition hover:bg-gray-100"
                          >
                            <FaPlus size={11} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-lg font-bold text-black">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>

                          <p className="text-xs text-gray-400">
                            ${item.price.toFixed(2)} / item
                          </p>
                        </div>

                      </div>
                    </div>
                  </div>
                ))}

              </div>

              {/* Continue Shopping */}
              <button
                onClick={() => navigate("/")}
                className="mt-8 flex items-center gap-3 text-sm font-semibold text-gray-700 transition hover:text-black"
              >
                <FaArrowLeft />
                Continue Shopping
              </button>

            </div>

            {/* Order Summary */}
            <div className="h-fit border border-gray-200 p-6 md:p-8">

              <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-gray-500">
                Order Overview
              </p>

              <h2 className="mb-7 text-2xl font-bold text-black">
                Order Summary
              </h2>

              <div className="space-y-5 border-b border-gray-200 pb-6">

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({totalQuantity} items)</span>
                  <span className="font-semibold text-black">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-black">
                    Free
                  </span>
                </div>

              </div>

              <div className="flex items-center justify-between py-6">
                <span className="text-base font-bold text-black">
                  Total
                </span>

                <span className="text-2xl font-bold text-black">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleCheckout}
                className="flex w-full items-center justify-center gap-3 bg-black py-4 text-xs font-bold uppercase tracking-[2px] text-white transition hover:bg-gray-800"
              >
                Proceed to Checkout
                <FaArrowRight />
              </button>

              <p className="mt-5 text-center text-xs leading-5 text-gray-400">
                Your order details will be reviewed before placing the order.
              </p>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Cart;
