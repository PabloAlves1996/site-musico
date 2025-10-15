import "./globals.css";
import { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Ensol Jr Partituras",
  description: "Aulas, partituras e arranjos personalizados",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/trompete.ico" />
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </head>
      <body className="bg-gray-50 text-gray-900">
        <Header />
        <main className="min-h-screen px-6 py-10 pt-[120px]">
  {children}
</main>
        <Footer />
      </body>
    </html>
  );
}
