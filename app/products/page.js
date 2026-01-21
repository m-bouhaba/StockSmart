'use client';

import { useState, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { Search, Edit, Trash2, Eye } from "lucide-react";
import toast from 'react-hot-toast';
import EditProductModal from "@/components/products/EditProductModal";
import ConfirmDeleteModal from "@/components/products/ConfirmDeleteModal";

export default function ProductsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("ASC");

  // modals
  const [editProduct, setEditProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);

  const API_URL = "http://localhost:4000";

  /* ================= FETCH ================= */
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data = await res.json();
      setProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      console.error("Erreur fetch produits:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ================= CATEGORIES ================= */
  const categories = [...new Set(products.map((p) => p.category))];

  /* ================= FILTER + SORT ================= */
  useEffect(() => {
    let temp = [...products];

    if (searchQuery) {
      temp = temp.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      temp = temp.filter((p) => p.category === selectedCategory);
    }

    temp.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
        if (aVal < bVal) return sortOrder === "ASC" ? -1 : 1;
        if (aVal > bVal) return sortOrder === "ASC" ? 1 : -1;
        return 0;
      }

      return sortOrder === "ASC" ? aVal - bVal : bVal - aVal;
    });

    setFilteredProducts(temp);
  }, [products, searchQuery, selectedCategory, sortBy, sortOrder]);

  /* ================= DELETE ================= */
  const confirmDelete = async () => {
    try {
      await fetch(`${API_URL}/products/${deleteProduct.id}`, {
        method: "DELETE",
      });
      setDeleteProduct(null);
      fetchProducts();

      toast.success("Produit supprimé avec succès");
    } catch (error) {
      console.error("Erreur suppression:", error);
    }
  };

  /* ================= UTILS ================= */
  const formatCurrency = (value) =>
    new Intl.NumberFormat("fr-FR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

  /* ================= RENDER ================= */
  return (
    <div className="flex h-screen bg-[#F7F8FA] dark:bg-[#0A0A0A]">
      {/* Sidebar */}
      <div className={`fixed lg:static inset-y-0 left-0 z-50 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 transition-transform duration-300`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenuClick={() => setSidebarOpen(true)} title="Produits" />

        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">

          {/* Filters */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl p-6 border border-[#E8EBF0] dark:border-[#2A2A2A] mb-6 flex flex-col md:flex-row gap-4">

            {/* Search */}
            <div className="relative flex-1">
              <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#E8EBF0] bg-white dark:bg-[#262626]"
              />
            </div>

            {/* Category */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 rounded-lg border border-[#E8EBF0] bg-white dark:bg-[#262626]"
            >
              <option value="">Toutes catégories</option>
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [f, o] = e.target.value.split("-");
                setSortBy(f);
                setSortOrder(o);
              }}
              className="px-4 py-2 rounded-lg border border-[#E8EBF0] bg-white dark:bg-[#262626]"
            >
              <option value="name-ASC">Nom (A-Z)</option>
              <option value="name-DESC">Nom (Z-A)</option>
              <option value="price-ASC">Prix ↑</option>
              <option value="price-DESC">Prix ↓</option>
            </select>

            {/* Add */}
            <a
              href="/products/new"
              className="px-6 py-2 bg-gradient-to-r from-[#8B7FD9] to-[#A598E8] text-white rounded-lg"
            >
              Ajouter
            </a>
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E8EBF0] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#F7F8FA] dark:bg-[#262626]">
                <tr>
                  <th className="px-6 py-3 text-left">Nom</th>
                  <th className="px-6 py-3 text-left">Catégorie</th>
                  <th className="px-6 py-3 text-left">Quantité</th>
                  <th className="px-6 py-3 text-left">Prix (MAD)</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8EBF0]">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-8">
                      Aucun produit trouvé
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-[#F7F8FA]">
                      <td className="px-6 py-4">{product.name}</td>
                      <td className="px-6 py-4">{product.category}</td>
                      <td className="px-6 py-4">{product.quantity ?? 0}</td>
                      <td className="px-6 py-4">{formatCurrency(product.price)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <a href={`/products/${product.id}`} className="p-2 bg-[#4FD1C5]/10 text-[#43b0a5] rounded-lg">
                            <Eye size={16} />
                          </a>
                          <button
                            onClick={() => setEditProduct(product)}
                            className="p-2 bg-[#8B7FD9]/10 text-[#7e72c8] rounded-lg"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => setDeleteProduct(product)}
                            className="p-2 bg-[#FF9A8B]/10 text-[#fc3e21] rounded-lg"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="mt-4 text-center text-sm text-[#64748B]">
            {filteredProducts.length} produit(s)
          </div>
        </div>
      </div>

      {/* MODALS */}
      <EditProductModal
        isOpen={!!editProduct}
        product={editProduct}
        onClose={() => setEditProduct(null)}
        onSuccess={fetchProducts}
      />

      <ConfirmDeleteModal
        isOpen={!!deleteProduct}
        title="Supprimer le produit"
        message={`Supprimer "${deleteProduct?.name}" ?`}
        onClose={() => setDeleteProduct(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
