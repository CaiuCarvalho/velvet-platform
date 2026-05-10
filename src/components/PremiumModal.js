"use client";
import { Crown, Check } from "lucide-react";

const BENEFITS = [
  ["Desbloqueie até 50 conteúdos premium/mês", "#c084fc"],
  ["Acesso parcial a todas as criadoras", "#f472b6"],
  ["Prioridade em novos conteúdos", "#fb923c"],
  ["Badge exclusivo de membro premium", "#facc15"],
  ["Sem anúncios em toda a plataforma", "#34d399"],
];

export default function PremiumModal({ onClose }) {
  return (
    <div onClick={onClose} className="fixed inset-0 z-[9990] bg-black/80 flex items-center justify-center" style={{ backdropFilter: "blur(12px)" }}>
      <div onClick={e => e.stopPropagation()} className="bg-[#111113] border border-[#c084fc33] rounded-[20px] p-9 max-w-[420px] w-[90%] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#c084fc] via-[#f472b6] to-[#fb923c]" />
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#c084fc] to-[#f472b6] flex items-center justify-center mx-auto mb-4">
            <Crown size={24} color="#fff" />
          </div>
          <h2 className="text-white text-[22px] font-bold font-outfit mb-1.5">Premium Global</h2>
          <p className="text-[#888] text-[13px]">Acesso expandido a todo o conteúdo da plataforma</p>
        </div>

        <div className="flex flex-col gap-2.5 mb-6">
          {BENEFITS.map(([text, color], i) => (
            <div key={i} className="flex items-center gap-2.5 p-2.5 px-3.5 bg-[#1a1a1c] rounded-[10px]">
              <Check size={16} color={color} />
              <span className="text-[#ccc] text-[13px]">{text}</span>
            </div>
          ))}
        </div>

        <div className="text-center mb-5">
          <span className="text-[#888] text-[13px]">A partir de</span>
          <div className="text-white text-[32px] font-extrabold font-outfit">
            R$79,90<span className="text-sm font-normal text-[#888]">/mês</span>
          </div>
        </div>

        <button className="w-full py-3.5 bg-gradient-to-r from-[#c084fc] to-[#f472b6] text-white border-none rounded-xl text-[15px] font-semibold cursor-pointer font-outfit hover:opacity-90 transition-opacity">
          Tornar-se Premium
        </button>
        <button onClick={onClose} className="w-full py-2.5 bg-transparent text-[#666] border-none text-[13px] cursor-pointer mt-2 font-outfit">
          Agora não
        </button>
      </div>
    </div>
  );
}
