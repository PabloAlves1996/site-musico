import { FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="text-center py-8 bg-blue-950 text-white mt-10">
      {/* Redes sociais */}
      <div className="flex justify-center gap-6 mb-4">
        {/* Instagram */}
        <Link
          href="https://instagram.com/juniorsouza_music/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-110"
        >
          <FaInstagram size={28} className="text-pink-500 hover:text-pink-400" />
        </Link>

        {/* YouTube */}
        <Link
          href="https://youtube.com/seucanal"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-110"
        >
          <FaYoutube size={30} className="text-red-500 hover:text-red-400" />
        </Link>

        {/* WhatsApp */}
        <Link
          href="https://wa.me/5521969763886" // Substitua pelo número real
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-110"
        >
          <FaWhatsapp size={28} className="text-green-500 hover:text-green-400" />
        </Link>
      </div>

      <p className="text-sm opacity-80">
        &copy; {new Date().getFullYear()} Protect TI Solutions — Todos os direitos reservados.
      </p>
    </footer>
  );
}
