import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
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

async function getProfessionalTemplate(auth: any) {
  if (auth.user.role !== "employee") return "";
  const professionalId = String(auth.user.professionalId || "");
  if (!ObjectId.isValid(professionalId)) return "";
  const professional = await auth.db.collection("professionals").findOne({
    _id: new ObjectId(professionalId),
    $or: [
      { businessId: auth.businessId },
      { businessId: auth.businessId.toString() },
      ...(auth.business.slug ? [{ businessSlug: auth.business.slug }] : []),
    ],
  });
  return String(professional?.whatsappConfirmationTemplate || "");
}

export async function GET() {
  try {
    const auth = await requireBusinessSession();
    if (!auth.ok) return fail(auth.message, auth.status);

    const professionalTemplate = await getProfessionalTemplate(auth);
    return NextResponse.json({
      ok: true,
      template: professionalTemplate || String(auth.business.whatsappConfirmationTemplate || DEFAULT_TEMPLATE),
      businessName: String(auth.business.name || "Sua empresa"),
      scope: auth.user.role === "employee" ? "professional" : "business",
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

    if (auth.user.role === "employee") {
      const professionalId = String(auth.user.professionalId || "");
      if (!ObjectId.isValid(professionalId)) return fail("Profissional não vinculado à conta.", 403);

      const result = await auth.db.collection("professionals").updateOne(
        {
          _id: new ObjectId(professionalId),
          $or: [
            { businessId: auth.businessId },
            { businessId: auth.businessId.toString() },
            ...(auth.business.slug ? [{ businessSlug: auth.business.slug }] : []),
          ],
        },
        { $set: { whatsappConfirmationTemplate: template, updatedAt: new Date() } }
      );
      if (!result.matchedCount) return fail("Profissional não encontrado nesta empresa.", 403);
    } else {
      await auth.db.collection("businesses").updateOne(
        { _id: auth.businessId },
        { $set: { whatsappConfirmationTemplate: template, updatedAt: new Date() } }
      );
    }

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
