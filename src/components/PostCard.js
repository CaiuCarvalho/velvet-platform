"use client";
import { useState } from "react";
import { Heart, Lock, Eye, MessageCircle, Play, Grid3X3, Crown, Check, Bookmark, Share2, MoreHorizontal } from "lucide-react";
import { MODELS, formatNum } from "@/lib/data";

function LockedMedia({ post, onClick }) {
  const model = MODELS.find(m => m.id === post.modelId);
  const isVideo = post.type === "video";
  const isAlbum = post.type === "album";
  const labels = { premium: "Conteúdo premium", exclusive: "Conteúdo exclusivo", preview: "Prévia disponível" };

  if (!post.locked) {
    return (
      <div
        onClick={onClick}
        className="w-full rounded-xl relative cursor-pointer overflow-hidden flex items-center justify-center"
        style={{ aspectRatio: isVideo ? "16/9" : "4/5", background: post.gradient }}
      >
        <div className="absolute inset-0 opacity-80" style={{ background: post.gradient }} />
        {isVideo && (
          <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center z-[2]" style={{ backdropFilter: "blur(8px)" }}>
            <Play size={24} color="#fff" fill="#fff" />
          </div>
        )}
        {post.lockLevel === "free" && (
          <div className="absolute top-3 left-3 bg-[#34d39922] text-[#34d399] text-[11px] px-2.5 py-1 rounded-md font-semibold z-[2]">
            GRÁTIS
          </div>
        )}
        {isAlbum && (
          <div className="absolute top-3 right-3 bg-black/40 text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 z-[2]">
            <Grid3X3 size={13} /> {post.albumCount} fotos
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="w-full rounded-xl relative cursor-pointer overflow-hidden flex items-center justify-center"
      style={{ aspectRatio: isVideo ? "16/9" : "4/5", background: post.gradient }}
    >
      <div className="absolute inset-0" style={{ background: post.gradient }} />
      <div className="absolute inset-0 bg-black/55" style={{ backdropFilter: "blur(24px)" }} />
      <div className="flex flex-col items-center gap-3 z-[2] p-5">
        <div className="w-[52px] h-[52px] rounded-full bg-white/5 flex items-center justify-center border border-white/10">
          <Lock size={22} color="#fff" />
        </div>
        <span className="text-white text-sm font-semibold font-outfit">
          {labels[post.lockLevel] || "Desbloqueie para ver"}
        </span>
        <span className="text-white/65 text-xs text-center">
          Assine {model?.name?.split(" ")[0]} por R${model?.price}/mês
        </span>
      </div>
      {post.lockLevel === "exclusive" && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-[#c084fc] to-[#f472b6] text-white text-[11px] px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 z-[3]">
          <Crown size={12} /> EXCLUSIVO
        </div>
      )}
      {isAlbum && (
        <div className="absolute top-3 left-3 bg-black/40 text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 z-[3]">
          <Grid3X3 size={13} /> {post.albumCount} fotos
        </div>
      )}
    </div>
  );
}

export default function PostCard({ post, onModelClick, onSubscribe, onAuthPrompt, isLoggedIn }) {
  const model = MODELS.find(m => m.id === post.modelId);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-[#111113] border border-white/[0.04] rounded-2xl overflow-hidden transition-all">
      <div className="p-3.5 px-4 pb-2.5 flex items-center justify-between">
        <div onClick={() => onModelClick(model)} className="flex items-center gap-2.5 cursor-pointer">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[13px] font-outfit shrink-0"
            style={{ background: `linear-gradient(135deg, ${model.color}, ${model.color}88)` }}
          >
            {model.avatar}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-white text-sm font-semibold font-outfit">{model.name}</span>
              {model.verified && (
                <div className="w-[15px] h-[15px] rounded-full bg-[#c084fc] flex items-center justify-center">
                  <Check size={9} color="#fff" strokeWidth={3} />
                </div>
              )}
            </div>
            <span className="text-[#666] text-xs">{model.handle} · {post.time}</span>
          </div>
        </div>
        <button className="bg-transparent border-none text-[#666] cursor-pointer p-1">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {post.caption && (
        <p className="px-4 pb-2.5 text-[#ccc] text-sm leading-relaxed m-0">{post.caption}</p>
      )}

      {post.tags && (
        <div className="px-4 pb-2.5 flex gap-1.5 flex-wrap">
          {post.tags.map((tag, i) => (
            <span key={i} className="bg-white/[0.03] text-[#888] text-xs px-2.5 py-0.5 rounded-full">#{tag}</span>
          ))}
        </div>
      )}

      <div className="px-4">
        <LockedMedia
          post={post}
          onClick={() => post.locked ? (isLoggedIn ? onSubscribe(model) : onAuthPrompt()) : null}
        />
      </div>

      <div className="p-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => { if (!isLoggedIn) return onAuthPrompt(); setLiked(!liked); }}
            className="bg-transparent border-none cursor-pointer flex items-center gap-1.5 text-[13px] p-0 transition-all"
            style={{ color: liked ? "#f472b6" : "#888" }}
          >
            <Heart size={18} fill={liked ? "#f472b6" : "none"} /> {formatNum(post.likes + (liked ? 1 : 0))}
          </button>
          <button className="bg-transparent border-none cursor-pointer flex items-center gap-1.5 text-[#888] text-[13px] p-0">
            <MessageCircle size={18} /> {formatNum(post.comments)}
          </button>
          <span className="flex items-center gap-1.5 text-[#555] text-[13px]">
            <Eye size={16} /> {formatNum(post.views)}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => { if (!isLoggedIn) return onAuthPrompt(); setSaved(!saved); }}
            className="bg-transparent border-none cursor-pointer p-0 transition-all"
            style={{ color: saved ? "#c084fc" : "#888" }}
          >
            <Bookmark size={18} fill={saved ? "#c084fc" : "none"} />
          </button>
          <button className="bg-transparent border-none cursor-pointer text-[#888] p-0">
            <Share2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
