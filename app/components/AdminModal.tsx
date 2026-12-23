// "use client";

// import React, { useState, useEffect } from "react";
// import { QRCodeSVG } from "qrcode.react";
// import { Lock, LogOut, X, Printer, Plus, Edit3, Trash2, Mail, KeyRound } from "lucide-react";
// import type { Medicine, StockStatus } from "../types";
// import { FORM_CATEGORIES } from "../store";
// import { EditMedicineModal } from "./EditMedicineModal";

// interface AdminModalProps {
//   currentUrl: string;
//   medicines: Medicine[];
//   isAuthenticated: boolean;
//   onAuthenticated: () => void;
//   onLogout: () => void;
//   onClose: () => void;
//   onAddMedicine: (med: Omit<Medicine, "id">) => void;
//   onUpdateMedicine: (med: Medicine) => void;
//   onToggleStatus: (id: string) => void;
//   onDeleteMedicine: (id: string) => void;
//   onPrintStandee: () => void;
// }

// export function AdminModal({
//   currentUrl,
//   medicines,
//   isAuthenticated,
//   onAuthenticated,
//   onLogout,
//   onClose,
//   onAddMedicine,
//   onUpdateMedicine,
//   onToggleStatus,
//   onDeleteMedicine,
//   onPrintStandee,
// }: AdminModalProps) {
//   const [emailInput, setEmailInput] = useState("");
//   const [otpInput, setOtpInput] = useState("");
//   const [step, setStep] = useState<"email" | "otp">("email");
//   const [statusMsg, setStatusMsg] = useState("");
//   const [loginError, setLoginError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const [brandName, setBrandName] = useState("");
//   const [genericSalt, setGenericSalt] = useState("");
//   const [packSize, setPackSize] = useState("");
//   const [category, setCategory] = useState<string>("Fever");
//   const [status, setStatus] = useState<StockStatus>("In Stock");

//   const [editingMed, setEditingMed] = useState<Medicine | null>(null);

//   useEffect(() => {
//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         if (editingMed) setEditingMed(null);
//         else onClose();
//       }
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [editingMed, onClose]);

//   const handleSendOtp = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoginError("");
//     setStatusMsg("");
//     setLoading(true);
//     try {
//       const res = await fetch("/api/owner-otp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email: emailInput.trim() }),
//       });
//       const data = await res.json();
//       if (!res.ok) {
//         setLoginError(data.error || "OTP bhejne mein error aayi.");
//         return;
//       }
//       setStatusMsg(data.message || "OTP email par bhej diya gaya hai.");
//       setStep("otp");
//     } catch {
//       setLoginError("Server se connect nahi ho saka.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyOtp = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoginError("");
//     setLoading(true);
//     try {
//       const res = await fetch("/api/owner-otp/verify", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ otp: otpInput.trim() }),
//       });
//       const data = await res.json();
//       if (!res.ok) {
//         setLoginError(data.error || "Galat ya expired OTP.");
//         return;
//       }
//       setOtpInput("");
//       setStep("email");
//       onAuthenticated();
//     } catch {
//       setLoginError("OTP verify nahi ho saka.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAdd = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!brandName.trim() || !genericSalt.trim() || !packSize.trim()) return;
//     onAddMedicine({
//       brandName: brandName.trim(),
//       genericSalt: genericSalt.trim(),
//       packSize: packSize.trim(),
//       category,
//       status,
//     });
//     setBrandName("");
//     setGenericSalt("");
//     setPackSize("");
//     setCategory("Fever");
//     setStatus("In Stock");
//   };

//   return (
//     <>
//       <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-3 sm:p-6 print:hidden">
//         <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
//           <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 bg-slate-50">
//             <div className="flex items-center gap-2">
//               <Lock className="w-4 h-4 text-emerald-700" />
//               <h3 className="font-bold text-slate-900 text-sm sm:text-base">
//                 {isAuthenticated ? "Admin Panel & Stock Manager" : "Store Owner Login (Email OTP)"}
//               </h3>
//             </div>
//             <div className="flex items-center gap-2">
//               {isAuthenticated && (
//                 <button
//                   type="button"
//                   onClick={onLogout}
//                   className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-red-600 px-2 py-1 rounded-md hover:bg-red-50 cursor-pointer"
//                 >
//                   <LogOut className="w-3.5 h-3.5" />
//                   Logout
//                 </button>
//               )}
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-200/60 cursor-pointer"
//                 aria-label="Close admin modal"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//           </div>

