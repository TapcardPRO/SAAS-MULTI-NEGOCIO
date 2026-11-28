import { NextResponse } from "next/server";
import { requireBusinessSession } from "@/lib/tenant-auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const DEFAULT_TEMPLATE = [
  "Olá, {cliente}! 👋",
  "",
  "{status}",
  "",
  "Serviço: {servico}",
  "Profissional: {profissional}",
  "Data: {data}",
  "Horário: {horario}",
  "",
  "Se precisar alterar seu horário, entre em contato conosco.",
].join("\n");

function fail(message: string, status = 400) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function GET() {
  try {
    const auth = await requireBusinessSession();
    if (!auth.ok) return fail(auth.message, auth.status);

    return NextResponse.json({
      ok: true,
      template: String(auth.business.whatsappConfirmationTemplate || DEFAULT_TEMPLATE),
      businessName: String(auth.business.name || "Sua empresa"),
    });
  } catch (error) {
    console.error("GET WHATSAPP CONFIRMATION TEMPLATE ERROR:", error);
    return fail("Não foi possível carregar a mensagem de confirmação.", 500);
  }
}

export async function PUT(request: Request) {
  try {
    const auth = await requireBusinessSession();
    if (!auth.ok) return fail(auth.message, auth.status);

    const body = await request.json();
    const template = String(body.template || "").trim();

    if (!template) return fail("Digite a mensagem de confirmação.");
    if (template.length > 1600) return fail("A mensagem deve ter no máximo 1.600 caracteres.");

    await auth.db.collection("businesses").updateOne(
      { _id: auth.businessId },
      { $set: { whatsappConfirmationTemplate: template, updatedAt: new Date() } }
    );

    return NextResponse.json({
      ok: true,
      template,
      businessName: String(auth.business.name || "Sua empresa"),
      message: "Mensagem de confirmação atualizada.",
    });
  } catch (error) {
    console.error("SAVE WHATSAPP CONFIRMATION TEMPLATE ERROR:", error);
    return fail("Não foi possível salvar a mensagem de confirmação.", 500);
  }
}
