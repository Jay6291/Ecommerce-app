import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    title: "Oversized Hoodie",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1520975958225-8b5a7c5a0f2b?w=500",
  },
  {
    id: 2,
    title: "Streetwear Jacket",
    price: "₹2,999",
    image: "https://images.unsplash.com/photo-1520975682031-a3b3a1c6c6c0?w=500",
  },
  {
    id: 3,
    title: "Casual Sneakers",
    price: "₹3,499",
    image: "https://images.unsplash.com/photo-1528701800489-20be3c3ea3f3?w=500",
  },
  {
    id: 4,
    title: "Denim Shirt",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1520975869018-5b1b2c6f0a01?w=500",
  },
  {
    id: 5,
    title: "Minimal Watch",
    price: "₹4,999",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 6,
    title: "Summer T-Shirt",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1520975928310-0c0f6b5d1a3a?w=500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function TrendingCollection() {
  return (
    <div className="w-full px-4 md:px-10 py-10 bg-white">
      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold">
          Trending Collection
        </h2>
        <p className="text-gray-500 text-sm">
          Fresh styles people are loving right now
        </p>
      </div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="
          grid 
          grid-cols-2 
          sm:grid-cols-3 
          md:grid-cols-4 
          lg:grid-cols-6 
          gap-3
        "
      >
        {products.map((item) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
            className="
              bg-white 
              rounded-lg 
              shadow-sm 
              border 
              overflow-hidden
              cursor-pointer
              transition-all
            "
          >
            {/* Image */}
            <div className="h-28 md:h-32 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-2">
              <h3 className="text-xs md:text-sm font-medium truncate">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500">{item.price}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
