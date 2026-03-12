"use client";

import Link from "next/link";
import CartIcon from "./CartIcons";

export default function Header() {
  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          <Link href="/">MyShop</Link>
        </h1>

        {/* Navigation */}
        <nav className="flex gap-6 text-lg">
          <Link
            href="/"
            className="hover:text-yellow-400 transition"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="hover:text-yellow-400 transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="hover:text-yellow-400 transition"
          >
            Contact
          </Link>
        </nav>

        {/* Cart */}
        <CartIcon />
      </div>
    </header>
  );
}
