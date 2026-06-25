import { useState } from "react";
import FilterSidebar from "../components/sidebar/FilterSidebar";
import { products } from "../data/products";
import ProductCard from "../components/product/ProductCard";

export default function MensPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen pb-12 text-black">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-500">
        Home / Men
      </div>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl border p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-black">
              MEN
            </h1>
            <p className="text-gray-500 mt-3 max-w-md">
              Explore the latest collection of men's clothing, footwear and
              accessories.
            </p>

            <button className="mt-5 px-6 py-3 bg-black text-white rounded-md font-medium hover:bg-gray-800 transition">
              Shop Now
            </button>
          </div>

          <div className="w-full md:w-[400px] h-[250px] overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900"
              alt="men collection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Top Bar */}
        <div className="bg-white border rounded-lg p-4 flex justify-between items-center mb-6 shadow-sm">
          <div className="font-semibold text-gray-800">1203 Products</div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden border px-4 py-2 rounded-md bg-white text-sm font-medium hover:bg-gray-50 transition"
            >
              Filters
            </button>

            <select className="border rounded-md px-3 py-2 text-sm bg-white text-gray-800 focus:outline-none focus:border-black cursor-pointer">
              <option>Popularity</option>
              <option>Newest First</option>
              <option>Price Low to High</option>
              <option>Price High to Low</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Chip label="Zara" />
          <Chip label="Black" />
          <Chip label="Under ₹999" />
        </div>

        {/* Layout Container */}
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* FILTER SIDEBAR (Desktop) */}
          <div className="hidden lg:block lg:col-span-3 sticky top-28">
            <FilterSidebar />
          </div>

          {/* PRODUCTS CONTAINER */}
          <div className="col-span-12 lg:col-span-9">
            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
              {products.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE FILTER DRAWER */}
      <FilterSidebar
        isMobile
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </div>
  );
}

/* ---------------- CHIP ---------------- */

function Chip({ label }) {
  return (
    <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-700 shadow-sm">
      {label}
    </span>
  );
}
