import { useState } from "react";
import { motion } from "framer-motion";
import { FiHeart, FiEye, FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../../data/products.js";

export default function ProductCard({ item }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const { addToWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const animateFly = (event) => {
    const img = event.currentTarget.closest(".group").querySelector("img");

    const cart = document.querySelector("#cart-icon");

    if (!img || !cart) return;

    const imgRect = img.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();

    const flyingImg = img.cloneNode(true);

    flyingImg.style.position = "fixed";
    flyingImg.style.left = `${imgRect.left}px`;
    flyingImg.style.top = `${imgRect.top}px`;
    flyingImg.style.width = "80px";
    flyingImg.style.height = "80px";
    flyingImg.style.objectFit = "cover";
    flyingImg.style.zIndex = "9999";
    flyingImg.style.borderRadius = "12px";
    flyingImg.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
    flyingImg.style.transition = "all 2.5s cubic-bezier(0.22, 1, 0.36, 1)";

    document.body.appendChild(flyingImg);

    requestAnimationFrame(() => {
      flyingImg.style.left = `${cartRect.left}px`;
      flyingImg.style.top = `${cartRect.top}px`;
      flyingImg.style.width = "35px";
      flyingImg.style.height = "35px";

      // ❌ remove fade too early
      flyingImg.style.opacity = "1";

      // smooth shrink only
      flyingImg.style.transform = "scale(0.7)";
    });

    setTimeout(() => {
      flyingImg.remove();
    }, 1700);
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="
        group
        bg-white
        rounded-2xl
        overflow-hidden
        border
        border-gray-200
        hover:border-[#9c7e1b]
        shadow-sm
        hover:shadow-[0_15px_40px_rgba(0,0,0,0.12)]
        transition-all
        duration-300
      "
    >
      {/* IMAGE */}
      <div
        className="relative h-[180px] md:h-[220px] overflow-hidden bg-gray-100 bg-black"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();

          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          const percentX = x / rect.width;
          const percentY = y / rect.height;

          // 🖼 IMAGE CHANGE (horizontal)
          const index = Math.min(
            item.images.length - 1,
            Math.floor(percentX * item.images.length),
          );

          setImgIndex(index);

          // 🔍 ZOOM (vertical control)
          setZoom(1 + percentY * 0.5);
        }}
        onMouseLeave={() => {
          setImgIndex(0);
          setZoom(1);
        }}
      >
        {/* image section  */}
        <Link to={`/product/${item.id}`}>
          <img
            src={item.images[imgIndex]}
            alt={item.name}
            className="w-full h-full object-cover object-center"
            style={{
              transform: `scale(${zoom})`,
              transition: "none",
            }}
          />
        </Link>

        {/* DISCOUNT */}
        <div className="absolute top-3 left-3 bg-black/90 text-white text-[10px] px-3 py-1 rounded-full">
          {item.discount}
        </div>

        {/* ACTIONS */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={() =>
              addToWishlist({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.images[0],
                brand: item.brand,
              })
            }
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow transition-all duration-200
    ${
      isInWishlist(item.id)
        ? "bg-red-500 text-white scale-110"
        : "bg-white text-gray-700 hover:bg-gray-100"
    }
  `}
          >
            <FiHeart
              className={`transition ${
                isInWishlist(item.id) ? "fill-white" : ""
              }`}
            />
          </button>

          <Link to={`/preview/${item.id}`}>
            <button className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center">
              <FiEye className="text-gray-700" />
            </button>
          </Link>
        </div>

        {/* DOTS */}
        <div className="absolute bottom-3 left-3 flex gap-1">
          {item.images.map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${
                i === imgIndex ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-2">
          {item.brand}
        </p>

        <Link to={`/product/${item.id}`}>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 mb-2">
            {item.name}
          </h3>
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-lg font-bold text-black">₹{item.price}</span>

          <span className="text-sm text-gray-400 line-through">
            ₹{item.oldPrice}
          </span>

          <span className="text-xs font-semibold text-green-600">
            {item.discount}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            const productData = {
              id: item.id,
              name: item.name,
              price: item.price,
              image: item.images[0],
              brand: item.brand,
            };

            addToCart(productData);

            animateFly(e);
          }}
          className="w-full py-3 rounded-xl bg-black text-white text-sm flex items-center justify-center gap-2 hover:bg-[#D4AF37] hover:text-black transition"
        >
          <FiShoppingBag size={16} />
          Add To Cart
        </motion.button>
      </div>
    </motion.div>
  );
}
