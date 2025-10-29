// app/layout.js
import "./globals.css";
import { CartProvider } from "@/src/context/cartContext";
import { AddressProvider } from "@/src/context/addressContext";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import Home from "./Home.js"

export const metadata = {
  title: "Just Order",
  description: "E-commerce web app built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <CartProvider>
          <AddressProvider>
            <Navbar />
            <Home />
            <Footer />
          </AddressProvider>
        </CartProvider>
      </body>
    </html>
  );
}
