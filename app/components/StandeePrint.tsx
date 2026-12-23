"use client";

import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { ShieldCheck, Globe, UserCheck } from "lucide-react";
import type { StoreInfo } from "../types";
import { formatDateIN } from "../store";

interface StandeePrintProps {
  store: StoreInfo;
  currentUrl: string;
  lastUpdated: string;
}

export const StandeePrint = React.memo(function StandeePrint({
  store,
  currentUrl,
  lastUpdated,
}: StandeePrintProps) {
  return (
    <div className="hidden print:flex print:items-center print:justify-center print:w-full print:min-h-screen print:p-3">
      <div className="relative w-full max-w-[168mm] overflow-hidden rounded-[28px] border border-emerald-900/20 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-800 p-6 text-white">
        {/* Soft Ambient Glass Orbs */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-300/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-amber-300/15 blur-2xl" />

        {/* Frosted Standee Frame */}
        <div className="relative rounded-[22px] border border-white/30 bg-white/90 p-6 text-slate-900 backdrop-blur-md">
          {/* Top Compliance Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-emerald-900/10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-50">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              UPFSDA Compliant
            </span>
            <span className="rounded-full border border-emerald-800/20 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-900">
              Circular {store.circularRef}
            </span>
          </div>

          {/* Store Identity */}
          <div className="mt-4 text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-emerald-950">
              {store.name}
            </h1>
            <p className="text-xs font-medium text-emerald-800/80 mt-0.5">
              {store.tagline} • Proprietor:{" "}
              <strong className="text-slate-900">{store.proprietor}</strong>
            </p>
            <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
              {store.address}
            </p>
          </div>

          {/* Glass Licence Grid */}
          <div className="mt-4 grid grid-cols-2 gap-3 text-left">
            <div className="rounded-2xl border border-emerald-900/15 bg-white/80 p-3 border-l-4 border-l-amber-500">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Form 20 Licence
              </p>
              <p className="font-mono text-xs font-bold text-slate-900 mt-0.5">
                {store.dlForm20}
              </p>
              <p className="text-[10px] font-semibold text-emerald-700 mt-0.5">
                Valid till {store.dlForm20ValidTill}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-900/15 bg-white/80 p-3 border-l-4 border-l-emerald-600">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Form 21 Licence
              </p>
              <p className="font-mono text-xs font-bold text-slate-900 mt-0.5">
                {store.dlForm21}
              </p>
              <p className="text-[10px] font-semibold text-emerald-700 mt-0.5">
                Valid till {store.dlForm21ValidTill}
              </p>
            </div>
          </div>

          {/* Glass QR Showcase */}
          <div className="mt-5 flex flex-col items-center rounded-2xl border border-emerald-900/15 bg-linear-to-b from-emerald-50/90 to-white/95 p-5">
            <div className="rounded-2xl border border-emerald-700/25 bg-white p-3.5 shadow-sm">
              <QRCodeSVG value={currentUrl} size={196} level="H" fgColor="#064e3b" />
            </div>
            <p className="mt-3 text-base font-extrabold text-emerald-950">
              Scan for Live Medicine Stock
            </p>
            <div className="mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white/90 px-3 py-1 text-[11px] font-mono text-slate-700">
              <Globe className="w-3 h-3 shrink-0 text-emerald-700" />
              <span className="truncate">{currentUrl}</span>
            </div>
            <p className="mt-2 text-[11px] font-medium text-slate-500">
              Stock Last Updated: <strong className="text-slate-800">{formatDateIN(lastUpdated)}</strong>
            </p>
          </div>

          {/* Pharmacist Footer Strip */}
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-emerald-900/15 bg-emerald-950 px-4 py-2.5 text-white">
            <div className="flex items-center gap-2 min-w-0">
              <UserCheck className="w-4 h-4 shrink-0 text-amber-300" />
              <span className="text-xs font-semibold truncate">
                {store.pharmacist.name}
              </span>
            </div>
            <span className="shrink-0 rounded-lg bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-200">
              {store.pharmacist.uppcRegNo}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
});