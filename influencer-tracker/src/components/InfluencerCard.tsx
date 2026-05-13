"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Influencer } from "@/types";

interface Props {
  influencer: Influencer;
  onEdit: (inf: Influencer) => void;
  onDelete: (id: number) => void;
}

function formatFollowers(n: number | null | undefined): string {
  if (!n) return "";
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return String(n);
}

export default function InfluencerCard({ influencer, onEdit, onDelete }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: influencer.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const hasResults = influencer.trzby || influencer.objednavky;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-3.5 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow group"
      {...attributes}
      {...listeners}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <p className="font-semibold text-sm text-gray-900 truncate">
            {influencer.jmeno || influencer.kanal || "—"}
          </p>
          {influencer.kanal && influencer.jmeno && (
            <p className="text-xs text-gray-400 truncate">{influencer.kanal}</p>
          )}
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" onPointerDown={(e) => e.stopPropagation()}>
          <button
            onClick={() => onEdit(influencer)}
            className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600"
            title="Upravit"
          >
            <PencilIcon />
          </button>
          <button
            onClick={() => {
              if (confirm(`Smazat ${influencer.jmeno || influencer.kanal}?`)) {
                onDelete(influencer.id);
              }
            }}
            className="p-1 rounded hover:bg-red-50 text-gray-400 hover:text-red-500"
            title="Smazat"
          >
            <TrashIcon />
          </button>
        </div>
      </div>

      {/* URL + followers */}
      <div className="flex items-center gap-2 mb-2">
        {influencer.urlProfilu && (
          <a
            href={influencer.urlProfilu}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#e7302a] hover:underline truncate"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
          >
            {influencer.urlProfilu.replace("https://www.", "").replace("https://", "").split("/")[0]}
          </a>
        )}
        {influencer.pocetSledujicich && (
          <span className="text-xs text-gray-400 shrink-0">
            {formatFollowers(influencer.pocetSledujicich)} sledujících
          </span>
        )}
      </div>

      {/* Kupon */}
      {influencer.kodKuponu && (
        <div className="mb-2">
          <span className="inline-block text-xs bg-gray-100 text-gray-600 rounded px-1.5 py-0.5 font-mono">
            {influencer.kodKuponu}
          </span>
        </div>
      )}

      {/* Výsledky */}
      {hasResults && (
        <div className="flex gap-3 pt-2 border-t border-gray-50 mt-2 text-xs text-gray-500">
          {influencer.trzby && (
            <span>Tržby: <strong className="text-gray-700">{influencer.trzby.toLocaleString("cs")} Kč</strong></span>
          )}
          {influencer.roi && (
            <span>ROI: <strong className={influencer.roi >= 0 ? "text-green-600" : "text-red-500"}>{influencer.roi}%</strong></span>
          )}
        </div>
      )}

      {/* Poznámky */}
      {influencer.poznamky && (
        <p className="text-xs text-gray-400 mt-2 line-clamp-2">{influencer.poznamky}</p>
      )}

      {/* Datum */}
      {influencer.datumOsloveni && (
        <p className="text-xs text-gray-300 mt-2">{influencer.datumOsloveni}</p>
      )}
    </div>
  );
}

function PencilIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}
