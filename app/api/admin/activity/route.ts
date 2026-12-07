import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { verifySessionToken } from "@/lib/auth";
import { effectiveBillingStatus } from "@/lib/vellto-subscription-access";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("saas_session")?.value;
    if (!token) return NextResponse.json({ message: "Não autenticado." }, { status: 401 });
    const session = await verifySessionToken(token);
    const userId = String(session?.userId || "");
    if (!ObjectId.isValid(userId)) return NextResponse.json({ message: "Sessão inválida." }, { status: 401 });

    const db = await getDb();
    const admin = await db.collection("users").findOne({ _id: new ObjectId(userId) });
    if (!admin || admin.active === false || admin.role !== "superadmin") {
      return NextResponse.json({ message: "Acesso exclusivo do Super Admin." }, { status: 403 });
    }

    const [businesses, payments] = await Promise.all([
      db.collection("businesses").find({}).sort({ createdAt: -1 }).toArray(),
      db.collection("saas_billing_payments").find({ status: { $in: ["approved", "authorized"] } })
        .sort({ paidAt: -1, createdAt: -1 }).limit(100).toArray(),
    ]);

    const businessById = new Map(businesses.map((b: any) => [String(b._id), b]));
    const paidBusinessIds = new Set(payments.map((p: any) => String(p.businessId || "")));
    const referralsByReferrer = new Map<string, any[]>();

    for (const referred of businesses) {
      const referrerId = String(referred.referredByBusinessId || "");
      if (!referrerId || !ObjectId.isValid(referrerId)) continue;
      const list = referralsByReferrer.get(referrerId) || [];
      list.push({
        id: String(referred._id),
        name: String(referred.name || "Empresa sem nome"),
        slug: String(referred.slug || ""),
        billingStatus: effectiveBillingStatus(referred),
        paid: paidBusinessIds.has(String(referred._id)),
        createdAt: referred.createdAt || null,
      });
      referralsByReferrer.set(referrerId, list);
    }

    const referrals = [...referralsByReferrer.entries()].map(([referrerId, referred]) => {
      const referrer = businessById.get(referrerId);
      return {
        referrerId,
        referrerName: String(referrer?.name || "Empresa não encontrada"),
        referralCode: String(referrer?.referralCode || ""),
        total: referred.length,
        paid: referred.filter((item) => item.paid).length,
        referred: referred.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()),
      };
    }).sort((a, b) => b.total - a.total || b.paid - a.paid);

    const recentBusinesses = businesses.slice(0, 20);
    const businessEvents = recentBusinesses.map((b: any) => ({
      id: "signup:" + String(b._id),
      type: "signup",
      title: "Nova empresa cadastrada",
      description: String(b.name || "Empresa sem nome"),
      date: b.createdAt || null,
      businessId: String(b._id),
    }));
    const paymentEvents = payments.slice(0, 30).map((p: any) => {
      const business = businessById.get(String(p.businessId || ""));
      return {
        id: "payment:" + String(p._id),
        type: "payment",
        title: "Pagamento confirmado",
        description: String(business?.name || "Empresa") + " • " +
          new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(p.amount || 0)),
        date: p.paidAt || p.createdAt || null,
        businessId: String(p.businessId || ""),
      };
    });
    const activity = [...businessEvents, ...paymentEvents]
      .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime())
      .slice(0, 30);

    return NextResponse.json({ ok: true, activity, referrals });
  } catch (error) {
    console.error("ADMIN ACTIVITY ERROR:", error);
    return NextResponse.json({ message: "Erro ao carregar notificações e indicações." }, { status: 500 });
  }
}
