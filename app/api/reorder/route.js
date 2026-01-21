import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    const data = await req.json();
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Prompt spécifique pour les alertes de réapprovisionnement
    const prompt = `
      Analyse ce stock : ${JSON.stringify(data.stocks)}.
      Identifie uniquement les produits dont la quantité (qty) est inférieure ou proche du seuil minimum (min).
      Réponds exactement sous cette forme :
      Alerte stock :
      Les produits suivants ont un stock faible et nécessitent un réapprovisionnement :
      • [Nom du produit] : [Quantité] unités restantes
    `;

    const result = await model.generateContent(prompt);
    return new Response(JSON.stringify({ reorderAdvice: result.response.text() }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}