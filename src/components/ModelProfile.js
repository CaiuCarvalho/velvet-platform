"use client";
import { useState } from "react";
import { Crown, Check, Camera } from "lucide-react";
import { POSTS } from "@/lib/data";
import PostCard from "./PostCard";

export default function ModelProfile({ model, onBack, onSubscribe, onAuthPrompt, isLoggedIn }) {
  const [tab, setTab] = useState("posts");
  const modelPosts = POSTS.filter(p => p.modelId === model.id);

  return (
    <div>
      <div
        className="h-[180px] relative rounded-b-[20px]"
        style={{ background: `linear-gradient(135deg, ${model.color}44, ${model.color}11)` }}
      >
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-black/40 border-none text-white rounded-[10px] py-2 px-3 cursor-pointer flex items-center gap-1.5 text-[13px] font-outfit"
          style={{ backdropFilter: "blur(8px)" }}
        >
          ← Voltar
        </button>
      </div>

      <div className="px-5 -mt-10">
        <div className="flex items-end justify-between mb-4">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-white font-extrabold text-2xl font-outfit border-4 border-[#0a0a0b]"
            style={{ background: `linear-gradient(135deg, ${model.color}, ${model.color}88)` }}
          >
            {model.avatar}
          </div>
          <button
            onClick={() => isLoggedIn ? onSubscribe(model) : onAuthPrompt()}
            className="bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-white border-none rounded-[10px] py-2.5 px-5 text-sm font-semibold cursor-pointer font-outfit flex items-center gap-1.5 hover:opacity-90 transition-opacity"
          >
            <Crown size={15} /> Assinar R${model.price}/mês
          </button>
        </div>

        <div className="flex items-center gap-2 mb-1.5">
          <h2 className="text-white text-xl font-bold font-outfit m-0">{model.name}</h2>
          {model.verified && (
            <div className="w-[18px] h-[18px] rounded-full bg-[#c084fc] flex items-center justify-center">
              <Check size={11} color="#fff" strokeWidth={3} />
            </div>
          )}
        </div>
        <p className="text-[#888] text-[13px] mb-3">{model.handle}</p>
        <p className="text-[#ccc] text-sm leading-relaxed mb-4">{model.bio}</p>

        <div className="flex gap-6 mb-5">
          {[["Posts", model.posts], ["Seguidores", model.followers], ["Curtidas", model.likes]].map(([label, val]) => (
            <div key={label}>
              <div className="text-white text-base font-bold font-outfit">{val}</div>
              <div className="text-[#666] text-xs">{label}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-1.5 mb-5 flex-wrap">
          {model.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs py-1 px-3 rounded-full font-medium"
              style={{ background: `${model.color}18`, color: model.color }}
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex border-b border-white/[0.04] mb-4">
          {["posts", "media", "likes"].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-3 bg-transparent border-none text-[13px] font-semibold cursor-pointer capitalize font-outfit transition-all"
              style={{
                borderBottom: tab === t ? "2px solid #c084fc" : "2px solid transparent",
                color: tab === t ? "#fff" : "#666",
              }}
            >
              {t === "posts" ? "Posts" : t === "media" ? "Mídia" : "Curtidas"}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4 pb-[100px]">
          {modelPosts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onModelClick={() => {}}
              onSubscribe={onSubscribe}
              onAuthPrompt={onAuthPrompt}
              isLoggedIn={isLoggedIn}
            />
          ))}
          {modelPosts.length === 0 && (
            <div className="text-center py-10 text-[#555]">
              <Camera size={32} className="mb-3 opacity-50" />
              <p className="text-sm">Nenhum post ainda</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
