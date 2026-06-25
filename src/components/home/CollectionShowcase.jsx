import { motion } from "framer-motion";

import jackets from "../../assets/videos/jackets.mp4";
import sweatshirt from "../../assets/videos/sweatshirt.mp4";
import denim from "../../assets/videos/denim.mp4";
import jeans from "../../assets/videos/luxaryjeans.mp4";
import skirt from "../../assets/videos/premuimskirt.mp4";
import summer from "../../assets/videos/summercollection.mp4";

const collections = [
  { id: 1, video: jackets, title: "Luxury Jackets" },
  { id: 2, video: sweatshirt, title: "Streetwear" },
  { id: 3, video: denim, title: "Designer Denim" },
  { id: 4, video: jeans, title: "Luxury Jeans" },
  { id: 5, video: skirt, title: "Premium Skirt" },
  { id: 6, video: summer, title: "Summer Collection" },
];

export default function CollectionShowcase() {
  // item 0 (Jackets) is our main center feature card
  const mainFeature = collections[0];
  // sideItems now cleanly contains indices 0 to 4 (length of 5)
  const sideItems = collections.slice(1);

  return (
    <section className="relative overflow-hidden py-32 bg-white">
      {/* Dynamic Background Organic Fluid Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 15, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-[20%] -translate-y-1/2 w-[600px] h-[550px] bg-[#E8D7FF] opacity-70 blur-[80px] rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%]"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[600px]">
        {/* LEFT SIDE: Typography Intro */}
        <div className="lg:col-span-5 max-w-xl z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-black text-neutral-900 tracking-tight leading-[1.1] mb-6"
          >
            Stand out with <br />
            <span className="text-neutral-900">Men's Essentials.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg text-neutral-600 leading-relaxed font-medium"
          >
            Make social statements with luxury jackets, designer denim, premium
            streetwear, and more. Crafted for ultimate style and unmatched
            comfort, our curated essentials give you the perfect edge to
            effortlessly capture attention wherever you go.
          </motion.p>
        </div>

        {/* RIGHT SIDE: Overlapping Collage Layout */}
        <div className="lg:col-span-7 relative w-full h-[600px] flex items-center justify-center mt-12 lg:mt-0">
          {/* 1. THE TRAILING BACKGROUND STACKS */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-multiply opacity-40">
            {[1, 2, 3, 4].map((stackIdx) => (
              <div
                key={stackIdx}
                style={{
                  transform: `translate(${stackIdx * 12}px, -${stackIdx * 12}px)`,
                  zIndex: 10 - stackIdx,
                }}
                className="absolute w-[240px] h-[360px] rounded-[32px] border border-neutral-400"
              />
            ))}
          </div>

          {/* 2. THE MAIN FEATURE CARD */}
          {mainFeature && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative w-[240px] h-[360px] bg-black rounded-[32px] shadow-[0_30px_70px_rgba(0,0,0,0.25)] overflow-hidden z-20 border-4 border-white"
            >
              <video
                src={mainFeature.video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block mb-1">
                  Featured
                </span>
                <h3 className="text-white text-lg font-bold">
                  {mainFeature.title}
                </h3>
              </div>
            </motion.div>
          )}

          {/* 3. FLOATING COMPANION ITEMS (Using fixed valid indices 0 to 3) */}

          {/* Top Left: Premium Streetwear */}
          {sideItems[0] && (
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-4 md:left-12 w-[140px] h-[160px] bg-amber-100 rounded-[24px] p-2 shadow-lg rotate-[-8deg] overflow-hidden z-30 border-2 border-white"
            >
              <video
                src={sideItems[0].video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-[18px]"
              />
              <div className="absolute bottom-2 left-3 text-[11px] font-black text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                {sideItems[0].title}
              </div>
            </motion.div>
          )}

          {/* Top Right: Designer Denim */}
          {sideItems[1] && (
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute top-4 right-4 md:right-12 w-[140px] h-[150px] bg-purple-100 rounded-[20px] p-2 shadow-lg rotate-[6deg] overflow-hidden z-30 border-2 border-white"
            >
              <video
                src={sideItems[1].video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-[14px]"
              />
              <div className="absolute bottom-2 left-3 text-[11px] font-black text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                {sideItems[1].title}
              </div>
            </motion.div>
          )}

          {/* Bottom Left: Luxury Jeans */}
          {sideItems[2] && (
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-6 left-2 md:left-8 w-[150px] h-[170px] bg-stone-100 rounded-[28px] p-2 shadow-xl rotate-[10deg] overflow-hidden z-30 border-2 border-white"
            >
              <video
                src={sideItems[2].video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-[22px]"
              />
              <div className="absolute bottom-3 left-3 text-[11px] font-black text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                {sideItems[2].title}
              </div>
            </motion.div>
          )}

          {/* Bottom Right: Summer Collection */}
          {sideItems[3] && (
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-12 right-2 md:right-6 w-[150px] h-[150px] bg-rose-100 rounded-[24px] p-2 shadow-xl rotate-[-6deg] overflow-hidden z-30 border-2 border-white"
            >
              <video
                src={sideItems[3].video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-[18px]"
              />
              <div className="absolute bottom-3 left-3 text-[11px] font-black text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                {sideItems[3].title}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
