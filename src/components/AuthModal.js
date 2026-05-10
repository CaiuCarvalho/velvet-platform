"use client";
import { useState } from "react";
import { X } from "lucide-react";

export default function AuthModal({ onClose, onLogin }) {
  const [mode, setMode] = useState("login");

  return (
    <div onClick={onClose} className="fixed inset-0 z-[9990] bg-black/80 flex items-center justify-center" style={{ backdropFilter: "blur(12px)" }}>
      <div onClick={e => e.stopPropagation()} className="bg-[#111113] border border-white/5 rounded-[20px] p-10 max-w-[400px] w-[90%]">
        <div className="flex justify-between items-center mb-7">
          <h2 className="text-white text-xl font-semibold font-outfit">
            {mode === "login" ? "Entrar" : "Criar conta"}
          </h2>
          <button onClick={onClose} className="bg-transparent border-none text-[#666] cursor-pointer p-1">
            <X size={20} />
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Nome de usuário"
              className="w-full py-3 px-4 bg-[#1a1a1c] border border-white/5 rounded-[10px] text-white text-sm outline-none font-outfit"
            />
          )}
          <input
            type="email"
            placeholder="E-mail"
            className="w-full py-3 px-4 bg-[#1a1a1c] border border-white/5 rounded-[10px] text-white text-sm outline-none font-outfit"
          />
          <input
            type="password"
            placeholder="Senha"
            className="w-full py-3 px-4 bg-[#1a1a1c] border border-white/5 rounded-[10px] text-white text-sm outline-none font-outfit"
          />
          <button
            onClick={onLogin}
            className="w-full py-3.5 bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-white border-none rounded-[10px] text-[15px] font-semibold cursor-pointer mt-1 font-outfit hover:opacity-90 transition-opacity"
          >
            {mode === "login" ? "Entrar" : "Criar conta"}
          </button>
          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-white/5" />
            <span className="text-[#555] text-xs">ou</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <button className="w-full py-3 bg-[#1a1a1c] text-[#ccc] border border-white/5 rounded-[10px] text-sm cursor-pointer font-outfit hover:opacity-90 transition-opacity">
            Continuar com Google
          </button>
        </div>
        <p className="text-[#666] text-[13px] text-center mt-5">
          {mode === "login" ? "Não tem conta?" : "Já tem conta?"}{" "}
          <span
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-[#c084fc] cursor-pointer hover:underline"
          >
            {mode === "login" ? "Criar conta" : "Entrar"}
          </span>
        </p>
      </div>
    </div>
  );
}
