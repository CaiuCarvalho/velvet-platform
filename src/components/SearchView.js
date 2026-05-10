"use client";
import { useState } from "react";
import { Search, Check } from "lucide-react";
import { MODELS, CATEGORIES } from "@/lib/data";

export default function SearchView({ onModelClick }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered = MODELS.filter(m =>
    (query === "" || m.name.toLowerCase().includes(query.toLowerCase()) || m.tags.some(t => t.includes(query.toLowerCase()))) &&
    (activeCategory === "Todos" || m.tags.some(t => t.toLowerCase().includes(activeCategory.toLowerCase())))
  );

  return (
    <div className="p-5">
      <div className="relative mb-5">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#666]" />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar criadoras, tags..."
          className="w-full py-3 px-4 pl-[42px] bg-[#111113] border border-white/5 rounded-xl text-white text-sm outline-none font-outfit"
        />
      </div>

      <div className="flex gap-1.5 mb-5 overflow-x-auto pb-1">
        {CATEGORIES.slice(0, 6).map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="rounded-full py-1.5 px-4 text-xs font-medium cursor-pointer whitespace-nowrap font-outfit transition-all"
            style={{
              background: activeCategory === cat ? "rgba(192,132,252,0.13)" : "#1a1a1c",
              color: activeCategory === cat ? "#c084fc" : "#888",
              border: `1px solid ${activeCategory === cat ? "rgba(192,132,252,0.27)" : "rgba(255,255,255,0.04)"}`,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <h3 className="text-white text-base font-semibold font-outfit mb-4">
        {query ? `Resultados para "${query}"` : "Criadoras populares"}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map(model => (
          <div
            key={model.id}
            onClick={() => onModelClick(model)}
            className="bg-[#111113] border border-white/[0.04] rounded-[14px] overflow-hidden cursor-pointer hover:border-white/10 transition-all"
          >
            <div className="h-20" style={{ background: `linear-gradient(135deg, ${model.color}33, ${model.color}11)` }} />
            <div className="p-4 -mt-7">
              <div
                className="w-[52px] h-[52px] rounded-full flex items-center justify-center text-white font-extrabold text-base font-outfit border-[3px] border-[#111113] mb-2.5"
                style={{ background: `linear-gradient(135deg, ${model.color}, ${model.color}88)` }}
              >
                {model.avatar}
              </div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-white text-[15px] font-semibold font-outfit">{model.name}</span>
                {model.verified && (
                  <div className="w-[15px] h-[15px] rounded-full bg-[#c084fc] flex items-center justify-center">
                    <Check size={9} color="#fff" strokeWidth={3} />
                  </div>
                )}
              </div>
              <p className="text-[#888] text-xs mb-2.5">{model.handle} · {model.followers} seguidores</p>
              <div className="flex gap-1">
                {model.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] py-0.5 px-2 rounded-[10px] font-medium"
                    style={{ background: `${model.color}15`, color: model.color }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
