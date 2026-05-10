"use client";
import { useState } from "react";
import { X, Shield, Check } from "lucide-react";

export default function SubscribeModal({ model, onClose }) {
  const [selected, setSelected] = useState("monthly");
  const plans = [
    { id: "monthly", label: "Mensal", price: model.price, period: "/mês", badge: null },
    { id: "quarterly", label: "Trimestral", price: (model.price * 2.7).toFixed(2), period: "/3 meses", badge: "10% OFF" },
    { id: "annual", label: "Anual", price: (model.price * 9.5).toFixed(2), period: "/ano", badge: "20% OFF" },
  ];

  return (
    <div onClick={onClose} className="fixed inset-0 z-[9990] bg-black/80 flex items-center justify-center" style={{ backdropFilter: "blur(12px)" }}>
      <div onClick={e => e.stopPropagation()} className="bg-[#111113] border border-white/5 rounded-[20px] p-9 max-w-[420px] w-[90%] relative">
        <button onClick={onClose} className="absolute top-4 right-4 bg-transparent border-none text-[#666] cursor-pointer">
          <X size={18} />
        </button>
        <div className="flex items-center gap-3.5 mb-6">
          <div
            className="w-[50px] h-[50px] rounded-full flex items-center justify-center text-white font-bold text-base font-outfit"
            style={{ background: `linear-gradient(135deg, ${model.color}, ${model.color}88)` }}
          >
            {model.avatar}
          </div>
          <div>
            <h3 className="text-white text-[17px] font-semibold font-outfit">{model.name}</h3>
            <p className="text-[#888] text-[13px]">Assinar conteúdo exclusivo</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 mb-6">
          {plans.map(p => (
            <div
              key={p.id}
              onClick={() => setSelected(p.id)}
              className="p-3.5 rounded-xl cursor-pointer flex justify-between items-center transition-all"
              style={{
                background: selected === p.id ? "rgba(192,132,252,0.08)" : "#1a1a1c",
                border: `1.5px solid ${selected === p.id ? "#c084fc" : "rgba(255,255,255,0.05)"}`,
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-[18px] h-[18px] rounded-full flex items-center justify-center"
                  style={{ border: `2px solid ${selected === p.id ? "#c084fc" : "#444"}` }}
                >
                  {selected === p.id && <div className="w-2.5 h-2.5 rounded-full bg-[#c084fc]" />}
                </div>
                <span className="text-white text-sm font-medium">{p.label}</span>
                {p.badge && (
                  <span className="bg-[#34d39922] text-[#34d399] text-[11px] px-2 py-0.5 rounded-md font-semibold">
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-white text-base font-bold">R${p.price}</span>
                <span className="text-[#666] text-xs ml-0.5">{p.period}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full py-3.5 bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-white border-none rounded-xl text-[15px] font-semibold cursor-pointer font-outfit hover:opacity-90 transition-opacity">
          Assinar agora — R${plans.find(p => p.id === selected)?.price}
        </button>
        <div className="flex items-center justify-center gap-1.5 mt-3.5">
          <Shield size={13} color="#666" />
          <span className="text-[#666] text-xs">Pagamento seguro • Cancele quando quiser</span>
        </div>
      </div>
    </div>
  );
}
