import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Hero interno */}
      <div className="text-center md:text-left space-y-4">
        <h2 className="text-4xl font-bold text-blue-900">Sobre o Músico</h2>
        <p className="text-gray-700 text-lg max-w-2xl mx-auto md:mx-0">
          Uma trajetória marcada pela paixão pela música e dedicação ao ensino. 
          Experiência em aulas, partituras e arranjos para músicos de todos os níveis.
        </p>
      </div>

      {/* Foto + texto */}
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <Image
            src="/musico.jpg" // Substitua pela foto real
            alt="Foto do músico"
            width={500}
            height={500}
            className="rounded-2xl shadow-lg object-cover"
          />
        </div>
        <div className="flex-1 space-y-4">
          <p className="text-gray-700 text-lg">
            Com uma formação sólida e vivência prática, este músico dedica-se a ensinar e criar 
            partituras com precisão e sensibilidade. Além de dar aulas, ele escreve partituras 
            para diversos instrumentos de harmonia e baixo.
          </p>
          <p className="text-gray-700 text-lg">
            Sua experiência como marinheiro trouxe disciplina e dedicação, refletidas na sua forma 
            de ensinar e arranjar música, sempre adaptando o conteúdo às necessidades de cada aluno ou projeto.
          </p>
        </div>
      </div>

      {/* Blocos de destaque */}
      <div className="grid md:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-blue-800 mb-2">Experiência</h3>
          <p className="text-gray-600">Anos de prática em instrumentos, ensino e composição musical.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-blue-800 mb-2">Instrumentos</h3>
          <p className="text-gray-600">Aulas e partituras para piano, guitarra, violão, baixo e harmonia completa.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-blue-800 mb-2">Partituras</h3>
          <p className="text-gray-600">Criação e transcrição profissional de partituras personalizadas.</p>
        </div>
      </div>

      {/* Call to action */}
      <div className="text-center mt-8">
        <Link
          href="/contact"
          className="inline-block bg-blue-900 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-blue-800 transition"
        >
          Entre em contato
        </Link>
      </div>
    </section>
  );
}
