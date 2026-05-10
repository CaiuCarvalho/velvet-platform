"use client";
import { useState } from "react";
import { BarChart3, Users, Layers, CreditCard, PieChart, Upload, DollarSign, TrendingUp, Activity, Eye, Lock, Globe, Play, Grid3X3, Image } from "lucide-react";
import { MODELS, POSTS, formatNum } from "@/lib/data";

const STATS = [
  { label: "Receita mensal", value: "R$47.832", change: "+18.3%", icon: DollarSign, color: "#34d399" },
  { label: "Assinantes ativos", value: "2.847", change: "+12.1%", icon: Users, color: "#c084fc" },
  { label: "Novos cadastros", value: "486", change: "+24.7%", icon: TrendingUp, color: "#60a5fa" },
  { label: "Taxa de conversão", value: "6.8%", change: "+1.2%", icon: Activity, color: "#f472b6" },
];

const TABS = [
  ["overview", "Visão geral", BarChart3],
  ["models", "Criadoras", Users],
  ["content", "Conteúdo", Layers],
  ["subscriptions", "Assinaturas", CreditCard],
  ["analytics", "Analytics", PieChart],
];

export default function AdminDashboard({ onBack }) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-7">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="bg-[#1a1a1c] border border-white/5 text-[#ccc] rounded-[10px] py-2 px-3.5 cursor-pointer text-[13px] font-outfit">
            ← Voltar
          </button>
          <h1 className="text-white text-[22px] font-bold font-outfit m-0">Painel admin</h1>
        </div>
        <button className="bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-white border-none rounded-[10px] py-2.5 px-4.5 text-[13px] font-semibold cursor-pointer font-outfit flex items-center gap-1.5">
          <Upload size={15} /> Upload
        </button>
      </div>

      <div className="flex gap-1.5 mb-6 overflow-x-auto pb-1">
        {TABS.map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className="rounded-[10px] py-2 px-4 text-[13px] font-medium cursor-pointer font-outfit flex items-center gap-1.5 whitespace-nowrap transition-all"
            style={{
              background: activeTab === id ? "rgba(192,132,252,0.13)" : "#1a1a1c",
              color: activeTab === id ? "#c084fc" : "#888",
              border: `1px solid ${activeTab === id ? "rgba(192,132,252,0.27)" : "rgba(255,255,255,0.04)"}`,
            }}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {STATS.map((stat, i) => (
          <div key={i} className="bg-[#111113] border border-white/[0.04] rounded-[14px] p-4.5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[#888] text-[13px]">{stat.label}</span>
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${stat.color}15` }}
              >
                <stat.icon size={16} color={stat.color} />
              </div>
            </div>
            <div className="text-white text-2xl font-bold font-outfit">{stat.value}</div>
            <span className="text-[#34d399] text-xs font-semibold">{stat.change}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-[#111113] border border-white/[0.04] rounded-[14px] p-4.5">
          <h3 className="text-white text-[15px] font-semibold font-outfit mb-4">Criadoras top</h3>
          {MODELS.slice(0, 4).map((model, i) => (
            <div
              key={model.id}
              className="flex items-center justify-between py-2.5"
              style={{ borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.03)" : "none" }}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-[#555] text-xs w-4">{i + 1}</span>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-[11px] font-outfit"
                  style={{ background: `linear-gradient(135deg, ${model.color}, ${model.color}88)` }}
                >
                  {model.avatar}
                </div>
                <div>
                  <div className="text-white text-[13px] font-medium">{model.name}</div>
                  <div className="text-[#666] text-[11px]">{model.followers} seguidores</div>
                </div>
              </div>
              <span className="text-[#34d399] text-[13px] font-semibold">
                R${Math.floor(Math.random() * 15000 + 5000)}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-[#111113] border border-white/[0.04] rounded-[14px] p-4.5">
          <h3 className="text-white text-[15px] font-semibold font-outfit mb-4">Conteúdo recente</h3>
          {POSTS.slice(0, 5).map((post, i) => {
            const model = MODELS.find(m => m.id === post.modelId);
            return (
              <div
                key={post.id}
                className="flex items-center justify-between py-2.5"
                style={{ borderBottom: i < 4 ? "1px solid rgba(255,255,255,0.03)" : "none" }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: post.gradient }}
                  >
                    {post.type === "video" ? <Play size={14} color="#fff" /> : post.type === "album" ? <Grid3X3 size={14} color="#fff" /> : <Image size={14} color="#fff" />}
                  </div>
                  <div>
                    <div className="text-white text-[13px] font-medium">{model.name.split(" ")[0]}</div>
                    <div className="text-[#666] text-[11px] flex items-center gap-1">
                      {post.locked ? <Lock size={10} /> : <Globe size={10} />}
                      {post.lockLevel} · {post.time}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[#888] text-xs">
                  <Eye size={12} /> {formatNum(post.views)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 bg-[#111113] border border-white/[0.04] rounded-[14px] p-4.5">
        <h3 className="text-white text-[15px] font-semibold font-outfit mb-4">Gerenciar conteúdo</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                {["Tipo", "Criadora", "Status", "Views", "Likes", "Nível"].map(h => (
                  <th key={h} className="py-2.5 px-3 text-[#666] font-medium text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {POSTS.slice(0, 6).map(post => {
                const model = MODELS.find(m => m.id === post.modelId);
                const statusColors = { free: "#34d399", preview: "#60a5fa", premium: "#c084fc", exclusive: "#f472b6" };
                return (
                  <tr key={post.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.02)" }}>
                    <td className="py-2.5 px-3 text-[#ccc]">
                      {post.type === "video" ? "🎬" : post.type === "album" ? "📷" : "🖼️"} {post.type}
                    </td>
                    <td className="py-2.5 px-3 text-white">{model.name.split(" ")[0]}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold"
                        style={{
                          background: post.locked ? "rgba(255,255,255,0.03)" : "rgba(52,211,153,0.1)",
                          color: post.locked ? "#888" : "#34d399",
                        }}
                      >
                        {post.locked ? "Bloqueado" : "Público"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#888]">{formatNum(post.views)}</td>
                    <td className="py-2.5 px-3 text-[#888]">{formatNum(post.likes)}</td>
                    <td className="py-2.5 px-3">
                      <span className="text-xs font-medium" style={{ color: statusColors[post.lockLevel] }}>
                        {post.lockLevel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
