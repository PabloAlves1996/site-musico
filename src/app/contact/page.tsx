"use client";

import { useState } from "react";
import { FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("✅ Mensagem enviada com sucesso!");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("❌ Erro ao enviar. Tente novamente.");
      }
    } catch {
      setStatus("❌ Erro ao conectar com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full">
      {/* Hero interno */}
      <div className="w-full bg-blue-50 py-16 text-center rounded-b-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Fale comigo</h1>
        <p className="text-gray-700 text-lg max-w-xl mx-auto">
          Tem dúvidas, quer agendar uma aula ou solicitar uma partitura? Entre em contato pelo formulário ou diretamente pelas redes sociais.
        </p>
      </div>

      {/* Conteúdo principal */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-12">
        {/* Formulário */}
        <div>
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Seu nome"
              required
              value={form.name}
              onChange={handleChange}
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Seu e-mail"
              required
              value={form.email}
              onChange={handleChange}
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Número de WhatsApp para contato"
              required
              value={form.phone}
              onChange={handleChange}
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="subject"
              placeholder="Assunto"
              required
              value={form.subject}
              onChange={handleChange}
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="message"
              placeholder="Sua mensagem"
              required
              value={form.message}
              onChange={handleChange}
              className="p-4 border rounded-lg h-40 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-900 text-white py-3 rounded-full text-lg font-medium hover:bg-blue-800 transition disabled:opacity-50"
            >
              {loading ? "Enviando..." : "Enviar mensagem"}
            </button>
          </form>
          {status && <p className="mt-4 text-gray-700">{status}</p>}
        </div>

        {/* Informações adicionais */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-blue-900 mb-4">Contato rápido</h3>
          <div className="flex items-center gap-3">
            <FaWhatsapp size={26} className="text-green-500" />
            <Link href="https://wa.me/5521969763886" target="_blank" className="text-gray-700 hover:text-gray-900 transition">
              (99) 99999-9999
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <FaInstagram size={26} className="text-pink-500" />
            <Link href="https://instagram.com/juniorsouza_music/" target="_blank" className="text-gray-700 hover:text-gray-900 transition">
              @seuusuario
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <FaYoutube size={26} className="text-red-500" />
            <Link href="https://youtube.com/seucanal" target="_blank" className="text-gray-700 hover:text-gray-900 transition">
              Canal do YouTube
            </Link>
          </div>

          <div className="mt-6">
            <h4 className="text-lg font-semibold text-blue-900 mb-2">Horário de atendimento</h4>
            <p className="text-gray-700">Segunda a Sexta: 08:00 - 18:00</p>
            <p className="text-gray-700">Sábados: 09:00 - 13:00</p>
          </div>
        </div>
      </div>
    </section>
  );
}
