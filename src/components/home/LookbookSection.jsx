import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

import womens5 from "../../assets/lookbook/womens5.jfif";
import womens2 from "../../assets/lookbook/womens2.jpg";
import womens3 from "../../assets/lookbook/womens3.jpg";
import womens4 from "../../assets/lookbook/womens4.jpg"; // ✅ used in last box

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function LookbookSection() {
  return (
    <section className="bg-[#f6f3ee] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* 🔥 reduced gap to 6 */}
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          {/* LEFT COLLAGE */}
          <div className="relative h-[550px]">
            <motion.img
              initial={{ opacity: 0, scale: 1.3, rotate: -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4 }}
              animate={{ y: [0, -10, 0] }}
              className="absolute top-0 left-24 w-[300px] h-[380px] object-cover rounded-md shadow-2xl hover:scale-105 transition-all duration-500"
              src={womens5}
              alt=""
            />

            <motion.img
              initial={{ opacity: 0, x: -120, rotate: -8 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              animate={{ y: [0, -8, 0] }}
              className="absolute left-0 top-56 w-[180px] h-[220px] object-cover rounded-md shadow-xl hover:scale-105 transition-all duration-500"
              src={womens2}
              alt=""
            />

            <motion.img
              initial={{ opacity: 0, y: 100, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              animate={{ y: [0, -12, 0] }}
              className="absolute left-44 top-[290px] w-[170px] h-[140px] object-cover rounded-md shadow-xl hover:scale-105 transition-all duration-500"
              src={womens3}
              alt=""
            />

            {/* 🔥 LAST BOX WITH IMAGE ADDED */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute left-20 bottom-0 w-[130px] h-[160px] rounded-md shadow-xl overflow-hidden"
            >
              <img
                src={womens4}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Decorative SVG */}
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 8 }}
              className="absolute right-8 bottom-10 text-5xl text-purple-300"
            >
              ↝
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.p
              variants={fadeUp}
              className="uppercase tracking-[0.3em] text-xs text-[#9f7c5a]"
            >
              Luxury Heritage
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-5xl lg:text-6xl font-serif leading-[1.1] text-[#2b221d]"
            >
              Timeless Elegance.
              <br />
              Crafted For
              <br />
              Modern Icons.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-8 text-[#5d534b] leading-relaxed text-lg max-w-xl"
            >
              Discover a curated world of refined silhouettes, premium
              craftsmanship and enduring style.
            </motion.p>

            <motion.div variants={fadeUp} className="flex gap-12 mt-10">
              <div>
                <h3 className="text-3xl font-light text-[#9f7c5a]">500+</h3>
                <p className="text-sm text-gray-500">Premium Pieces</p>
              </div>

              <div>
                <h3 className="text-3xl font-light text-[#9f7c5a]">120+</h3>
                <p className="text-sm text-gray-500">Designers</p>
              </div>

              <div>
                <h3 className="text-3xl font-light text-[#9f7c5a]">50K+</h3>
                <p className="text-sm text-gray-500">Happy Clients</p>
              </div>
            </motion.div>

            <motion.button
              variants={fadeUp}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="mt-12 flex items-center gap-3 px-8 py-4 rounded-full bg-black text-white shadow-xl"
            >
              Discover Collection
              <FiArrowRight />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
