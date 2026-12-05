
import { useState, type FormEvent, type ChangeEvent } from "react";
import type { Product } from "../Slice/ProductSlice";

import {
  FaCheckCircle,
  FaLock,
  FaTruck,
  FaArrowRight,
  FaRegCreditCard,
} from "react-icons/fa";

import { HiXMark } from "react-icons/hi2";

interface CheckoutProps {
  product: Product;
  quantity: number;
  size: string;
  onClose: () => void;
}

const Checkout = ({
  product,
  quantity,
  size,
  onClose,
}: CheckoutProps) => {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
  });

  const [isOrdered, setIsOrdered] = useState(false);

  if (!product) return null;

  const subtotal = product.price * quantity;
  const deliveryCharge = 100;
  const total = subtotal + deliveryCharge;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsOrdered(true);
  };

  const inputStyle =
    "w-full border-b border-gray-200 bg-transparent py-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black";

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/65 px-3 py-5 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden bg-white shadow-2xl md:flex-row"
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-xl text-black transition hover:bg-black hover:text-white"
        >
          <HiXMark />
        </button>

        {!isOrdered ? (
          <>
            {/* LEFT - CHECKOUT FORM */}
            <div className="flex-1 overflow-y-auto bg-white px-6 py-10 md:px-10 md:py-12">
              <div className="mb-9">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[4px] text-gray-500">
                  LUXORA / CHECKOUT
                </p>

                <h1 className="text-3xl font-semibold tracking-tight text-black md:text-4xl">
                  Complete Your Order
                </h1>

                <p className="mt-3 text-xs leading-6 text-gray-500">
                  Enter your details below to complete your purchase.
                </p>
              </div>

              <form onSubmit={handlePlaceOrder}>
                {/* PERSONAL INFORMATION */}
                <div className="mb-9">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="text-xs font-semibold text-gray-400">
                      01
                    </span>

                    <h2 className="text-xs font-semibold uppercase tracking-[2px] text-black">
                      Personal Information
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-x-7 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      value={customer.name}
                      onChange={handleChange}
                      placeholder="Full Name *"
                      className={inputStyle}
                      required
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={customer.phone}
                      onChange={handleChange}
                      placeholder="Phone Number *"
                      className={inputStyle}
                      required
                    />

                    <input
                      type="email"
                      name="email"
                      value={customer.email}
                      onChange={handleChange}
                      placeholder="Email Address (Optional)"
                      className={`${inputStyle} sm:col-span-2`}
                    />
                  </div>
                </div>

                {/* DELIVERY INFORMATION */}
                <div className="mb-9">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="text-xs font-semibold text-gray-400">
                      02
                    </span>

                    <h2 className="text-xs font-semibold uppercase tracking-[2px] text-black">
                      Delivery Information
                    </h2>
                  </div>

                  <textarea
                    name="address"
                    value={customer.address}
                    onChange={handleChange}
                    placeholder="House, Road, Area and Full Address *"
                    rows={3}
                    className="w-full resize-none border-b border-gray-200 bg-transparent py-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black"
                    required
                  />

                  <input
                    type="text"
                    name="city"
                    value={customer.city}
                    onChange={handleChange}
                    placeholder="City / District *"
                    className={inputStyle}
                    required
                  />
                </div>

                {/* PAYMENT METHOD */}
                <div className="mb-9">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="text-xs font-semibold text-gray-400">
                      03
                    </span>

                    <h2 className="text-xs font-semibold uppercase tracking-[2px] text-black">
                      Payment Method
                    </h2>
                  </div>

                  <div className="flex items-center justify-between border border-black bg-white p-4">
                    <div className="flex items-center gap-4">
                      <FaRegCreditCard className="text-lg text-black" />

                      <div>
                        <p className="text-xs font-semibold text-black">
                          Cash on Delivery
                        </p>

                        <p className="mt-1 text-[10px] text-gray-500">
                          Pay when your package arrives
                        </p>
                      </div>
                    </div>

                    <span className="h-4 w-4 rounded-full border-[5px] border-black" />
                  </div>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 bg-black py-5 text-[11px] font-semibold uppercase tracking-[2px] text-white transition duration-300 hover:bg-gray-800"
                >
                  Confirm Your Order
                  <FaArrowRight className="transition group-hover:translate-x-1" />
                </button>

                <p className="mt-5 flex items-center justify-center gap-2 text-[10px] text-gray-400">
                  <FaLock />
                  Your information is safe and secure
                </p>
              </form>
            </div>

            {/* RIGHT - ORDER SUMMARY */}
            <div className="w-full shrink-0 border-t border-gray-200 bg-white px-6 py-9 md:w-[340px] md:border-l md:border-t-0 md:px-8 md:py-12">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[3px] text-gray-500">
                Your Selection
              </p>

              <h2 className="mb-8 text-2xl font-semibold tracking-tight text-black">
                Order Summary
              </h2>

              {/* PRODUCT */}
              <div className="flex gap-4 border-b border-gray-200 pb-7">
                <div className="h-32 w-24 shrink-0 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <p className="text-[9px] uppercase tracking-[2px] text-gray-500">
                    {product.category}
                  </p>

                  <h3 className="mt-2 text-sm font-semibold text-black">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-[10px] text-gray-500">
                    Size: {size}
                  </p>

                  <p className="mt-1 text-[10px] text-gray-500">
                    Quantity: {quantity}
                  </p>

                  <p className="mt-3 text-sm font-semibold text-black">
                    ৳{subtotal.toLocaleString("en-BD")}
                  </p>
                </div>
              </div>

              {/* PRICE DETAILS */}
              <div className="space-y-5 border-b border-gray-200 py-7 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-black">
                    ৳{subtotal.toLocaleString("en-BD")}
                  </span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee</span>
                  <span className="font-medium text-black">
                    ৳{deliveryCharge}
                  </span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>Discount</span>
                  <span className="font-medium text-black">৳0</span>
                </div>
              </div>

              {/* TOTAL */}
              <div className="flex items-center justify-between py-7">
                <span className="text-xs font-semibold uppercase tracking-[2px] text-black">
                  Grand Total
                </span>

                <span className="text-2xl font-bold text-black">
                  ৳{total.toLocaleString("en-BD")}
                </span>
              </div>

              {/* TRUST FEATURES */}
              <div className="space-y-5 border-t border-gray-200 pt-7">
                <div className="flex items-center gap-3">
                  <FaTruck className="text-base text-black" />

                  <div>
                    <p className="text-[10px] font-semibold text-black">
                      Reliable Delivery
                    </p>

                    <p className="mt-1 text-[9px] text-gray-500">
                      Delivered to your doorstep
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FaLock className="text-sm text-black" />

                  <div>
                    <p className="text-[10px] font-semibold text-black">
                      Secure Checkout
                    </p>

                    <p className="mt-1 text-[9px] text-gray-500">
                      Safe shopping experience
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-12 text-center text-[10px] font-semibold uppercase tracking-[3px] text-gray-400">
                LUXORA — Wear Your Identity
              </p>
            </div>
          </>
        ) : (
          /* ORDER SUCCESS */
          <div className="flex min-h-[500px] w-full flex-col items-center justify-center bg-white px-6 py-12 text-center">
            <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-gray-200">
              <FaCheckCircle className="text-4xl text-black" />
            </div>

            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[4px] text-gray-500">
              LUXORA / ORDER CONFIRMED
            </p>

            <h2 className="text-4xl font-semibold tracking-tight text-black">
              Thank You, {customer.name.split(" ")[0]}!
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
              Your order has been placed successfully. We appreciate your
              trust and look forward to delivering your order.
            </p>

            <div className="my-9 w-full max-w-sm border-y border-gray-200 py-6">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
                Order Total
              </p>

              <p className="mt-3 text-4xl font-bold text-black">
                ৳{total.toLocaleString("en-BD")}
              </p>

              <p className="mt-3 text-[10px] text-gray-500">
                Payment Method: Cash on Delivery
              </p>
            </div>

            <button
              onClick={onClose}
              className="bg-black px-12 py-5 text-[10px] font-semibold uppercase tracking-[2px] text-white transition hover:bg-gray-800"
            >
              Continue Shopping
            </button>

            <p className="mt-7 text-[10px] font-semibold uppercase tracking-[3px] text-gray-400">
              LUXORA — Wear Your Identity
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
