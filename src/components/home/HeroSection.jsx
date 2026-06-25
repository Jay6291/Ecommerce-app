import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

// Images Imports
import summer from "../../assets/banner/summer.png";
import winter from "../../assets/banner/winter.png";
import lhenga from "../../assets/banner/lehnga.png";
import sherwani from "../../assets/banner/sherwani.png";
import sari from "../../assets/banner/sari.png";

const slides = [
  {
    image: sari,
    badge: "NEW ARRIVALS",
    title: "Elegant",
    highlight: "Designer Sarees",
    desc: "Discover handcrafted sarees inspired by timeless Indian traditions.",
  },
  {
    image: summer,
    badge: "SUMMER COLLECTION",
    title: "Summer Elegence",
    highlight: "Lightweight & Luxurious",
    desc: "Embrace the warmth of the season with our curated summer collection.",
  },
  {
    image: lhenga,
    badge: "TRENDING NOW",
    title: "Premium",
    highlight: "Ethnic Wear",
    desc: "Modern ethnic fashion crafted for festive occasions.",
  },
  {
    image: winter,
    badge: "WINTER COLLECTION",
    title: "Winter Comfort",
    highlight: "Premium Knits",
    desc: "Upgrade your cold-weather wardrobe with our premium winter essentials",
  },
  {
    image: sherwani,
    badge: "WEDDING SPECIAL",
    title: "Luxury",
    highlight: "Sherwani Collection",
    desc: "Designer sherwanis crafted for grand celebrations.",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    /* CHANGES MADE:
      1. Changed background to custom color bg-[#CBD6DA]
      2. Removed unnecessary margins (mt-0, pt-0 ensured)
      3. Added 'pt-28 lg:pt-[120px]' padding taaki text fixed navbar ke peche na chupe, 
         lekin background seamless touch karega upar tak.
    */
    <section className="relative w-full h-[500px] md:h-[550px] overflow-hidden bg-[#CBD6DA] pt-28 lg:pt-[120px] font-['Cormorant_Garamond']">
      {/* IMAGE SLIDER */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={slides[current].image}
            alt="hero"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
      </div>

      {/* LIGHT OVERLAY FOR SOFT READABILITY (Adjusted for light background) */}
      <div className="absolute inset-0 bg-white/10 mix-blend-overlay" />

      {/* CONTENT (Text colors tweaked to dark gray/black for contrast on #CBD6DA) */}
      <div className="relative z-10 h-full flex items-center px-6 md:px-16 lg:px-24 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="max-w-3xl"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
              exit: {},
            }}
          >
            {/* BADGE */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -50 },
                show: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: -30 },
              }}
              transition={{ duration: 0.5 }}
              className="inline-flex px-4 py-1 bg-black text-white rounded-full font-semibold shadow-sm text-xs tracking-wider uppercase"
            >
              {slides[current].badge}
            </motion.div>

            {/* TITLE */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, x: -60 },
                show: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: -40 },
              }}
              transition={{ duration: 0.6 }}
              className="mt-3 text-gray-950 text-5xl md:text-7xl font-medium tracking-wide italic"
            >
              {slides[current].title}
            </motion.h1>

            {/* HIGHLIGHT */}
            <motion.h2
              variants={{
                hidden: { opacity: 0, x: 60 },
                show: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: 40 },
              }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neutral-900 via-neutral-800 to-amber-900 bg-clip-text text-transparent mt-1 tracking-wide"
            >
              {slides[current].highlight}
            </motion.h2>

            {/* DESCRIPTION */}
            <motion.p
              variants={{
                hidden: { opacity: 0, x: 40 },
                show: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: 30 },
              }}
              transition={{ duration: 0.5 }}
              className="mt-3 text-gray-800 text-lg md:text-xl max-w-xl font-normal leading-relaxed tracking-wide"
            >
              {slides[current].desc}
            </motion.p>

            {/* BUTTON */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: 20 },
              }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              <button className="px-6 py-3 bg-black text-white font-medium rounded-md flex items-center gap-2 hover:bg-gray-900 transition-all tracking-wider text-sm shadow-md">
                Shop Now <FiArrowRight />
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
