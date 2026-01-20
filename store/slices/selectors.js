// 🔹 Produits
export const selectProducts = (state) =>
  state.products?.items || [];

// 🔹 Ventes
export const selectSales = (state) =>
  state.sales?.items || [];

// 🔹 Stats simples
export const selectTotalStock = (state) =>
  selectProducts(state).reduce(
    (sum, p) => sum + (p.quantity ?? 0),
    0
  );

export const selectStockValue = (state) =>
  selectProducts(state).reduce(
    (sum, p) => sum + (p.quantity ?? 0) * (p.price ?? 0),
    0
  );

export const selectTotalSales = (state) =>
  selectSales(state).reduce(
    (sum, s) => sum + (s.quantity_sold ?? 0),
    0
  );

export const selectTotalRevenue = (state) =>
  selectSales(state).reduce(
    (sum, s) =>
      sum + (s.quantity_sold ?? 0) * (s.unit_price ?? 0),
    0
  );

// 🔹 Ventes par catégorie (pour graphiques)
export const selectSalesByCategory = (state) => {
  const sales = selectSales(state);
  const map = {};

  sales.forEach((s) => {
    const category = s.category_name || 'Autre';
    map[category] = (map[category] || 0) + (s.quantity_sold ?? 0);
  });

  return Object.entries(map).map(([category, quantity]) => ({
    category,
    quantity,
  }));
};

// 🔹 Produits en rupture
export const selectLowStockProducts = (state) =>
  selectProducts(state).filter(
    (p) => (p.quantity ?? 0) <= 5
  );
