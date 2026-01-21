"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import toast from 'react-hot-toast';
const API_URL = "http://localhost:4000";

export default function EditProductModal({
  isOpen,
  onClose,
  product,
  onSuccess,
}) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: 0,
    quantity: 0,
    description: "",
  });

  // remplir le formulaire quand on ouvre le popup
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        category: product.category || "",
        price: product.price || 0,
        quantity: product.quantity || 0,
        description: product.description || "",
      });
    }
  }, [product]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(`${API_URL}/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...product,
        ...formData,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
      }),
    });
    toast.success("Produit modifié avec succès");


    onSuccess?.();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl w-full max-w-lg p-6 border border-[#E8EBF0] dark:border-[#2A2A2A]">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-[#1E293B] dark:text-white">
            Modifier le produit
          </h2>
          <button onClick={onClose}>
            <X className="text-[#64748B]" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nom du produit"
            className="w-full px-4 py-2 rounded-lg border border-[#E8EBF0]"
            required
          />

          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Catégorie"
            className="w-full px-4 py-2 rounded-lg border border-[#E8EBF0]"
          />

          <div className="flex gap-4">
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Quantité"
              className="w-full px-4 py-2 rounded-lg border border-[#E8EBF0]"
            />
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Prix"
              className="w-full px-4 py-2 rounded-lg border border-[#E8EBF0]"
            />
          </div>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full px-4 py-2 rounded-lg border border-[#E8EBF0]"
          />

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#E8EBF0]"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#8B7FD9] to-[#A598E8] text-white"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
