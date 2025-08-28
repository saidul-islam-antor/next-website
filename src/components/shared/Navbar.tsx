"use client";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Add Product", href: "/addProduct" },
  ];

  // Dark mode effect
  useEffect(() => {
    document.documentElement.classList.remove(theme === "light" ? "dark" : "light");
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-gray-800 dark:text-white">
            MyShop
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex flex-1 justify-center items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Section: Theme Toggle + Login/Logout */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Desktop Login/Logout */}
            <div className="hidden md:flex items-center gap-3">
              {session ? (
                <>
                  <span className="text-gray-700 dark:text-gray-300">
                    {session.user?.name}
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => signIn("google")}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                >
                  Login with Google
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col items-center bg-white dark:bg-gray-900 py-4 gap-3 shadow-md mt-2 rounded">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 dark:text-gray-300 hover:text-blue-500"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            {session ? (
              <>
                <span className="text-gray-700 dark:text-gray-300">{session.user?.name}</span>
                <button
                  onClick={() => { signOut(); setIsOpen(false); }}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => { signIn("google"); setIsOpen(false); }}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
              >
                Login with Google
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