//           <div className="p-4 sm:p-6 overflow-y-auto flex-1">
//             {!isAuthenticated ? (
//               step === "email" ? (
//                 <form onSubmit={handleSendOtp} className="max-w-sm mx-auto py-6 text-center space-y-4">
//                   <p className="text-sm text-slate-600">
//                     Registered owner email par 6-digit OTP mangwayein.
//                   </p>
//                   <div className="relative">
//                     <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//                     <input
//                       type="email"
//                       required
//                       autoFocus
//                       value={emailInput}
//                       onChange={(e) => setEmailInput(e.target.value)}
//                       placeholder="owner@example.com"
//                       className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
//                     />
//                   </div>
//                   {loginError && <p className="text-xs font-medium text-red-600">{loginError}</p>}
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
//                   >
//                     {loading ? "Sending OTP..." : "Send Email OTP"}
//                   </button>
//                 </form>
//               ) : (
//                 <form onSubmit={handleVerifyOtp} className="max-w-sm mx-auto py-6 text-center space-y-4">
//                   <p className="text-sm text-slate-600">
//                     {statusMsg || "Inbox ya Spam mein aaya 6-digit OTP daalein."}
//                   </p>
//                   <div className="relative">
//                     <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//                     <input
//                       type="text"
//                       inputMode="numeric"
//                       maxLength={6}
//                       required
//                       autoFocus
//                       value={otpInput}
//                       onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, "").slice(0, 6))}
//                       placeholder="123456"
//                       className="w-full pl-10 pr-3 py-2.5 text-base font-mono tracking-[0.35em] text-center border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
//                     />
//                   </div>
//                   {loginError && <p className="text-xs font-medium text-red-600">{loginError}</p>}
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
//                   >
//                     {loading ? "Verifying..." : "Verify & Login"}
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setStep("email");
//                       setOtpInput("");
//                       setLoginError("");
//                     }}
//                     className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
//                   >
//                     Change email / Resend OTP
//                   </button>
//                 </form>
//               )
//             ) : (
//               <div className="space-y-6">
//                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
//                   <div className="flex items-center gap-3.5">
//                     <div className="bg-white p-2 rounded-xl border border-slate-200 shrink-0">
//                       <QRCodeSVG value={currentUrl} size={64} level="H" fgColor="#065f46" />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="text-sm font-bold text-slate-900">Counter QR Standee (Admin)</p>
//                       <p className="text-xs text-slate-500 break-all">{currentUrl}</p>
//                     </div>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={onPrintStandee}
//                     className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shrink-0 cursor-pointer"
//                   >
//                     <Printer className="w-4 h-4" />
//                     Print Standee
//                   </button>
//                 </div>

//                 <form
//                   onSubmit={handleAdd}
//                   className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-3"
//                 >
//                   <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
//                     <Plus className="w-3.5 h-3.5" />
//                     Add New Medicine
//                   </h4>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                     <input
//                       type="text"
//                       required
//                       placeholder="Brand Name (e.g. Dolo-650)"
//                       value={brandName}
//                       onChange={(e) => setBrandName(e.target.value)}
//                       className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
//                     />
//                     <input
//                       type="text"
//                       required
//                       placeholder="Generic Salt (e.g. Paracetamol 650mg)"
//                       value={genericSalt}
//                       onChange={(e) => setGenericSalt(e.target.value)}
//                       className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
//                     />
//                     <input
//                       type="text"
//                       required
//                       placeholder="Pack Size (e.g. 15 Tabs)"
//                       value={packSize}
//                       onChange={(e) => setPackSize(e.target.value)}
//                       className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
//                     />
//                     <div className="grid grid-cols-2 gap-2">
//                       <select
//                         value={category}
//                         onChange={(e) => setCategory(e.target.value)}
//                         className="px-2.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
//                       >
//                         {FORM_CATEGORIES.map((cat) => (
//                           <option key={cat} value={cat}>
//                             {cat}
//                           </option>
//                         ))}
//                       </select>
//                       <select
//                         value={status}
//                         onChange={(e) => setStatus(e.target.value as StockStatus)}
//                         className="px-2.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
//                       >
//                         <option value="In Stock">In Stock</option>
//                         <option value="Limited">Limited</option>
//                       </select>
//                     </div>
//                   </div>
//                   <button
//                     type="submit"
//                     className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
//                   >
//                     Add Medicine
//                   </button>
//                 </form>

