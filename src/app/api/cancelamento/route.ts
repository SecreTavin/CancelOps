import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ordem, equipamento, motivo, descricao, solicitante, destino, assinatura } = body;

    // 1. Extrai os dados da assinatura (removendo o prefixo base64)
    const base64Data = assinatura.replace(/^data:image\/\w+;base64,/, "");

    // 2. Configura o Motor de E-mail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_REMETENTE,
        pass: process.env.EMAIL_SENHA,
      },
    });

    // 3. Desenha o Template do E-mail e Embutir o Anexo
    const mailOptions = {
      from: `"CancelOps System" <${process.env.EMAIL_REMETENTE}>`,
      to: destino.email,
      cc: solicitante,
      subject: `🚨 Baixa de Ordem: ${ordem} - ${equipamento}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #0f172a; padding: 20px; color: #ffffff;">
            <h2 style="margin: 0;">Termo de Cancelamento Formalizado</h2>
          </div>
          <div style="padding: 20px; background-color: #f8fafc; color: #334155;">
            <p><strong>Ordem:</strong> <span style="color: #2563eb;">${ordem}</span></p>
            <p><strong>Equipamento:</strong> ${equipamento}</p>
            <p><strong>Motivo/Área:</strong> ${motivo} (${destino.dept})</p>
            <p><strong>Descrição:</strong> ${descricao || 'Nenhuma descrição adicional.'}</p>
            <p><strong>Solicitante:</strong> ${solicitante}</p>
            
            <hr style="border: none; border-top: 1px solid #cbd5e1; margin: 20px 0;" />
            
            <p style="font-size: 12px; color: #64748b; margin-bottom: 5px;">ASSINATURA DIGITAL VALIDADA</p>
            <img src="cid:assinatura_img" alt="Assinatura" style="max-width: 300px; border: 1px dashed #94a3b8; background-color: #ffffff; padding: 10px;" />
          </div>
        </div>
      `,
      // 4. Anexamos a imagem em formato binário, mas oculta (cid)
      attachments: [
        {
          filename: 'assinatura.png',
          content: base64Data,
          encoding: 'base64',
          cid: 'assinatura_img' // O mesmo ID que colocamos no src da imagem no HTML acima!
        }
      ]
    };

    // 5. Dispara o E-mail
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'E-mail disparado com sucesso!' });
  } catch (error) {
    console.error("Erro no Backend:", error);
    return NextResponse.json({ success: false, error: 'Falha na infraestrutura de e-mail.' }, { status: 500 });
  }
}