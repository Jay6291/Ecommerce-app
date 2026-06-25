import Navbar from "../layout/Navbar";

import Footer from "../layout/Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* TOP NAVBAR */}
      <Navbar />

      {/* PAGE CONTENT */}
      <main className="flex-1 pt-[70px]">{children}</main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
