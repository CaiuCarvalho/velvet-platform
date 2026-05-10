"use client";
import { Shield } from "lucide-react";

export default function AgeGate({ onConfirm }) {
  return (
    <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center" style={{ backdropFilter: "blur(20px)" }}>
      <div className="bg-[#111113] border border-white/5 rounded-[20px] p-12 max-w-[420px] w-[90%] text-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c084fc] to-[#f472b6] flex items-center justify-center mx-auto mb-6">
          <Shield size={28} color="#fff" />
        </div>
        <h2 className="text-white text-[22px] font-semibold mb-2 font-outfit">Verificação de idade</h2>
        <p className="text-[#888] text-sm leading-relaxed mb-8">
          Este site contém conteúdo exclusivo para maiores de 18 anos. Ao continuar, você confirma ter idade legal.
        </p>
        <button
          onClick={onConfirm}
          className="w-full py-3.5 bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-white border-none rounded-xl text-[15px] font-semibold cursor-pointer font-outfit tracking-wide hover:opacity-90 transition-opacity"
        >
          Sou maior de 18 anos
        </button>
        <p className="text-[#555] text-xs mt-4">
          Ao entrar, você concorda com os Termos de Uso e Política de Privacidade.
        </p>
      </div>
    </div>
  );
}
