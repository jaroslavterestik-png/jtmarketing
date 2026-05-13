"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Influencer, Stav } from "@/types";
import InfluencerCard from "./InfluencerCard";

const COLUMN_COLORS: Record<Stav, string> = {
  "K oslovení": "bg-slate-100 text-slate-600",
  "První zpráva": "bg-blue-100 text-blue-700",
  "Připomenutí": "bg-amber-100 text-amber-700",
  "Jednáme": "bg-violet-100 text-violet-700",
  "Hotovo - Spolupráce": "bg-green-100 text-green-700",
  "Nedopadlo": "bg-red-100 text-red-600",
};

interface Props {
  stav: Stav;
  influencers: Influencer[];
  onEdit: (inf: Influencer) => void;
  onDelete: (id: number) => void;
  onAdd: (stav: Stav) => void;
}

export default function KanbanColumn({ stav, influencers, onEdit, onDelete, onAdd }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: stav });

  return (
    <div className="flex flex-col w-72 shrink-0">
      {/* Column header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${COLUMN_COLORS[stav]}`}>
            {stav}
          </span>
          <span className="text-xs text-gray-400 font-medium">{influencers.length}</span>
        </div>
        <button
          onClick={() => onAdd(stav)}
          className="w-6 h-6 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors text-lg leading-none"
          title="Přidat"
        >
          +
        </button>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={`flex-1 min-h-16 rounded-xl p-2 space-y-2 kanban-column overflow-y-auto transition-colors ${
          isOver ? "bg-gray-200/60" : "bg-gray-100/50"
        }`}
      >
        <SortableContext items={influencers.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          {influencers.map((inf) => (
            <InfluencerCard
              key={inf.id}
              influencer={inf}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </SortableContext>

        {influencers.length === 0 && (
          <div className="flex items-center justify-center h-16 text-xs text-gray-300">
            Žádní influenceři
          </div>
        )}
      </div>
    </div>
  );
}
