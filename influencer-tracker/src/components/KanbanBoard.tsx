"use client";

import { useState, useCallback, useEffect } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { Influencer, NewInfluencer, STAVY, Stav } from "@/types";
import KanbanColumn from "./KanbanColumn";
import InfluencerModal from "./InfluencerModal";
import InfluencerCard from "./InfluencerCard";

export default function KanbanBoard() {
  const [items, setItems] = useState<Influencer[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [modal, setModal] = useState<{ open: boolean; influencer?: Influencer; defaultStav?: Stav }>({ open: false });

  useEffect(() => {
    fetch("/api/influencers")
      .then((r) => r.json())
      .then((data) => setItems(data))
      .finally(() => setLoading(false));
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const byStav = useCallback(
    (stav: Stav) => items.filter((i) => i.stav === stav),
    [items]
  );

  const activeInfluencer = activeId ? items.find((i) => i.id === activeId) : null;

  function handleDragStart({ active }: DragStartEvent) {
    setActiveId(active.id as number);
  }

  function handleDragOver({ active, over }: DragOverEvent) {
    if (!over) return;
    const activeItem = items.find((i) => i.id === active.id);
    if (!activeItem) return;

    // over is a column (stav string)
    if (STAVY.includes(over.id as Stav)) {
      const newStav = over.id as Stav;
      if (activeItem.stav !== newStav) {
        setItems((prev) =>
          prev.map((i) => (i.id === activeItem.id ? { ...i, stav: newStav } : i))
        );
      }
      return;
    }

    // over is another card
    const overItem = items.find((i) => i.id === over.id);
    if (!overItem) return;

    if (activeItem.stav !== overItem.stav) {
      setItems((prev) =>
        prev.map((i) => (i.id === activeItem.id ? { ...i, stav: overItem.stav } : i))
      );
    }
  }

  async function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null);
    if (!over) return;

    const activeItem = items.find((i) => i.id === active.id);
    if (!activeItem) return;

    // Reorder within column
    const overItem = items.find((i) => i.id === over.id);
    if (overItem && activeItem.id !== overItem.id && activeItem.stav === overItem.stav) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((i) => i.id === active.id);
        const newIndex = prev.findIndex((i) => i.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }

    // Persist stav change to API
    await fetch(`/api/influencers/${activeItem.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stav: activeItem.stav }),
    });
  }

  function openAdd(stav: Stav) {
    setModal({ open: true, defaultStav: stav });
  }

  function openEdit(inf: Influencer) {
    setModal({ open: true, influencer: inf });
  }

  async function handleSave(data: NewInfluencer) {
    if (modal.influencer) {
      const res = await fetch(`/api/influencers/${modal.influencer.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const updated: Influencer = await res.json();
      setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    } else {
      const res = await fetch("/api/influencers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const created: Influencer = await res.json();
      setItems((prev) => [...prev, created]);
    }
  }

  async function handleDelete(id: number) {
    await fetch(`/api/influencers/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  const totalCount = items.length;
  const activeCount = items.filter((i) => i.stav !== "Nedopadlo").length;
  const doneCount = items.filter((i) => i.stav === "Hotovo - Spolupráce").length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f6f8] flex items-center justify-center">
        <p className="text-gray-400 text-sm">Načítám…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Influencer Tracker</h1>
          <p className="text-xs text-gray-400 mt-0.5">
            {totalCount} celkem · {activeCount} aktivních · {doneCount} spolupráce
          </p>
        </div>
        <button
          onClick={() => openAdd("K oslovení")}
          className="flex items-center gap-2 bg-[#e7302a] hover:bg-[#cb0000] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <span className="text-lg leading-none">+</span>
          Přidat influencera
        </button>
      </header>

      {/* Kanban */}
      <div className="p-6 overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 min-w-max pb-4">
            {STAVY.map((stav) => (
              <KanbanColumn
                key={stav}
                stav={stav}
                influencers={byStav(stav)}
                onEdit={openEdit}
                onDelete={handleDelete}
                onAdd={openAdd}
              />
            ))}
          </div>

          <DragOverlay>
            {activeInfluencer && (
              <InfluencerCard
                influencer={activeInfluencer}
                onEdit={() => {}}
                onDelete={() => {}}
              />
            )}
          </DragOverlay>
        </DndContext>
      </div>

      {modal.open && (
        <InfluencerModal
          influencer={modal.influencer}
          defaultStav={modal.defaultStav}
          onSave={handleSave}
          onClose={() => setModal({ open: false })}
        />
      )}
    </div>
  );
}
