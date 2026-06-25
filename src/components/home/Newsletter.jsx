import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section
      className="
      py-32
      bg-gradient-to-r
      from-[#8f6b3d]
      via-[#b8864d]
      to-[#d4b08a]
    "
    >
      <div className="max-w-4xl mx-auto text-center px-8">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="
            text-5xl
            md:text-6xl
            text-white
            font-serif
          "
        >
          Join The Luxury Club
        </motion.h2>

        <p className="mt-6 text-white/90">
          Receive exclusive collections, offers and luxury fashion updates.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mt-10">
          <input
            type="email"
            placeholder="Enter your email"
            className="
              flex-1
              px-6
              py-4
              bg-white
              outline-none
            "
          />

          <button
            className="
              bg-black
              text-white
              px-8
              py-4
            "
          >
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}
