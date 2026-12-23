"use client";

import React, { useState, useMemo, useDeferredValue, useCallback, useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
ShieldCheck,
MapPin,
Phone,
FileBadge2,
UserCheck,
CalendarClock,
Search,
Lock,
X,
CheckCircle2,
AlertCircle,
Pill,
User,
Globe,
ChevronDown,
ChevronUp,
QrCode,
Info,
} from "lucide-react";
import type { Medicine, FilterTab } from "./types";
import {
STORE_INFO,
QUICK_CATEGORIES,
persistMedicines,
formatDateIN,
subscribeStorage,
getStorageSnapshot,
getServerStorageSnapshot,
notifyStorageUpdated,
} from "./store";
import { StandeePrint } from "./components/StandeePrint";
import { AdminModal } from "./components/AdminModal";

const emptySubscribe = () => () => {};

const MedicineRow = React.memo(function MedicineRow({ med }: { med: Medicine }) {
return (
<tr className="transition-colors hover:bg-emerald-500/10">
  <td className="py-3 px-5 font-semibold text-slate-900">
    {med.brandName}
    <span className="ml-2 rounded-md border border-slate-200/80 bg-white/70 px-2 py-0.5 text-[10px] font-medium text-slate-600">
      {med.category}
    </span>
  </td>
  <td className="py-3 px-5 text-slate-600">{med.genericSalt}</td>
  <td className="py-3 px-5 text-slate-600 whitespace-nowrap">{med.packSize}</td>
  <td className="py-3 px-5 text-right whitespace-nowrap">
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-xs ${
        med.status === "In Stock"
          ? "bg-emerald-500/15 text-emerald-800 ring-1 ring-inset ring-emerald-600/25"
          : "bg-amber-500/15 text-amber-800 ring-1 ring-inset ring-amber-600/25"
      }`}
    >
      {med.status === "In Stock" ? (
        <CheckCircle2 className="w-3.5 h-3.5" />
      ) : (
        <AlertCircle className="w-3.5 h-3.5" />
      )}
      {med.status}
    </span>
  </td>
</tr>
);
});

const MedicineMobileCard = React.memo(function MedicineMobileCard({ med }: { med: Medicine }) {
return (
<div className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-emerald-500/10">
  <div className="min-w-0">
    <div className="flex items-center gap-1.5">
      <h3 className="truncate text-sm font-bold text-slate-900">{med.brandName}</h3>
      <span className="shrink-0 rounded border border-slate-200/80 bg-white/70 px-1.5 py-0.5 text-[10px] text-slate-600">
        {med.category}
      </span>
    </div>
    <p className="mt-0.5 truncate text-xs text-slate-600">{med.genericSalt}</p>
    <p className="text-[11px] text-slate-500">{med.packSize}</p>
  </div>
  <span
    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
      med.status === "In Stock"
        ? "bg-emerald-500/15 text-emerald-800 ring-1 ring-inset ring-emerald-600/25"
        : "bg-amber-500/15 text-amber-800 ring-1 ring-inset ring-amber-600/25"
    }`}
  >
    {med.status}
  </span>
</div>
);
});

