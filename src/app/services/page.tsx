import ServiceCard from "@/components/ServiceCard";

export default function Services() {
  const services = [
    {
      title: "Aulas de Música",
      description:
        "Aulas particulares presenciais e online, voltadas para teoria musical, harmonia e prática instrumental. Adaptadas para o nível e objetivo de cada aluno.",
    },
    {
      title: "Escrita e Transcrição de Partituras",
      description:
        "Serviço profissional de escrita e revisão de partituras para todos os instrumentos de harmonia e baixo. Ideal para músicos, bandas e projetos autorais.",
    },
    {
      title: "Arranjos Personalizados",
      description:
        "Criação de arranjos musicais sob medida, respeitando o estilo e a intenção artística do cliente. Voltado a artistas, igrejas e produções independentes.",
    },
  ];

  return (
    <section className="max-w-5xl mx-auto text-center space-y-10">
      <h2 className="text-4xl font-bold text-blue-900 mb-6">Serviços</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
