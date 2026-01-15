// lib/aiAnalysis.js

export function generateSalesInsight(salesByCategory) {
  if (!salesByCategory || salesByCategory.length === 0) {
    return "Aucune donnée de vente disponible pour le moment.";
  }

  let bestCategory = salesByCategory[0];
  let worstCategory = salesByCategory[0];

  salesByCategory.forEach((item) => {
    if (item.quantity > bestCategory.quantity) {
      bestCategory = item;
    }
    if (item.quantity < worstCategory.quantity) {
      worstCategory = item;
    }
  });

  return `
Les ventes montrent une performance notable dans la catégorie "${bestCategory.category}" 
avec ${bestCategory.quantity} produits vendus.

À l’inverse, la catégorie "${worstCategory.category}" présente une performance plus faible 
(${worstCategory.quantity} ventes). Une action marketing ou un ajustement du stock 
pourrait améliorer ses résultats.
`;
}
