import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, phone, subject, message } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 1️⃣ Enviar e-mail para você
    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: process.env.EMAIL_TO,
      subject: subject,
      text: `${message}\n\nTelefone para contato: ${phone}`,
      html: `
        <p>${message}</p>
        <p>Enviado por: ${name} - ${email}</p>
        <p>Telefone para contato: ${phone}</p>
      `,
    });

    // 2️⃣ Enviar e-mail automático de resposta para o visitante
    await transporter.sendMail({
      from: `"Site do Músico" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Recebemos sua mensagem!",
      text: `Olá ${name}, recebemos sua mensagem com sucesso! Logo entraremos em contato pelo WhatsApp informado: ${phone}.`,
      html: `
        <p>Olá ${name},</p>
        <p>Recebemos sua mensagem com sucesso!</p>
        <p>Logo entraremos em contato pelo WhatsApp informado: <strong>${phone}</strong>.</p>
        <p>Obrigado!</p>
      `,
    });

    return new Response(JSON.stringify({ message: "E-mail enviado com sucesso!" }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: "Erro ao enviar e-mail" }), { status: 500 });
  }
}
