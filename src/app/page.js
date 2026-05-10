"use client";
import { useState } from "react";
import { Flame, Crown, Bell, Settings, Check, Home, Compass, ChevronDown } from "lucide-react";
import { POSTS, CATEGORIES } from "@/lib/data";
import AgeGate from "@/components/AgeGate";
import AuthModal from "@/components/AuthModal";
import SubscribeModal from "@/components/SubscribeModal";
import PremiumModal from "@/components/PremiumModal";
import PostCard from "@/components/PostCard";
import ModelProfile from "@/components/ModelProfile";
import AdminDashboard from "@/components/AdminDashboard";
import SearchView from "@/components/SearchView";
import { SidebarSuggestions, TrendingSidebar, CtaBanner, MobileNav } from "@/components/Shared";

export default function HomePage() {
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showSubscribe, setShowSubscribe] = useState(null);
  const [showPremium, setShowPremium] = useState(false);
  const [page, setPage] = useState("feed");
  const [selectedModel, setSelectedModel] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Todos");

  const handleModelClick = (model) => { setSelectedModel(model); setPage("model"); };
  const handleBack = () => { setSelectedModel(null); setPage("feed"); };

  return (
    <div className="bg-[#0a0a0b] min-h-screen text-white font-outfit max-w-[100vw] overflow-hidden">
      {!ageConfirmed && <AgeGate onConfirm={() => setAgeConfirmed(true)} />}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={() => { setIsLoggedIn(true); setShowAuth(false); }} />}
      {showSubscribe && <SubscribeModal model={showSubscribe} onClose={() => setShowSubscribe(null)} />}
      {showPremium && <PremiumModal onClose={() => setShowPremium(false)} />}

      {/* HEADER */}
      <header className="sticky top-0 z-[998] bg-[#0a0a0b]/95 border-b border-white/[0.04]" style={{ backdropFilter: "blur(16px)" }}>
        <div className="max-w-[1200px] mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setPage("feed"); setSelectedModel(null); }}>
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#c084fc] to-[#f472b6] flex items-center justify-center">
              <Flame size={18} color="#fff" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-[#c084fc] to-[#f472b6] bg-clip-text text-transparent">
              Velvet
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!isLoggedIn ? (
              <>
                <button onClick={() => setShowPremium(true)} className="bg-gradient-to-r from-[#c084fc]/15 to-[#f472b6]/15 text-[#c084fc] border border-[#c084fc44] rounded-[10px] py-[7px] px-3.5 text-[13px] font-semibold cursor-pointer font-outfit flex items-center gap-1.5 hover:opacity-90 transition-opacity">
                  <Crown size={14} /> Premium
                </button>
                <button onClick={() => setShowAuth(true)} className="bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-white border-none rounded-[10px] py-[7px] px-4.5 text-[13px] font-semibold cursor-pointer font-outfit hover:opacity-90 transition-opacity">
                  Entrar
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setShowPremium(true)} className="bg-gradient-to-r from-[#c084fc]/15 to-[#f472b6]/15 text-[#c084fc] border border-[#c084fc44] rounded-[10px] py-[7px] px-3.5 text-[13px] font-semibold cursor-pointer font-outfit flex items-center gap-1.5 hover:opacity-90 transition-opacity">
                  <Crown size={14} /> Premium
                </button>
                <button className="bg-transparent border-none text-[#888] cursor-pointer p-1.5 relative">
                  <Bell size={20} />
                  <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#f472b6]" />
                </button>
                <button onClick={() => setPage("admin")} className="bg-transparent border-none text-[#888] cursor-pointer p-1.5">
                  <Settings size={20} />
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c084fc] to-[#f472b6] flex items-center justify-center font-bold text-xs cursor-pointer">
                  U
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="max-w-[1200px] mx-auto flex min-h-[calc(100vh-56px)]">
        {/* DESKTOP SIDEBAR LEFT */}
        <aside className="w-[220px] shrink-0 py-5 px-3 border-r border-white/[0.02] sticky top-14 h-[calc(100vh-56px)] overflow-y-auto hidden lg:flex flex-col">
          <nav className="flex flex-col gap-0.5">
            {[
              { id: "feed", icon: Home, label: "Feed" },
              { id: "search", icon: Compass, label: "Explorar" },
              { id: "premium", icon: Crown, label: "Premium", action: () => setShowPremium(true) },
              { id: "notifications", icon: Bell, label: "Notificações" },
              { id: "admin", icon: Settings, label: "Admin" },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => item.action ? item.action() : setPage(item.id)}
                className="rounded-[10px] py-2.5 px-3.5 text-sm cursor-pointer font-outfit flex items-center gap-2.5 transition-all text-left border-none"
                style={{
                  background: page === item.id ? "rgba(192,132,252,0.08)" : "transparent",
                  color: page === item.id ? "#c084fc" : "#aaa",
                  fontWeight: page === item.id ? 600 : 400,
                }}
              >
                <item.icon size={18} /> {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 max-w-[600px] mx-auto pb-20 min-w-0">
          {page === "admin" && isLoggedIn ? (
            <AdminDashboard onBack={handleBack} />
          ) : page === "model" && selectedModel ? (
            <ModelProfile model={selectedModel} onBack={handleBack} onSubscribe={setShowSubscribe} onAuthPrompt={() => setShowAuth(true)} isLoggedIn={isLoggedIn} />
          ) : page === "search" ? (
            <SearchView onModelClick={handleModelClick} />
          ) : (
            <>
              <div className="pt-4 px-3">
                <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className="rounded-full py-[7px] px-4.5 text-[13px] font-medium cursor-pointer whitespace-nowrap font-outfit transition-all"
                      style={{
                        background: activeCategory === cat ? "#c084fc" : "#1a1a1c",
                        color: activeCategory === cat ? "#fff" : "#888",
                        border: activeCategory === cat ? "none" : "1px solid rgba(255,255,255,0.04)",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 px-3">
                {POSTS.slice(0, 3).map(post => (
                  <PostCard key={post.id} post={post} onModelClick={handleModelClick} onSubscribe={setShowSubscribe} onAuthPrompt={() => setShowAuth(true)} isLoggedIn={isLoggedIn} />
                ))}

                <CtaBanner onAction={() => isLoggedIn ? setShowPremium(true) : setShowAuth(true)} type={isLoggedIn ? "premium" : "signup"} />

                {POSTS.slice(3, 6).map(post => (
                  <PostCard key={post.id} post={post} onModelClick={handleModelClick} onSubscribe={setShowSubscribe} onAuthPrompt={() => setShowAuth(true)} isLoggedIn={isLoggedIn} />
                ))}

                <CtaBanner onAction={() => setShowPremium(true)} type="premium" />

                {POSTS.slice(6).map(post => (
                  <PostCard key={post.id} post={post} onModelClick={handleModelClick} onSubscribe={setShowSubscribe} onAuthPrompt={() => setShowAuth(true)} isLoggedIn={isLoggedIn} />
                ))}

                <div className="text-center py-8">
                  <div className="w-8 h-8 rounded-full border-2 border-white/5 mx-auto mb-3 flex items-center justify-center">
                    <ChevronDown size={16} color="#555" />
                  </div>
                  <p className="text-[#555] text-[13px]">Carregando mais conteúdo...</p>
                </div>
              </div>
            </>
          )}
        </main>

        {/* DESKTOP SIDEBAR RIGHT */}
        <aside className="w-[300px] shrink-0 p-5 sticky top-14 h-[calc(100vh-56px)] overflow-y-auto hidden lg:block">
          <SidebarSuggestions onModelClick={handleModelClick} onAuthPrompt={() => setShowAuth(true)} isLoggedIn={isLoggedIn} />
          <TrendingSidebar />
        </aside>
      </div>

      {/* MOBILE NAV */}
      <MobileNav
        currentPage={page}
        setPage={(p) => {
          if (p === "premium") setShowPremium(true);
          else if (p === "profile") { if (!isLoggedIn) setShowAuth(true); }
          else setPage(p);
        }}
      />
    </div>
  );
}
