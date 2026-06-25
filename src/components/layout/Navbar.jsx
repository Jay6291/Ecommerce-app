import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { motion, AnimatePresence } from "framer-motion";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
  FiChevronDown,
} from "react-icons/fi";

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const location = useLocation();
  const { cartCount } = useCart();
  const isActive = location.pathname === "/cart";
  const { wishlistItems } = useWishlist();

  const menus = {
    HOME: {}, // Added Home here to align precisely like the image structure
    WOMEN: {
      Western: ["Dresses", "Tops", "Jeans"],
      Ethnic: ["Kurtis", "Sarees"],
    },
    MEN: {
      Topwear: ["T-Shirts", "Casual Shirts", "Formal Shirts", "Jackets"],
      Bottomwear: ["Jeans", "Trousers", "Shorts"],
    },
    KIDS: {
      Boys: ["T-Shirts", "Shirts", "Jeans"],
      Girls: ["Dresses", "Frocks"],
    },
    ACCESSORIES: {
      Bags: ["Backpacks", "Handbags"],
      Watches: ["Smartwatches", "Classic"],
    },
  };

  const slugify = (text) =>
    text.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");

  useEffect(() => {
    setMobileOpen(false);
    setMobileDropdown(null);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* TWO-ROW FIXED HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 font-['Inter'] shadow-sm">
        {/* ROW 1: LOGO, SEARCH, UTILITIES */}
        <div className="max-w-7xl mx-auto h-16 px-4 md:px-8 flex items-center justify-between gap-4">
          {/* MOBILE MENU TOGGLE BUTTON */}
          <button
            className="lg:hidden text-gray-800 p-1 hover:bg-gray-100 rounded-md transition"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Menu"
          >
            <FiMenu size={24} />
          </button>

          {/* LOGO (IMAGE LOOK: SCRIPT FONT style) */}
          <Link
            to="/"
            className="text-3xl md:text-4xl font-['Great_Vibes',cursive] font-medium text-black select-none capitalize"
          >
            Clothing
          </Link>

          {/* DESKTOP SEARCH BAR (Exact Image Style) */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div className="flex items-center w-full bg-gray-50 border border-gray-300 rounded-md overflow-hidden">
              <input
                type="text"
                placeholder="Search Brand, Product"
                className="bg-transparent text-black text-sm px-4 py-2 w-full outline-none placeholder:text-gray-400"
              />
              <button className="bg-[#2b2b2b] text-white px-6 py-2 text-sm font-normal hover:bg-black transition-colors shrink-0">
                Search
              </button>
            </div>
          </div>

          {/* ACTION BUTTON UTILITIES */}
          <div className="flex items-center gap-4 md:gap-6 text-gray-700 text-sm">
            {/* WISHLIST */}
            <Link
              to="/wishlist"
              className="flex items-center hover:text-black transition relative p-1"
            >
              <FiHeart size={21} />
              {wishlistItems?.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* BAG / CART */}
            <Link
              to="/cart"
              className={`flex items-center relative p-1 transition ${isActive ? "text-black" : "hover:text-black"}`}
            >
              <FiShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-black text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* PROFILE DIRECT MENU */}
            <div
              className="relative"
              onMouseEnter={() => setProfileOpen(true)}
              onMouseLeave={() => setProfileOpen(false)}
            >
              <div className="flex items-center cursor-pointer hover:text-black p-1">
                <FiUser size={21} />
              </div>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full pt-2 z-50 w-56"
                  >
                    <div className="bg-white rounded-md shadow-xl border border-gray-100 overflow-hidden text-black text-sm">
                      <div className="p-3 bg-gray-50 border-b">
                        <p className="font-semibold text-gray-800">Welcome</p>
                        <p className="text-xs text-gray-400 truncate">
                          user@gmail.com
                        </p>
                      </div>
                      <div className="py-1">
                        <Link
                          to="/profile"
                          className="px-4 py-2 hover:bg-gray-50 block transition text-gray-600 hover:text-black"
                        >
                          My Profile
                        </Link>
                        <Link
                          to="/profile/orders"
                          className="px-4 py-2 hover:bg-gray-50 block transition text-gray-600 hover:text-black"
                        >
                          Orders
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ROW 2: CENTERED NAVIGATION LINKS */}
        <nav className="hidden lg:block border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto flex justify-center items-center gap-8 h-11">
            {Object.keys(menus).map((menu) => (
              <div
                key={menu}
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveMenu(menu)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  to={menu === "HOME" ? "/" : `/${menu.toLowerCase()}`}
                  className={`text-sm tracking-wide font-normal transition-colors capitalize px-2 h-full flex items-center border-b-2 border-transparent ${
                    activeMenu === menu ||
                    (menu === "HOME" && location.pathname === "/")
                      ? "text-black border-black"
                      : "text-gray-400 hover:text-black"
                  }`}
                >
                  {menu.toLowerCase()}
                </Link>

                {/* PREMIUM MEGA DROPDOWN (Strictly for links with Subcategories) */}
                {activeMenu === menu && Object.keys(menus[menu]).length > 0 && (
                  <div className="absolute top-11 left-1/2 -translate-x-1/2 pt-0 z-50">
                    <div className="bg-white shadow-xl p-6 flex gap-12 min-w-[500px] border border-gray-200 rounded-b-md">
                      {Object.keys(menus[menu]).map((section) => (
                        <div key={section} className="flex-1 min-w-[120px]">
                          <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-3 pb-1 border-b border-gray-100">
                            {section}
                          </h3>
                          <div className="space-y-2">
                            {menus[menu][section].map((item) => (
                              <Link
                                key={item}
                                to={`/${menu.toLowerCase()}/${slugify(item)}`}
                                className="text-xs text-gray-500 hover:text-black block transition normal-case font-medium"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      </header>

      {/* MOBILE DRAWER LAYOUT */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden font-['Inter']">
            {/* Mask Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />

            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="relative w-full max-w-xs bg-white h-full flex flex-col z-10 shadow-2xl"
            >
              <div className="flex justify-between items-center px-5 py-4 border-b">
                <span className="font-['Great_Vibes',cursive] text-3xl font-medium">
                  Clothing
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-500 p-1"
                >
                  <FiX size={22} />
                </button>
              </div>

              {/* Integrated Search for mobile */}
              <div className="px-4 py-3 bg-gray-50 border-b">
                <div className="flex items-center w-full bg-white border border-gray-300 rounded px-2 py-1.5">
                  <FiSearch className="text-gray-400 mr-2" size={16} />
                  <input
                    type="text"
                    placeholder="Search Brand, Product"
                    className="bg-transparent text-sm w-full outline-none text-black"
                  />
                </div>
              </div>

              {/* Mobile links list */}
              <div className="flex-1 overflow-y-auto px-4 py-3 divide-y divide-gray-100">
                {Object.keys(menus).map((menu) => {
                  const hasSub = Object.keys(menus[menu]).length > 0;
                  const isOpen = mobileDropdown === menu;

                  return (
                    <div key={menu} className="py-2.5">
                      <div
                        className="flex justify-between items-center text-sm font-medium text-gray-800 capitalize cursor-pointer"
                        onClick={() =>
                          hasSub
                            ? setMobileDropdown(isOpen ? null : menu)
                            : setMobileOpen(false)
                        }
                      >
                        {hasSub ? (
                          <span>{menu.toLowerCase()}</span>
                        ) : (
                          <Link to="/" className="w-full">
                            {menu.toLowerCase()}
                          </Link>
                        )}
                        {hasSub && (
                          <FiChevronDown
                            size={16}
                            className={`transform transition-transform ${isOpen ? "rotate-180 text-black" : "text-gray-400"}`}
                          />
                        )}
                      </div>

                      {/* Accordion mega block structure for mobile */}
                      {hasSub && isOpen && (
                        <div className="mt-2 pl-3 pr-2 py-2 bg-gray-50 rounded space-y-3 border border-gray-100">
                          {Object.keys(menus[menu]).map((section) => (
                            <div key={section}>
                              <p className="text-[11px] font-bold uppercase text-gray-400 tracking-wider mb-1">
                                {section}
                              </p>
                              <div className="space-y-1.5 pl-1">
                                {menus[menu][section].map((item) => (
                                  <Link
                                    key={item}
                                    to={`/${menu.toLowerCase()}/${slugify(item)}`}
                                    className="text-xs text-gray-600 block py-0.5 hover:text-black"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {item}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
