"use client";

import React, { useState, useEffect } from "react";
import { Edit3, X } from "lucide-react";
import type { Medicine, StockStatus } from "../types";
import { FORM_CATEGORIES } from "../store";

interface EditMedicineModalProps {
  medicine: Medicine;
  onClose: () => void;
  onSave: (updated: Medicine) => void;
}

export function EditMedicineModal({ medicine, onClose, onSave }: EditMedicineModalProps) {
  const [brandName, setBrandName] = useState(medicine.brandName);
  const [genericSalt, setGenericSalt] = useState(medicine.genericSalt);
  const [packSize, setPackSize] = useState(medicine.packSize);
  const [category, setCategory] = useState(medicine.category);
  const [status, setStatus] = useState<StockStatus>(medicine.status);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim() || !genericSalt.trim() || !packSize.trim()) return;
    onSave({
      ...medicine,
      brandName: brandName.trim(),
      genericSalt: genericSalt.trim(),
      packSize: packSize.trim(),
      category,
      status,
    });
  };

  return (
    <div className="fixed inset-0 z-60 bg-slate-950/65 flex items-center justify-center p-4 print:hidden">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-emerald-50/70">
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-emerald-700" />
            <h4 className="font-bold text-slate-900 text-sm">Edit Medicine</h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-200/60 cursor-pointer"
            aria-label="Close edit popup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
              Brand Name
            </label>
            <input
              type="text"
              required
              autoFocus
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
              Generic Salt / Composition
            </label>
            <input
              type="text"
              required
              value={genericSalt}
              onChange={(e) => setGenericSalt(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
                Pack Size
              </label>
              <input
                type="text"
                required
                value={packSize}
                onChange={(e) => setPackSize(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-2.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {FORM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
              Availability Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as StockStatus)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="In Stock">In Stock</option>
              <option value="Limited">Limited</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}