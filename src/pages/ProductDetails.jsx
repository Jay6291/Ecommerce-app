import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { products } from "../data/products";

import { motion } from "framer-motion";
import { FiShoppingBag, FiHeart, FiTruck, FiStar } from "react-icons/fi";
import { useCart } from "../components/context/CartContext";
import { useWishlist } from "../components/context/WishlistContext";
import { useState, useEffect } from "react";
export default function MyntraProductDetails() {
  const { id } = useParams();

  // const product = products.find((p) => p.id === Number(id));

  // ✅ FIX: main image state

  const product = products.find((p) => p.id === Number(id));

  const [mainImage, setMainImage] = useState(product?.images?.[0]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMainImage(product?.images?.[0]);
  }, [id]);

  const [selectedSize, setSelectedSize] = useState("");
  const [pinCode, setPinCode] = useState("");
  const { addToCart } = useCart();

  const { addToWishlist, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <div className="p-10 text-center font-semibold text-gray-500">
        Product Not Found
      </div>
    );
  }

  // ✅ FIX: real related products (no duplication bug)
  const relatedGrid = products.filter((p) => p.id !== product.id).slice(0, 8);

  return (
    <div className="bg-white min-h-screen font-sans text-[#282c3f]">
      {/* BREADCRUMB */}
      <div className="max-w-[1240px] mx-auto px-4 py-4 text-xs text-gray-500 tracking-wide">
        Home / Clothing / Men /{" "}
        <span className="font-semibold text-gray-800">{product.brand}</span>
      </div>

      {/* MAIN SECTION */}
      <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
        {/* LEFT: IMAGE SECTION (FIXED) */}
        <div className="lg:col-span-7 space-y-4">
          {/* MAIN IMAGE */}
          <div className="aspect-[3/4] bg-gray-50 overflow-hidden border border-gray-200 rounded-md">
            <motion.img
              key={mainImage}
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            />
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-3">
            {product.images?.map((img, i) => (
              <button
                key={i}
                onClick={() => setMainImage(img)}
                className={`w-20 h-24 overflow-hidden border rounded-md transition ${
                  mainImage === img
                    ? "border-black"
                    : "border-gray-200 opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  className="w-full h-full object-cover"
                  alt={`thumb-${i}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: DETAILS */}
        <div className="lg:col-span-5 space-y-5">
          {/* TITLE */}
          <div>
            <h1 className="text-2xl font-bold">{product.brand}</h1>
            <p className="text-lg text-gray-600">{product.name}</p>
          </div>

          {/* RATING */}
          <div className="inline-flex items-center gap-2 border px-3 py-1 rounded text-sm">
            <span className="flex items-center gap-1 font-semibold">
              {product.rating || 4.2}
              <FiStar className="text-amber-500" />
            </span>
            <div className="w-[1px] h-4 bg-gray-300" />
            <span className="text-gray-500">
              {product.reviews || 1000} Ratings
            </span>
          </div>

          {/* PRICE */}
          <div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold">₹{product.price}</span>
              <span className="line-through text-gray-400">
                ₹{product.oldPrice}
              </span>
              <span className="text-[#ff905a] font-bold">
                {product.discount}
              </span>
            </div>
            <p className="text-xs text-green-600 mt-1">
              inclusive of all taxes
            </p>
          </div>

          {/* SIZE */}
          <div>
            <p className="text-sm font-bold mb-2">SELECT SIZE</p>
            <div className="flex gap-3 flex-wrap">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 border rounded-full text-sm font-bold transition ${
                    selectedSize === size
                      ? "border-[#ff3f6c] text-[#ff3f6c] bg-pink-50"
                      : "border-gray-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-4 pt-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const productData = {
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.images?.[0],
                  brand: product.brand,
                  qty: 1,
                };

                addToCart(productData);
              }}
              className="w-full py-3 rounded-xl bg-black text-white text-sm flex items-center justify-center gap-2 hover:bg-[#D4AF37] hover:text-black transition"
            >
              <FiShoppingBag size={16} />
              Add To Cart
            </motion.button>

            <button
              onClick={() =>
                addToWishlist({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.images?.[0],
                  brand: product.brand,
                })
              }
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow transition-all duration-200 ${
                isInWishlist(product.id)
                  ? "bg-red-500 text-white scale-110"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              <FiHeart
                className={`transition ${
                  isInWishlist(product.id) ? "fill-white" : ""
                }`}
              />
            </button>
          </div>

          {/* DELIVERY */}
          <div className="space-y-2">
            <p className="flex items-center gap-2 font-bold text-sm">
              <FiTruck /> DELIVERY OPTIONS
            </p>

            <div className="flex border rounded overflow-hidden">
              <input
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter pincode"
                className="flex-1 px-3 py-2 text-sm outline-none"
              />
              <button className="px-4 text-[#ff3f6c] font-bold">Check</button>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="pt-4">
            <p className="text-sm text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="bg-gray-50 py-12 border-t">
        <div className="max-w-[1240px] mx-auto px-4">
          <h2 className="text-lg font-bold mb-6">SIMILAR PRODUCTS</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {relatedGrid.map((p) => (
              <Link
                to={`/product/${p.id}`}
                key={p.id}
                className="bg-white border rounded overflow-hidden hover:shadow-md transition block"
              >
                {/* IMAGE */}
                <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                  <img
                    src={p.images?.[0]}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    alt={p.name}
                  />
                </div>

                {/* INFO */}
                <div className="p-2">
                  <p className="text-xs font-bold truncate">{p.brand}</p>
                  <p className="text-xs text-gray-500 truncate">{p.name}</p>
                  <p className="text-sm font-bold">₹{p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
