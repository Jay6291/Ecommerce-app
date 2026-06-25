import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeart, FiEye, FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";

import { products } from "../../data/products.js";
import ProductCard from "../product/ProductCard";

export default function NewArrival() {
  return (
    <section className="bg-[#f8f8f8] py-8">
      <div className="max-w-[1700px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-black via-gray-700 to-black bg-clip-text text-transparent">
            New Arrivals
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(180px,1fr))]">
          {products.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
