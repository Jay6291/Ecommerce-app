import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";

export default function FilterSidebar({
  isMobile = false,
  isOpen = false,
  onClose = () => {},
}) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [price, setPrice] = useState(2500);

  const content = (
    <>
      {/* Header */}
      <div className="flex items-center justify-between border-b px-5 py-4 bg-white sticky top-0 z-10">
        <h3 className="font-bold text-lg text-black">FILTERS</h3>

        {isMobile && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full text-black"
          >
            <FiX size={18} />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <Section title="Categories">
          {[
            "T-Shirts",
            "Shirts",
            "Jeans",
            "Trousers",
            "Shorts",
            "Jackets",
            "Blazers",
            "Accessories",
          ].map((item) => (
            <CheckItem key={item} id={`cat-${item}`} label={item} />
          ))}
        </Section>

        <Section title="Price Range">
          <input
            type="range"
            min="299"
            max="4999"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />

          <div className="flex justify-between text-sm mt-2 text-gray-700 font-medium">
            <span>₹299</span>
            <span>₹{price}</span>
          </div>
        </Section>

        <Section title="Size">
          <div className="flex flex-wrap gap-2">
            {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-2 border text-sm rounded font-medium transition
                ${
                  selectedSize === size
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-800 border-gray-300 hover:border-black"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Colors">
          <div className="flex gap-3 flex-wrap">
            {[
              "#000000",
              "#ffffff",
              "#2563eb",
              "#16a34a",
              "#dc2626",
              "#6b7280",
              "#92400e",
            ].map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                style={{ backgroundColor: color }}
                className={`w-7 h-7 rounded-full border transition
                ${
                  selectedColor === color
                    ? "ring-2 ring-offset-2 ring-black"
                    : "border-gray-300 shadow-sm"
                }`}
              />
            ))}
          </div>
        </Section>

        <Section title="Brands">
          {[
            "Roadster",
            "HRX",
            "Jack & Jones",
            "Dennis Lingo",
            "H&M",
            "Zara",
          ].map((brand) => (
            <CheckItem key={brand} id={`brand-${brand}`} label={brand} />
          ))}
        </Section>
      </div>

      {/* Footer */}
      <div className="border-t p-4 bg-white sticky bottom-0 z-10">
        <button className="w-full bg-black text-white py-3 rounded-md font-medium hover:bg-gray-900 transition shadow-sm">
          APPLY FILTERS
        </button>
      </div>
    </>
  );

  /* MOBILE DRAWER */
  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />

            <motion.div
              initial={{ x: -400 }}
              animate={{ x: 0 }}
              exit={{ x: -400 }}
              transition={{ duration: 0.25 }}
              className="fixed left-0 top-0 h-full w-[320px] bg-white z-50 flex flex-col shadow-xl"
            >
              <aside className="bg-white border rounded-lg sticky top-24 w-full shadow-sm">
                {content}
              </aside>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }

  /* DESKTOP SIDEBAR */
  return (
    <aside className="bg-white border rounded-lg sticky top-24 max-h-[calc(100vh-120px)] flex flex-col w-full shadow-sm overflow-hidden">
      {content}
    </aside>
  );
}

/* ---------------- Components ---------------- */

function Section({ title, children }) {
  return (
    <div className="mb-6 pb-6 border-b last:border-b-0 last:mb-2 last:pb-0">
      <h4 className="text-xs font-bold uppercase text-gray-900 mb-4 tracking-wider">
        {title}
      </h4>
      {children}
    </div>
  );
}

function CheckItem({ label, id }) {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-3 mb-2.5 text-sm font-medium text-gray-700 cursor-pointer select-none hover:text-black transition"
    >
      <input
        id={id}
        type="checkbox"
        className="w-4 h-4 rounded accent-black text-black border-gray-300 focus:ring-black cursor-pointer"
      />
      <span>{label}</span>
    </label>
  );
}