export default function UPFSDACompliancePage() {
const snapshot = useSyncExternalStore(
subscribeStorage,
getStorageSnapshot,
getServerStorageSnapshot
);
const currentUrl = useSyncExternalStore(
emptySubscribe,
() => window.location.href,
() => "https://example.com"
);

const medicines = snapshot.medicines;
const lastUpdated = snapshot.lastUpdated;

const [searchQuery, setSearchQuery] = useState("");
const deferredSearch = useDeferredValue(searchQuery);

const [statusFilter, setStatusFilter] = useState<FilterTab>("All");
const [categoryFilter, setCategoryFilter] = useState<string>("All");
const [visibleCount, setVisibleCount] = useState<number>(6);
const [isMobileInfoOpen, setIsMobileInfoOpen] = useState<boolean>(false);
const [photoError, setPhotoError] = useState(false);

const [isAdminOpen, setIsAdminOpen] = useState(false);
const [isAuthenticated, setIsAuthenticated] = useState(false);

const commitMedicines = useCallback((next: Medicine[]) => {
persistMedicines(next);
notifyStorageUpdated();
}, []);

const filteredMedicines = useMemo(() => {
const q = deferredSearch.trim().toLowerCase();
return medicines.filter((m) => {
  const matchesStatus = statusFilter === "All" || m.status === statusFilter;
  const matchesCategory = categoryFilter === "All" || m.category === categoryFilter;
  if (!matchesStatus || !matchesCategory) return false;
  if (!q) return true;
  return (
    m.brandName.toLowerCase().includes(q) ||
    m.genericSalt.toLowerCase().includes(q) ||
    m.category.toLowerCase().includes(q)
  );
});
}, [medicines, deferredSearch, statusFilter, categoryFilter]);

const { inStockCount, limitedCount } = useMemo(() => {
let inStock = 0;
for (const m of medicines) {
  if (m.status === "In Stock") inStock++;
}
return { inStockCount: inStock, limitedCount: medicines.length - inStock };
}, [medicines]);

const handleAddMedicine = useCallback(
(item: Omit<Medicine, "id">) => {
  const newMed: Medicine = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
  commitMedicines([newMed, ...medicines]);
},
[commitMedicines, medicines]
);

const handleUpdateMedicine = useCallback(
(updated: Medicine) => {
  commitMedicines(medicines.map((m) => (m.id === updated.id ? updated : m)));
},
[commitMedicines, medicines]
);

const handleToggleStatus = useCallback(
(id: string) => {
  commitMedicines(
    medicines.map((m) =>
      m.id === id
        ? { ...m, status: m.status === "In Stock" ? "Limited" : "In Stock" }
        : m
    )
  );
},
[commitMedicines, medicines]
);

const handleDeleteMedicine = useCallback(
(id: string) => {
  commitMedicines(medicines.filter((m) => m.id !== id));
},
[commitMedicines, medicines]
);

const handleClearFilters = useCallback(() => {
setSearchQuery("");
setStatusFilter("All");
setCategoryFilter("All");
setVisibleCount(6);
}, []);

const handlePrint = useCallback(() => {
window.print();
}, []);

const displayedMobileMeds = filteredMedicines.slice(0, visibleCount);
const hasMoreMobile = filteredMedicines.length > visibleCount;

return (
<div className="relative min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.16),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.12),transparent_38%),#eef4f2] text-slate-900">
  <StandeePrint store={STORE_INFO} currentUrl={currentUrl} lastUpdated={lastUpdated} />

  <div className="print:hidden flex flex-col min-h-screen pb-16 md:pb-0">
    <header className="relative overflow-hidden bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-800 text-white">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-amber-300/15 blur-3xl" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/35 bg-white/10 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-emerald-100 backdrop-blur-md">
                <ShieldCheck className="w-3 h-3 text-emerald-300" />
                UPFSDA Compliant
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-white/10 px-2.5 py-0.5 text-[10px] sm:text-xs font-medium text-amber-100 backdrop-blur-md">
                <CalendarClock className="w-3 h-3 text-amber-300" />
                {formatDateIN(lastUpdated)}
              </span>
            </div>
            <h1 className="truncate text-lg sm:text-2xl lg:text-4xl font-bold tracking-tight text-white">
              {STORE_INFO.name}
            </h1>
            <p className="text-[11px] sm:text-sm text-emerald-100/85">
              {STORE_INFO.tagline} • Circular {STORE_INFO.circularRef}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileInfoOpen((prev) => !prev)}
            className="lg:hidden inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-white/25 bg-white/12 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
          >
            <Info className="w-3.5 h-3.5 text-amber-300" />
            Licences
            {isMobileInfoOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div
          className={`${
            isMobileInfoOpen ? "grid" : "hidden lg:grid"
          } mt-4 grid-cols-1 items-start gap-4 border-t border-white/15 pt-4 lg:grid-cols-12 lg:gap-8`}
        >
          <div className="lg:col-span-8 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-emerald-50/95">
              <p className="sm:col-span-2 flex items-start gap-2 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>{STORE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
                <User className="h-4 w-4 shrink-0 text-emerald-300" />
                <span className="truncate">
                  Proprietor: <strong className="text-white">{STORE_INFO.proprietor}</strong>
                </span>
              </p>
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-md transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
                <span className="font-medium text-white">{STORE_INFO.phone}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/40 border-l-4 border-l-amber-400 bg-white/88 px-3.5 py-2.5 text-slate-900 backdrop-blur-md">
                <FileBadge2 className="h-4 w-4 shrink-0 text-emerald-700" />
                <div className="min-w-0 text-xs">
                  <span className="block text-[10px] font-semibold uppercase text-slate-500">
                    Drug Licence • Form 20
                  </span>
                  <span className="block truncate font-mono font-bold">{STORE_INFO.dlForm20}</span>
                  <span className="text-[10px] font-semibold text-emerald-700">
                    Valid till {STORE_INFO.dlForm20ValidTill}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/40 border-l-4 border-l-emerald-600 bg-white/88 px-3.5 py-2.5 text-slate-900 backdrop-blur-md">
                <FileBadge2 className="h-4 w-4 shrink-0 text-emerald-700" />
                <div className="min-w-0 text-xs">
                  <span className="block text-[10px] font-semibold uppercase text-slate-500">
                    Drug Licence • Form 21
                  </span>
                  <span className="block truncate font-mono font-bold">{STORE_INFO.dlForm21}</span>
                  <span className="text-[10px] font-semibold text-emerald-700">
                    Valid till {STORE_INFO.dlForm21ValidTill}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/12 p-3.5 backdrop-blur-md">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-600 text-white ring-2 ring-amber-300/75">
                {!photoError ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={STORE_INFO.pharmacist.photoSrc}
                    alt={STORE_INFO.pharmacist.name}
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserCheck className="h-6 w-6" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                  Registered Pharmacist
                </p>
                <p className="truncate text-xs sm:text-sm font-bold text-white">
                  {STORE_INFO.pharmacist.name}
                </p>
                <p className="font-mono text-[11px] text-emerald-100">
                  UPPC: <strong className="text-white">{STORE_INFO.pharmacist.uppcRegNo}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-white/50 bg-white/90 p-3 text-slate-900 backdrop-blur-md">
              <div className="shrink-0 rounded-xl border border-emerald-200 bg-emerald-50/80 p-1.5">
                <QRCodeSVG value={currentUrl} size={56} level="M" fgColor="#064e3b" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-xs font-bold text-slate-900">
                  <QrCode className="h-3.5 w-3.5 text-emerald-700" />
                  Scan for Stock Portal
                </p>
                <p className="mt-0.5 flex items-center gap-1 truncate font-mono text-[10px] text-slate-600">
                  <Globe className="h-3 w-3 shrink-0 text-emerald-700" />
                  <span className="truncate">{currentUrl}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div className="sticky top-0 z-30 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-7xl space-y-2.5 px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(12);
              }}
              placeholder="Search brand, salt, or use (e.g. Dolo, Gas)..."
              className="w-full rounded-xl border border-slate-300/80 bg-white/85 py-2.5 pl-10 pr-9 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {(searchQuery || statusFilter !== "All" || categoryFilter !== "All") && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="shrink-0 cursor-pointer rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-white"
            >
              Reset
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {(["All", "In Stock", "Limited"] as FilterTab[]).map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`shrink-0 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold ${
                  active
                    ? "bg-emerald-800 text-white"
                    : "border border-slate-200/80 bg-white/75 text-slate-600 hover:bg-white"
                }`}
              >
                {tab}
              </button>
            );
          })}

          <span className="mx-1 h-4 w-px shrink-0 bg-slate-300" />

          {QUICK_CATEGORIES.filter((c) => c !== "All").map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter((prev) => (prev === cat ? "All" : cat))}
                className={`shrink-0 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium ${
                  active
                    ? "border-emerald-500/60 bg-emerald-500/15 font-semibold text-emerald-900"
                    : "border-slate-200/80 bg-white/70 text-slate-600 hover:bg-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>

    <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <aside className="hidden lg:sticky lg:top-32 lg:col-span-3 lg:grid gap-3">
          <div className="rounded-2xl border border-white/70 bg-white/75 p-4 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Total Listed</p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">{medicines.length}</p>
          </div>
          <div className="rounded-2xl border border-emerald-300/60 bg-white/75 p-4 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">In Stock</p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-700">{inStockCount}</p>
          </div>
          <div className="rounded-2xl border border-amber-300/60 bg-white/75 p-4 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-700">Limited</p>
            <p className="mt-1 text-3xl font-extrabold text-amber-600">{limitedCount}</p>
          </div>
        </aside>

        <section className="overflow-hidden rounded-3xl border border-white/75 bg-white/80 shadow-sm backdrop-blur-xl lg:col-span-9">
          <div className="flex items-center justify-between border-b border-slate-200/70 bg-white/60 px-4 py-3">
            <h2 className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
              <Pill className="h-4 w-4 text-emerald-700" />
              Medicine Availability
            </h2>
            <span className="text-xs font-medium text-slate-500">{filteredMedicines.length} found</span>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200/70 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">Brand Name</th>
                  <th className="py-3 px-5">Generic Salt / Use</th>
                  <th className="py-3 px-5">Pack</th>
                  <th className="py-3 px-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-sm">
                {filteredMedicines.length > 0 ? (
                  filteredMedicines.map((med) => <MedicineRow key={med.id} med={med} />)
                ) : (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-sm text-slate-500">
                      No medicines match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-slate-200/60 md:hidden">
            {displayedMobileMeds.length > 0 ? (
              displayedMobileMeds.map((med) => <MedicineMobileCard key={med.id} med={med} />)
            ) : (
              <div className="p-8 text-center text-sm text-slate-500">No medicines match your search.</div>
            )}

            {hasMoreMobile && (
              <div className="bg-white/50 p-3 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="w-full cursor-pointer rounded-xl border border-emerald-700/25 bg-white/85 py-2 text-xs font-semibold text-emerald-900 hover:bg-white"
                >
                  Show More ({filteredMedicines.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>

    <footer className="mt-6 hidden border-t border-white/70 bg-white/75 px-6 py-4 backdrop-blur-xl md:block">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between text-xs text-slate-600">
        <p>© {STORE_INFO.name}. Compliant with UPFSDA Circular {STORE_INFO.circularRef}.</p>
        <button
          type="button"
          onClick={() => setIsAdminOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-700/25 bg-emerald-500/15 px-4 py-2 font-semibold text-emerald-950 hover:bg-emerald-500/25"
        >
          <Lock className="h-3.5 w-3.5 text-emerald-700" />
          Store Owner Login
        </button>
      </div>
    </footer>

    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-white/70 bg-white/85 px-3 py-2 backdrop-blur-xl md:hidden">
      <a
        href={`tel:${STORE_INFO.phone}`}
        className="flex flex-col items-center justify-center rounded-lg py-1 text-[10px] font-semibold text-emerald-800 hover:bg-emerald-500/10"
      >
        <Phone className="mb-0.5 h-4 w-4" />
        Call Store
      </a>
      <button
        type="button"
        onClick={() => setIsMobileInfoOpen((prev) => !prev)}
        className="flex cursor-pointer flex-col items-center justify-center rounded-lg py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100"
      >
        <QrCode className="mb-0.5 h-4 w-4" />
        Scan & Info
      </button>
      <button
        type="button"
        onClick={() => setIsAdminOpen(true)}
        className="flex cursor-pointer flex-col items-center justify-center rounded-lg py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100"
      >
        <Lock className="mb-0.5 h-4 w-4 text-emerald-700" />
        Owner Login
      </button>
    </nav>
  </div>

  {isAdminOpen && (
    <AdminModal
      currentUrl={currentUrl}
      medicines={medicines}
      isAuthenticated={isAuthenticated}
      onAuthenticated={() => setIsAuthenticated(true)}
      onLogout={() => {
        setIsAuthenticated(false);
        setIsAdminOpen(false);
      }}
      onClose={() => setIsAdminOpen(false)}
      onAddMedicine={handleAddMedicine}
      onUpdateMedicine={handleUpdateMedicine}
      onToggleStatus={handleToggleStatus}
      onDeleteMedicine={handleDeleteMedicine}
      onPrintStandee={handlePrint}
    />
  )}
</div>
);
}
