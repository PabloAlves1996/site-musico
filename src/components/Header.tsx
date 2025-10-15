"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Sobre", href: "/about" },
    { name: "Serviços", href: "/services" },
    { name: "Contato", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-900">
          Elson Jr Partituras
        </Link>

        {/* Menu desktop */}
        <nav className="hidden md:flex items-center space-x-6">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`font-medium transition ${
                pathname === item.href
                  ? "text-blue-900 underline underline-offset-4"
                  : "text-gray-700 hover:text-blue-900"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* Botão WhatsApp */}
          <Link
            href="https://wa.me/5521969763886"
            target="_blank"
            className="ml-4 flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition"
          >
            <FaWhatsapp size={20} /> WhatsApp
          </Link>
        </nav>

        {/* Menu mobile */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Dropdown mobile */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col items-center space-y-4 py-6">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`text-lg font-medium ${
                    pathname === item.href ? "text-blue-900" : "text-gray-700 hover:text-blue-900"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}

            {/* Botão WhatsApp mobile */}
            <li>
              <Link
                href="https://wa.me/5521969763886"
                target="_blank"
                className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition"
              >
                <FaWhatsapp size={20} /> WhatsApp
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
