"use client";

import { useState, useEffect } from "react";
import { Influencer, NewInfluencer, STAVY, Stav } from "@/types";

interface Props {
  influencer?: Influencer | null;
  defaultStav?: Stav;
  onSave: (data: NewInfluencer) => Promise<void>;
  onClose: () => void;
}

const EMPTY: NewInfluencer = {
  datumOsloveni: "",
  jmeno: "",
  kanal: "",
  urlProfilu: "",
  pocetSledujicich: undefined,
  email: "",
  stav: "K oslovení",
  typSpoluprace: "Barter + slevový kód",
  kodKuponu: "",
  utmKampan: "",
  datumPublikace: "",
  typObsahu: "",
  naklady: undefined,
  objednavky: undefined,
  trzby: undefined,
  prumernaObjednavka: undefined,
  roi: undefined,
  poznamky: "",
};

export default function InfluencerModal({ influencer, defaultStav, onSave, onClose }: Props) {
  const [form, setForm] = useState<NewInfluencer>(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (influencer) {
      setForm({ ...influencer });
    } else {
      setForm({ ...EMPTY, stav: defaultStav ?? "K oslovení" });
    }
  }, [influencer, defaultStav]);

  function set(field: keyof NewInfluencer, value: string | number | null | undefined) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {influencer ? "Upravit influencera" : "Přidat influencera"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Základní info */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Datum oslovení">
              <input type="text" placeholder="07.10.2025" value={form.datumOsloveni ?? ""} onChange={(e) => set("datumOsloveni", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Stav">
              <select value={form.stav ?? "K oslovení"} onChange={(e) => set("stav", e.target.value)} className={inputCls}>
                {STAVY.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Jméno / přezdívka">
              <input value={form.jmeno ?? ""} onChange={(e) => set("jmeno", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Kanál (název profilu)">
              <input value={form.kanal ?? ""} onChange={(e) => set("kanal", e.target.value)} className={inputCls} />
            </Field>
          </div>

          <Field label="URL profilu">
            <input type="url" value={form.urlProfilu ?? ""} onChange={(e) => set("urlProfilu", e.target.value)} className={inputCls} placeholder="https://www.instagram.com/..." />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Počet sledujících">
              <input type="number" value={form.pocetSledujicich ?? ""} onChange={(e) => set("pocetSledujicich", e.target.value ? Number(e.target.value) : undefined)} className={inputCls} />
            </Field>
            <Field label="E-mail / kontakt">
              <input value={form.email ?? ""} onChange={(e) => set("email", e.target.value)} className={inputCls} placeholder="SZ = přes sociální sítě" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Typ spolupráce">
              <input value={form.typSpoluprace ?? ""} onChange={(e) => set("typSpoluprace", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Kód kupónu">
              <input value={form.kodKuponu ?? ""} onChange={(e) => set("kodKuponu", e.target.value)} className={inputCls} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="UTM kampaň">
              <input value={form.utmKampan ?? ""} onChange={(e) => set("utmKampan", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Datum publikace">
              <input value={form.datumPublikace ?? ""} onChange={(e) => set("datumPublikace", e.target.value)} className={inputCls} />
            </Field>
          </div>

          <Field label="Typ obsahu">
            <input value={form.typObsahu ?? ""} onChange={(e) => set("typObsahu", e.target.value)} className={inputCls} />
          </Field>

          {/* Výsledky */}
          <div className="pt-2 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Výsledky spolupráce</p>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Náklady (Kč)">
                <input type="number" value={form.naklady ?? ""} onChange={(e) => set("naklady", e.target.value ? Number(e.target.value) : undefined)} className={inputCls} />
              </Field>
              <Field label="Objednávky (ks)">
                <input type="number" value={form.objednavky ?? ""} onChange={(e) => set("objednavky", e.target.value ? Number(e.target.value) : undefined)} className={inputCls} />
              </Field>
              <Field label="Tržby (Kč)">
                <input type="number" value={form.trzby ?? ""} onChange={(e) => set("trzby", e.target.value ? Number(e.target.value) : undefined)} className={inputCls} />
              </Field>
              <Field label="Průměrná objednávka (Kč)">
                <input type="number" value={form.prumernaObjednavka ?? ""} onChange={(e) => set("prumernaObjednavka", e.target.value ? Number(e.target.value) : undefined)} className={inputCls} />
              </Field>
              <Field label="ROI (%)">
                <input type="number" step="0.1" value={form.roi ?? ""} onChange={(e) => set("roi", e.target.value ? Number(e.target.value) : undefined)} className={inputCls} />
              </Field>
            </div>
          </div>

          <Field label="Poznámky">
            <textarea rows={3} value={form.poznamky ?? ""} onChange={(e) => set("poznamky", e.target.value)} className={inputCls + " resize-none"} />
          </Field>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm font-medium">
              Zrušit
            </button>
            <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-lg bg-[#e7302a] hover:bg-[#cb0000] text-white transition-colors text-sm font-medium disabled:opacity-60">
              {saving ? "Ukládám…" : "Uložit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e7302a]/30 focus:border-[#e7302a]";