//                 <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
//                   {medicines.map((med) => (
//                     <div
//                       key={med.id}
//                       className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 bg-white hover:bg-slate-50"
//                     >
//                       <div className="min-w-0 flex-1">
//                         <p className="text-sm font-semibold text-slate-900 truncate">
//                           {med.brandName}
//                         </p>
//                         <p className="text-xs text-slate-500 truncate">
//                           {med.genericSalt} | {med.packSize} | {med.category}
//                         </p>
//                       </div>
//                       <div className="flex items-center gap-1.5 shrink-0">
//                         <button
//                           type="button"
//                           onClick={() => onToggleStatus(med.id)}
//                           className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
//                             med.status === "In Stock"
//                               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
//                               : "bg-amber-50 text-amber-700 border-amber-200"
//                           }`}
//                         >
//                           {med.status}
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setEditingMed(med)}
//                           className="p-1.5 text-slate-500 hover:text-emerald-700 rounded-lg hover:bg-slate-100 cursor-pointer"
//                           title="Edit in popup"
//                         >
//                           <Edit3 className="w-3.5 h-3.5" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => onDeleteMedicine(med.id)}
//                           className="p-1.5 text-slate-500 hover:text-red-600 rounded-lg hover:bg-red-50 cursor-pointer"
//                           title="Delete"
//                         >
//                           <Trash2 className="w-3.5 h-3.5" />
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {editingMed && (
//         <EditMedicineModal
//           medicine={editingMed}
//           onClose={() => setEditingMed(null)}
//           onSave={(updated) => {
//             onUpdateMedicine(updated);
//             setEditingMed(null);
//           }}
//         />
//       )}
//     </>
//   );
// }
"use client";

import React, { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Lock, LogOut, X, Printer, Plus, Edit3, Trash2, Mail, KeyRound } from "lucide-react";
import type { Medicine, StockStatus } from "../types";
import { FORM_CATEGORIES } from "../store";
import { EditMedicineModal } from "./EditMedicineModal";

interface AdminModalProps {
  currentUrl: string;
  medicines: Medicine[];
  isAuthenticated: boolean;
  onAuthenticated: () => void;
  onLogout: () => void;
  onClose: () => void;
  onAddMedicine: (med: Omit<Medicine, "id">) => void;
  onUpdateMedicine: (med: Medicine) => void;
  onToggleStatus: (id: string) => void;
  onDeleteMedicine: (id: string) => void;
  onPrintStandee: () => void;
}

export function AdminModal({
  currentUrl,
  medicines,
  isAuthenticated,
  onAuthenticated,
  onLogout,
  onClose,
  onAddMedicine,
  onUpdateMedicine,
  onToggleStatus,
  onDeleteMedicine,
  onPrintStandee,
}: AdminModalProps) {
  const [emailInput, setEmailInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [statusMsg, setStatusMsg] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const [brandName, setBrandName] = useState("");
  const [genericSalt, setGenericSalt] = useState("");
  const [packSize, setPackSize] = useState("");
  const [category, setCategory] = useState<string>("Fever");
  const [status, setStatus] = useState<StockStatus>("In Stock");

  const [editingMed, setEditingMed] = useState<Medicine | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (editingMed) setEditingMed(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editingMed, onClose]);
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setStatusMsg("");
    if (!emailInput.trim()) {
      setLoginError("Please enter owner email.");
      return;
    }
    setLoading(true);
    setStatusMsg("Demo Mode: Use OTP 123456 to login.");
    setStep("otp");
    setLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoading(true);
    if (otpInput.trim() === "123456") {
      setOtpInput("");
      setStep("email");
      setLoading(false);
      onAuthenticated();
      return;
    }
    setLoginError("Galat OTP. Demo ke liye 123456 daalein.");
    setLoading(false);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim() || !genericSalt.trim() || !packSize.trim()) return;
    onAddMedicine({
      brandName: brandName.trim(),
      genericSalt: genericSalt.trim(),
      packSize: packSize.trim(),
      category,
      status,
    });
    setBrandName("");
    setGenericSalt("");
    setPackSize("");
    setCategory("Fever");
    setStatus("In Stock");
  };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-3 sm:p-6 print:hidden">
        <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-700" />
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                {isAuthenticated ? "Admin Panel & Stock Manager" : "Store Owner Login (Demo OTP)"}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {isAuthenticated && (
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-red-600 px-2 py-1 rounded-md hover:bg-red-50 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-200/60 cursor-pointer"
                aria-label="Close admin modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="p-4 sm:p-6 overflow-y-auto flex-1">
            {!isAuthenticated ? (
              step === "email" ? (
                <form onSubmit={handleSendOtp} className="max-w-sm mx-auto py-6 text-center space-y-4">
                  <p className="text-sm text-slate-600">
                    Owner email daalein aur Demo OTP (123456) se login karein.
                  </p>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      autoFocus
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="owner@example.com"
                      className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
                    />
                  </div>
                  {loginError && <p className="text-xs font-medium text-red-600">{loginError}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
                  >
                    {loading ? "Proceeding..." : "Continue to OTP"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="max-w-sm mx-auto py-6 text-center space-y-4">
                  <p className="text-sm text-slate-600">
                    {statusMsg || "Demo OTP 123456 daalein."}
                  </p>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      autoFocus
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="123456"
                      className="w-full pl-10 pr-3 py-2.5 text-base font-mono tracking-[0.35em] text-center border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
                    />
                  </div>
                  {loginError && <p className="text-xs font-medium text-red-600">{loginError}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
                  >
                    {loading ? "Verifying..." : "Verify & Login"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("email");
                      setOtpInput("");
                      setLoginError("");
                    }}
                    className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                  >
                    Change email
                  </button>
                </form>
              )
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="bg-white p-2 rounded-xl border border-slate-200 shrink-0">
                      <QRCodeSVG value={currentUrl} size={64} level="H" fgColor="#065f46" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900">Counter QR Standee (Admin)</p>
                      <p className="text-xs text-slate-500 break-all">{currentUrl}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onPrintStandee}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    Print Standee
                  </button>
                </div>

                <form
                  onSubmit={handleAdd}
                  className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-3"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                    <Plus className="w-3.5 h-3.5" />
                    Add New Medicine
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Brand Name (e.g. Dolo-650)"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Generic Salt (e.g. Paracetamol 650mg)"
                      value={genericSalt}
                      onChange={(e) => setGenericSalt(e.target.value)}
                      className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Pack Size (e.g. 15 Tabs)"
                      value={packSize}
                      onChange={(e) => setPackSize(e.target.value)}
                      className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="px-2.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        {FORM_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as StockStatus)}
                        className="px-2.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        <option value="In Stock">In Stock</option>
                        <option value="Limited">Limited</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
                  >
                    Add Medicine
                  </button>
                </form>

                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                  {medicines.map((med) => (
                    <div
                      key={med.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 bg-white hover:bg-slate-50"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {med.brandName}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {med.genericSalt} | {med.packSize} | {med.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(med.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                            med.status === "In Stock"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                        >
                          {med.status}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingMed(med)}
                          className="p-1.5 text-slate-500 hover:text-emerald-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                          title="Edit in popup"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteMedicine(med.id)}
                          className="p-1.5 text-slate-500 hover:text-red-600 rounded-lg hover:bg-red-50 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {editingMed && (
        <EditMedicineModal
          medicine={editingMed}
          onClose={() => setEditingMed(null)}
          onSave={(updated) => {
            onUpdateMedicine(updated);
            setEditingMed(null);
          }}
        />
      )}
    </>
  );
}
