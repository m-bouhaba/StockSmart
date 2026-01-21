import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ analysis: "Erreur : Clé API manquante." }),
        { status: 500 }
      );
    }

    // 1️⃣ Récupérer les produits depuis le serveur JSON
    const productsRes = await fetch("http://localhost:4000/products");
    const products = await productsRes.json();

    const salesRes = await fetch("http://localhost:4000/sales");
    const sales = await salesRes.json();

    // 2️⃣ Préparer les données pour l'IA
    const stockData = products.map((p) => ({
      name: p.name,
      quantity: p.quantity ?? 0, // ajouter 0 si pas défini
      price: p.price,
      category: p.category
    }));

    const salesData = sales.map((s) => ({
      name: s.product_name,
      quantity_sold: s.quantity_sold,
      unit_price: s.unit_price,
      category: s.category_name
    }));

    console.log("Stock pour IA :", stockData);
    console.log("Sales pour IA :", salesData);

    // 3️⃣ Construire le prompt avec les vraies données
    const prompt = `
                    Agis comme un expert analyste de données commerciales.
                    Voici mes produits en stock : ${JSON.stringify(stockData)}.
                    Voici mes ventes : ${JSON.stringify(salesData)}.
                    Rédige une analyse courte (2-3 phrases) en français, avec des chiffres précis.
                    Indique les catégories fortes/faibles, et donne un conseil stratégique. reponse courte concentrez vous sur la categories necessaire`;

    // 4️⃣ Appeler l'IA
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return new Response(
      JSON.stringify({ analysis: text }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("ERREUR GEMINI :", error);
    return new Response(
      JSON.stringify({ analysis: "L'IA a rencontré un problème : " + error.message }),
      { status: 500 }
    );
  }
}
