"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { ArrowLeft, Plus } from "lucide-react";
import toast from 'react-hot-toast';

export default function AddProductPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const API_URL = "http://localhost:4000";

  // Fetch categories from server
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_URL}/products`);
        const data = await res.json();

        // Extraire les catégories uniques
        const uniqueCategories = [...new Set(data.map((p) => p.category))];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Erreur fetch categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !category) {
      alert("Veuillez remplir les champs obligatoires !");
      return;
    }

    const newProduct = { name, quantity, price, category, description };

    try {
      await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });
       toast.success("Produit ajouté avec succès ✅");
      router.push("/products"); // Retour à la liste après ajout
    } catch (error) {
      console.error("Erreur ajout produit:", error);
    }
  };

  return (
    <div className="flex h-screen bg-[#F7F8FA] dark:bg-[#0A0A0A]">
      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-50 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform duration-300`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          title="Nouveau produit"
        />

        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {/* Retour */}
          <button
            onClick={() => router.push("/products")}
            className="inline-flex items-center gap-2 text-[#64748B] dark:text-[#94A3B8] hover:text-[#8B7FD9] transition-colors mb-6 font-inter"
          >
            <ArrowLeft size={20} />
            Retour aux produits
          </button>

          {/* Formulaire */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E8EBF0] dark:border-[#2A2A2A] p-6">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6 font-sora">
              Nouveau produit
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Nom */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Nom du produit *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Ordinateur portable HP"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8EBF0] dark:border-[#2A2A2A] rounded-lg bg-white dark:bg-[#262626] text-[#1E293B] dark:text-white font-inter focus:outline-none focus:ring-2 focus:ring-[#8B7FD9]"
                  required
                />
              </div>

              {/* Quantité */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Quantité *
                </label>
                <input
                  type="number"
                  min={0}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-[#E8EBF0] dark:border-[#2A2A2A] rounded-lg bg-white dark:bg-[#262626] text-[#1E293B] dark:text-white font-inter focus:outline-none focus:ring-2 focus:ring-[#8B7FD9]"
                  required
                />
              </div>

              {/* Prix */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Prix (MAD) *
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-[#E8EBF0] dark:border-[#2A2A2A] rounded-lg bg-white dark:bg-[#262626] text-[#1E293B] dark:text-white font-inter focus:outline-none focus:ring-2 focus:ring-[#8B7FD9]"
                  required
                />
              </div>

              {/* Catégorie */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Catégorie *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8EBF0] dark:border-[#2A2A2A] rounded-lg bg-white dark:bg-[#262626] text-[#1E293B] dark:text-white font-inter focus:outline-none focus:ring-2 focus:ring-[#8B7FD9]"
                  required
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Description
                </label>
                <textarea
                  placeholder="Décrivez le produit..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8EBF0] dark:border-[#2A2A2A] rounded-lg bg-white dark:bg-[#262626] text-[#1E293B] dark:text-white font-inter focus:outline-none focus:ring-2 focus:ring-[#8B7FD9]"
                  rows={4}
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-4">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-[#8B7FD9] to-[#A598E8] text-white rounded-lg font-medium font-inter hover:shadow-lg hover:shadow-[#8B7FD9]/30 transition-all duration-200"
                >
                  Ajouter le produit
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/products")}
                  className="px-6 py-2 bg-white dark:bg-[#1E1E1E] border border-[#E8EBF0] dark:border-[#2A2A2A] rounded-lg text-[#1E293B] dark:text-white font-inter hover:shadow transition-all"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
