import React from "react";
import { useCart } from "../components/context/CartContext";
import { FiTrash2, FiEdit2, FiArrowRight, FiCheck } from "react-icons/fi";
import Navbar from "../components/layout/Navbar";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQty } = useCart();

  // Calculation Logic
  const subTotal = cartItems.reduce(
    (acc, item) => acc + Number(item.price) * Number(item.qty),
    0,
  );
  const discount = Math.round(subTotal * 0.15); // Example calculation
  const tax = 0.0;
  const finalTotal = subTotal - discount + tax;

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#1A1A1A] font-sans antialiased">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* STEP PROGRESS INDICATOR */}
        <div className="flex items-center gap-4 mb-12 text-sm font-medium text-gray-400">
          <span className="text-gray-900 font-semibold flex items-center gap-1">
            1. Cart
          </span>
          <div className="w-12 h-[1px] bg-gray-300" />
          <span>2. Checkout</span>
          <div className="w-12 h-[1px] bg-gray-300" />
          <span>3. Payment</span>
        </div>

        <h1 className="text-4xl font-serif font-normal mb-10 text-gray-900">
          Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-16 items-start">
          {/* LEFT: CART ITEMS */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm"
              >
                <h2 className="text-2xl font-serif text-gray-800 mb-2">
                  Your Cart is Empty
                </h2>
                <p className="text-gray-400 text-sm mb-8">
                  Discover our premium collections to fill it up.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all shadow-sm"
                >
                  Continue Shopping <FiArrowRight />
                </Link>
              </motion.div>
            ) : (
              <div className="divide-y divide-gray-100">
                <AnimatePresence mode="popLayout">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                      className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-6 justify-between"
                    >
                      {/* Product Image & Details */}
                      <div className="flex gap-6">
                        <div className="w-28 h-36 rounded-2xl overflow-hidden bg-[#F5F5F3] flex-shrink-0 border border-gray-100">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover mix-blend-multiply"
                          />
                        </div>

                        <div className="flex flex-col justify-between py-1">
                          <div>
                            <h2 className="text-lg font-medium text-gray-900 tracking-tight">
                              {item.name}
                            </h2>
                            <p className="text-xs text-gray-400 mt-1">
                              Button-Down Collar & Placket
                            </p>
                            <p className="text-xs text-gray-500 mt-2 font-medium">
                              Size{" "}
                              <span className="text-gray-900 font-semibold">
                                {item.size || "XL"}
                              </span>
                              <span className="mx-2 text-gray-300">/</span>
                              Color{" "}
                              <span className="text-gray-900 font-semibold">
                                {item.color || "Maroon"}
                              </span>
                            </p>
                          </div>

                          {/* Quantity Selector */}
                          <div className="flex items-center border border-gray-200 rounded-full w-fit bg-white p-1 mt-4 sm:mt-0 shadow-sm">
                            <button
                              onClick={() => updateQty(item.id, "dec")}
                              className="w-7 h-7 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 active:scale-95 transition"
                            >
                              -
                            </button>
                            <span className="px-3 text-xs font-semibold text-gray-800 min-w-[20px] text-center">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, "inc")}
                              className="w-7 h-7 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 active:scale-95 transition"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Pricing & Actions */}
                      <div className="flex sm:flex-col justify-between items-end py-1">
                        <div className="text-right">
                          <span className="text-xl font-semibold text-gray-900">
                            ${item.price}
                          </span>
                          {item.oldPrice && (
                            <span className="block text-xs text-gray-400 line-through mt-0.5">
                              ${item.oldPrice}
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50/50 rounded-full transition-all duration-200"
                            title="Remove item"
                          >
                            <FiTrash2 size={16} />
                          </button>
                          <button
                            className="p-2.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-all duration-200"
                            title="Edit options"
                          >
                            <FiEdit2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* RIGHT: PREMIUM ORDER SUMMARY */}
          <div className="lg:sticky top-28">
            <div className="bg-[#F9F6F0] rounded-3xl p-8 border border-[#EFEBE4]">
              <h2 className="text-xl font-medium tracking-tight mb-6 text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Sub Total</span>
                  <span className="font-medium text-gray-900">
                    ${subTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span className="font-medium">-${discount.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-medium text-gray-900">
                    ${tax.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Shipping</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-100">
                    Free
                  </span>
                </div>

                <div className="w-full h-[1px] bg-gray-200/60 my-2" />

                <div className="flex justify-between items-baseline pt-2">
                  <span className="text-base font-medium text-gray-900">
                    Total
                  </span>
                  <span className="text-2xl font-semibold text-gray-900">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* CHECKOUT CTA */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full mt-8 bg-[#1A1A1A] text-white py-4 rounded-2xl font-medium text-sm tracking-wide hover:bg-gray-800 transition shadow-sm flex items-center justify-center gap-2"
              >
                Proceed to Checkout
              </motion.button>

              <p className="text-[11px] text-gray-400 text-center mt-4 tracking-wide">
                Estimated Delivery by{" "}
                <span className="font-medium text-gray-600">
                  25 April, 2022
                </span>
              </p>

              {/* PREMIUM COUPON SECTION */}
              <div className="mt-8 pt-6 border-t border-gray-200/60">
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                  Have a Coupon?
                </label>
                <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-gray-200 shadow-sm">
                  <input
                    type="text"
                    placeholder="Coupon Code"
                    className="bg-transparent text-sm px-3 py-1.5 w-full focus:outline-none placeholder-gray-300"
                  />
                  <button className="bg-transparent text-[#1A1A1A] hover:text-amber-800 text-sm font-semibold px-4 py-1.5 transition">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
