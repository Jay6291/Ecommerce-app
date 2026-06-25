import { useNavigate } from "react-router-dom";

import zara from "../../assets/brands/zara.jpeg";
import gucci from "../../assets/brands/Gucci.webp";
import prada from "../../assets/brands/parada.jpg";
import calvin from "../../assets/brands/calvin.jfif";
import versace from "../../assets/brands/versace.webp";
import hm from "../../assets/brands/h&m.webp";

const brands = [
  { name: "ZARA", image: zara, path: "/brand/zara" },
  { name: "GUCCI", image: gucci, path: "/brand/gucci" },
  { name: "PRADA", image: prada, path: "/brand/prada" },
  { name: "CALVIN KLEIN", image: calvin, path: "/brand/calvin" },
  { name: "VERSACE", image: versace, path: "/brand/versace" },
  { name: "H&M", image: hm, path: "/brand/hm" },
];

export default function BrandMarquee() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#f7f4ef] py-6 border-y border-[#e8ddd1] overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold text-[#2c2622] mt-2">
          Explore Luxury Brands
        </h2>
      </div>

      {/* MARQUEE WRAPPER */}
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-marquee gap-16 px-10">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              onClick={() => navigate(brand.path)}
              className="flex flex-col items-center cursor-pointer group"
            >
              {/* BIG CIRCLE IMAGE */}
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#e8ddd1] shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* NAME */}
              <p className="mt-3 text-sm tracking-widest text-[#5c5148] group-hover:text-black transition">
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ANIMATION STYLE */}
      <style>
        {`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .animate-marquee {
            animation: marquee 18s linear infinite;
          }

          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>
    </section>
  );
}
