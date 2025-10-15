import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between gap-10 mt-10 max-w-6xl mx-auto px-4">
      {/* Texto principal */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-900 leading-tight">
          A música é a arte de dar alma ao som
        </h1>
        <p className="text-lg text-gray-700 max-w-md mx-auto md:mx-0">
          Aulas, transcrições e partituras personalizadas criadas com precisão e sensibilidade musical.
          Ideal para músicos de todos os níveis.
        </p>
        <div>
          <Link
            href="/contact"
            className="inline-block bg-blue-900 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-blue-800 transition"
          >
            Entre em contato
          </Link>
        </div>
      </div>

      {/* Imagem ilustrativa */}
      <div className="flex-1 flex justify-center md:justify-end">
        <Image
          src="/hero-musico.jpg"
          alt="Músico tocando instrumento"
          width={500}
          height={400}
          className="rounded-2xl shadow-lg object-cover"
          priority
        />
      </div>
    </section>
  );
}
