import { Link } from "react-router-dom";
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiYoutube,
  FiMail,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP GRID */}
        <div className="grid lg:grid-cols-5 gap-10">
          {/* BRAND */}
          <div>
            <h2 className="font-serif text-4xl text-[#d4b08a]">LUXE</h2>

            <p className="mt-5 text-gray-400 text-sm leading-relaxed">
              Modern luxury fashion for timeless elegance. Discover curated
              collections crafted for style, comfort, and sophistication.
            </p>

            <div className="flex gap-4 mt-6 text-[#d4b08a] text-xl">
              <FiInstagram className="cursor-pointer hover:scale-110 transition" />
              <FiFacebook className="cursor-pointer hover:scale-110 transition" />
              <FiTwitter className="cursor-pointer hover:scale-110 transition" />
              <FiYoutube className="cursor-pointer hover:scale-110 transition" />
            </div>
          </div>

          {/* SHOP */}
          <div>
            <h3 className="text-white mb-4 font-semibold">Shop</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="/women" className="hover:text-[#d4b08a]">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/men" className="hover:text-[#d4b08a]">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/kids" className="hover:text-[#d4b08a]">
                  Kids
                </Link>
              </li>
              <li>
                <Link to="/accessories" className="hover:text-[#d4b08a]">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/footwear" className="hover:text-[#d4b08a]">
                  Footwear
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-white mb-4 font-semibold">Company</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#d4b08a]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#d4b08a]">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-[#d4b08a]">
                  Store Locator
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#d4b08a]">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="text-white mb-4 font-semibold">Support</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="/contact" className="hover:text-[#d4b08a]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-[#d4b08a]">
                  Shipping
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#d4b08a]">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#d4b08a]">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* ACCOUNT */}
          <div>
            <h3 className="text-white mb-4 font-semibold">Account</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="/login" className="hover:text-[#d4b08a]">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-[#d4b08a]">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#d4b08a]">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-[#d4b08a]">
                  Orders
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div className="mt-14 border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h4 className="text-lg font-semibold">Join Our Newsletter</h4>
            <p className="text-gray-400 text-sm mt-1">
              Get updates on new arrivals and exclusive offers.
            </p>
          </div>

          <div className="flex w-full md:w-auto">
            <div className="flex items-center bg-white/10 border border-white/20 rounded-full px-4 py-2 w-full md:w-80">
              <FiMail className="text-gray-300" />
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent outline-none text-sm ml-2 w-full"
              />
            </div>

            <button className="ml-3 bg-[#d4b08a] text-black px-6 rounded-full hover:scale-105 transition">
              Subscribe
            </button>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          © 2026 Luxe Fashion. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
