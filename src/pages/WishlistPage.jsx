import { useWishlist } from "../components/context/WishlistContext";
import { FiTrash2, FiShoppingBag } from "react-icons/fi";
import Navbar from "../components/layout/Navbar";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <div className="bg-[#f6f6f6] min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            ❤️ My Wishlist
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            {wishlistItems.length} item(s) saved for later
          </p>
        </div>

        {/* EMPTY STATE */}
        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-14 text-center shadow-sm"
          >
            <FiShoppingBag className="mx-auto text-5xl text-gray-300 mb-4" />

            <h2 className="text-xl font-semibold text-gray-800">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Save items you love for later
            </p>

            <Link
              to="/"
              className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Explore Products
            </Link>
          </motion.div>
        ) : (
          /* GRID */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {wishlistItems.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.03 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition relative group"
              >
                {/* IMAGE */}
                <div className="relative h-52 bg-gray-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />

                  {/* REMOVE BUTTON */}
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-2 right-2 bg-white text-red-500 p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>

                {/* DETAILS */}
                <div className="p-3">
                  <p className="text-[10px] uppercase text-gray-400">
                    {item.brand}
                  </p>

                  <h2 className="text-sm font-semibold text-gray-900 line-clamp-1">
                    {item.name}
                  </h2>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-bold text-black">₹{item.price}</span>
                    <span className="text-xs text-gray-400 line-through">
                      ₹{item.price + 500}
                    </span>
                  </div>

                  {/* ACTION */}
                  <Link
                    to={`/product/${item.id}`}
                    className="block mt-3 text-center bg-black text-white py-2 rounded-lg text-sm hover:bg-gray-800 transition"
                  >
                    View Product
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
