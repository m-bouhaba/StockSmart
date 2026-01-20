"use client";

export default function ConfirmDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Supprimer",
  message = "Êtes-vous sûr de vouloir supprimer cet élément ?",
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl w-full max-w-md p-6 border border-[#E8EBF0]">
        
        <h2 className="text-lg font-semibold text-[#1E293B] mb-2">
          {title}
        </h2>

        <p className="text-sm text-[#64748B] mb-6">
          {message}
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#E8EBF0]"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-[#FF9A8B] text-white"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
