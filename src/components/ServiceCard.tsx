interface ServiceCardProps {
  title: string;
  description: string;
  icon?: string;
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
      {icon && (
        <div className="text-4xl mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-2xl font-semibold text-blue-800 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <a
        href="/contact"
        className="inline-block mt-2 px-5 py-2 bg-blue-900 text-white rounded-full hover:bg-blue-800 transition"
      >
        Entre em contato
      </a>
    </div>
  );
}
