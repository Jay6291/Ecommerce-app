import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Sophia Williams",
    role: "Fashion Influencer",
    text: "Exceptional quality and premium craftsmanship. Every piece feels truly luxurious.",
  },
  {
    name: "Emma Johnson",
    role: "Designer",
    text: "The attention to detail is unmatched. My favorite luxury fashion destination.",
  },
  {
    name: "Olivia Brown",
    role: "Entrepreneur",
    text: "Elegant collections with world-class customer experience.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8 },
  },
};

export default function Testimonials() {
  return (
    <section className="bg-[#f4efe8] py-16">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={container}
        className="max-w-7xl mx-auto px-6"
      >
        {/* HEADER (compact) */}
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.4em] text-[#b8864d] text-xs">
            Testimonials
          </p>

          <h2 className="font-serif text-4xl text-[#2d1f15] mt-2">
            What Clients Say
          </h2>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className="relative bg-white p-7 rounded-2xl shadow-md overflow-hidden"
            >
              {/* glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#b8864d]/10 to-transparent opacity-0 hover:opacity-100 transition" />

              {/* stars */}
              <div className="flex gap-1 text-[#b8864d]">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} />
                ))}
              </div>

              {/* text */}
              <p className="mt-5 text-[#5a4b40] leading-relaxed text-sm">
                "{item.text}"
              </p>

              {/* user */}
              <div className="mt-6">
                <h4 className="font-semibold text-[#2d1f15]">{item.name}</h4>
                <p className="text-xs text-[#8b7355]">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
