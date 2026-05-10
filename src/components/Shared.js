"use client";
import { Check, Zap, Crown, Home, Compass, Bell, User, Flame } from "lucide-react";
import { MODELS } from "@/lib/data";

export function SidebarSuggestions({ onModelClick, onAuthPrompt, isLoggedIn }) {
  return (
    <div className="bg-[#111113] border border-white/[0.04] rounded-2xl p-5">
      <h3 className="text-white text-[15px] font-semibold font-outfit mb-4">Criadoras em destaque</h3>
      {MODELS.slice(0, 4).map(model => (
        <div key={model.id} className="flex items-center justify-between mb-3.5">
          <div onClick={() => onModelClick(model)} className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs font-outfit shrink-0"
              style={{ background: `linear-gradient(135deg, ${model.color}, ${model.color}88)` }}
            >
              {model.avatar}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-white text-[13px] font-medium truncate">{model.name}</span>
                {model.verified && (
                  <div className="w-[13px] h-[13px] rounded-full bg-[#c084fc] flex items-center justify-center shrink-0">
                    <Check size={8} color="#fff" strokeWidth={3} />
                  </div>
                )}
              </div>
              <span className="text-[#666] text-[11px]">{model.followers} seguidores</span>
            </div>
          </div>
          <button
            onClick={() => !isLoggedIn && onAuthPrompt()}
            className="bg-[#c084fc22] text-[#c084fc] border-none rounded-lg py-1.5 px-3.5 text-xs font-semibold cursor-pointer shrink-0 font-outfit hover:opacity-90 transition-opacity"
          >
            Seguir
          </button>
        </div>
      ))}
    </div>
  );
}

export function TrendingSidebar() {
  return (
    <div className="bg-[#111113] border border-white/[0.04] rounded-2xl p-4.5 mt-4">
      <h3 className="text-white text-sm font-semibold font-outfit mb-3 flex items-center gap-1.5">
        <Flame size={15} color="#fb923c" /> Trending
      </h3>
      {["#ensaiofotografico", "#exclusivo", "#novidades", "#modelobr", "#premium"].map((tag, i) => (
        <div key={i} className="py-2" style={{ borderBottom: i < 4 ? "1px solid rgba(255,255,255,0.02)" : "none" }}>
          <span className="text-[#ccc] text-[13px]">{tag}</span>
          <span className="text-[#555] text-[11px] ml-2">{Math.floor(Math.random() * 500 + 100)} posts</span>
        </div>
      ))}
    </div>
  );
}

export function CtaBanner({ onAction, type }) {
  if (type === "signup") {
    return (
      <div className="bg-gradient-to-r from-[#c084fc]/10 to-[#f472b6]/10 border border-[#c084fc33] rounded-[14px] p-5 px-4.5 my-2 flex items-center gap-3.5">
        <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-br from-[#c084fc] to-[#f472b6] flex items-center justify-center shrink-0">
          <Zap size={20} color="#fff" />
        </div>
        <div className="flex-1">
          <p className="text-white text-sm font-semibold font-outfit mb-1">Crie sua conta gratuita</p>
          <p className="text-[#888] text-xs m-0">Desbloqueie conteúdos exclusivos e siga suas criadoras favoritas</p>
        </div>
        <button onClick={onAction} className="bg-[#c084fc] text-white border-none rounded-lg py-2 px-4 text-xs font-semibold cursor-pointer shrink-0 font-outfit hover:opacity-90 transition-opacity">
          Entrar
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-[#fb923c]/10 to-[#f472b6]/10 border border-[#fb923c33] rounded-[14px] p-5 px-4.5 my-2 flex items-center gap-3.5">
      <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-br from-[#fb923c] to-[#f472b6] flex items-center justify-center shrink-0">
        <Crown size={20} color="#fff" />
      </div>
      <div className="flex-1">
        <p className="text-white text-sm font-semibold font-outfit mb-1">Upgrade para Premium</p>
        <p className="text-[#888] text-xs m-0">Acesse até 50 conteúdos/mês de todas as criadoras</p>
      </div>
      <button onClick={onAction} className="bg-gradient-to-r from-[#fb923c] to-[#f472b6] text-white border-none rounded-lg py-2 px-4 text-xs font-semibold cursor-pointer shrink-0 font-outfit hover:opacity-90 transition-opacity">
        Ver
      </button>
    </div>
  );
}

export function MobileNav({ currentPage, setPage }) {
  const items = [
    { id: "feed", icon: Home, label: "Feed" },
    { id: "search", icon: Compass, label: "Explorar" },
    { id: "premium", icon: Crown, label: "Premium" },
    { id: "notifications", icon: Bell, label: "Alertas" },
    { id: "profile", icon: User, label: "Perfil" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0b]/95 border-t border-white/[0.04] flex z-[999] pb-[env(safe-area-inset-bottom,8px)] pt-1.5 md:hidden" style={{ backdropFilter: "blur(16px)" }}>
      {items.map(item => (
        <button
          key={item.id}
          onClick={() => setPage(item.id)}
          className="flex-1 bg-transparent border-none cursor-pointer flex flex-col items-center gap-0.5 py-2 transition-colors"
          style={{ color: currentPage === item.id ? "#c084fc" : "#666" }}
        >
          <item.icon size={20} fill={currentPage === item.id ? "rgba(192,132,252,0.13)" : "none"} />
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
