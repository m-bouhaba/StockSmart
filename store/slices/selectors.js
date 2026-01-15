// Total des produits en stock
export const selectTotalStock = (state) =>
  state.products.items.reduce((total, product) => total + product.quantity, 0);

// Valeur totale du stock
export const selectStockValue = (state) =>
  state.products.items.reduce((total, product) => total + product.quantity * product.price, 0);

// Total des ventes (quantité)
export const selectTotalSales = (state) =>
  state.sales.items.reduce((total, sale) => total + sale.quantity, 0);

// Valeur totale des ventes
export const selectTotalRevenue = (state) =>
  state.sales.items.reduce((total, sale) => total + sale.quantity * sale.unitPrice, 0);

export const selectSalesByCategory = (state) => {
  const sales = state.sales.items;

  const result = {};

  sales.forEach((sale) => {
    if (!result[sale.category]) {
      result[sale.category] = 0;
    }
    result[sale.category] += sale.quantity;
  });

  return Object.keys(result).map((category) => ({
    category,
    quantity: result[category],
  }));
};

export const selectLowStockProducts = (state) => {
  const products = state.products.items;

  // seuil simple (ex: moins de 5 produits)
  return products.filter((product) => product.quantity <= 5);
};