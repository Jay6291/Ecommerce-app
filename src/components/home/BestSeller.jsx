import { motion } from "framer-motion";
import { FiHeart, FiEye, FiShoppingBag } from "react-icons/fi";

const bestSellers = [
  {
    id: 1,
    name: "Luxury Wool Coat",
    price: "$249",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200",
  },
  {
    id: 2,
    name: "Premium Black Blazer",
    price: "$199",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
  },
  {
    id: 3,
    name: "Cashmere Knitwear",
    price: "$159",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200",
  },
  {
    id: 4,
    name: "Luxury Silk Shirt",
    price: "$129",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200",
  },
];

export default function BestSeller() {
  return (
    <section className="bg-[#0f0b08] py-32">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.4em] text-[#d4b08a] text-sm">
            Best Sellers
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-serif text-white">
            Customer Favorites
          </h2>

          <p className="mt-6 text-[#cdb8a1] max-w-2xl mx-auto">
            Discover our most loved luxury fashion pieces, chosen by thousands
            of premium customers.
          </p>
        </motion.div>

        {/* Products */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">
          {bestSellers.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
              }}
              whileHover={{ y: -10 }}
              className="
                group
                bg-[#1a120c]
                border
                border-[#2d2116]
                overflow-hidden
              "
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="
                    h-[420px]
                    w-full
                    object-cover
                    transition
                    duration-700
                    group-hover:scale-110
                  "
                />

                {/* Bestseller Badge */}
                <span
                  className="
                    absolute
                    top-4
                    left-4
                    bg-[#b8864d]
                    px-4
                    py-2
                    text-xs
                    uppercase
                    tracking-widest
                    text-white
                  "
                >
                  Bestseller
                </span>

                {/* Icons */}
                <div
                  className="
                    absolute
                    top-4
                    right-4
                    flex
                    flex-col
                    gap-3
                    opacity-0
                    translate-x-10
                    transition-all
                    duration-500
                    group-hover:opacity-100
                    group-hover:translate-x-0
                  "
                >
                  <button
                    className="
                      h-10
                      w-10
                      rounded-full
                      bg-black/70
                      flex
                      items-center
                      justify-center
                      text-white
                    "
                  >
                    <FiHeart />
                  </button>

                  <button
                    className="
                      h-10
                      w-10
                      rounded-full
                      bg-black/70
                      flex
                      items-center
                      justify-center
                      text-white
                    "
                  >
                    <FiEye />
                  </button>
                </div>

                {/* Overlay */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-black/20
                    opacity-0
                    transition
                    duration-500
                    group-hover:opacity-100
                  "
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-white text-xl font-medium">{item.name}</h3>

                <p className="mt-3 text-[#d4b08a] text-lg">{item.price}</p>

                <button
                  className="
                    mt-6
                    w-full
                    bg-[#b8864d]
                    py-3
                    text-white
                    flex
                    items-center
                    justify-center
                    gap-3
                    hover:bg-[#d4b08a]
                    transition
                  "
                >
                  <FiShoppingBag />
                  Add To Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <button
            className="
              border
              border-[#b8864d]
              px-10
              py-4
              text-[#d4b08a]
              uppercase
              tracking-[0.2em]
              hover:bg-[#b8864d]
              hover:text-white
              transition
            "
          >
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
}
