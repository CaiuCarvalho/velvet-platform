export const MODELS = [
  { id: 1, name: "Isabella Moraes", handle: "@isabellamoraes", avatar: "IM", banner: "#1a0a2e", bio: "✨ Modelo profissional | SP | Conteúdo exclusivo toda semana", followers: "42.3K", posts: 847, likes: "128K", price: 19.90, color: "#c084fc", verified: true, tags: ["fitness", "lifestyle", "fashion"] },
  { id: 2, name: "Carolina Viera", handle: "@carolinaviera", avatar: "CV", banner: "#0a1628", bio: "📸 Fotografia artística | Conteúdo premium diário", followers: "38.1K", posts: 623, likes: "95K", price: 24.90, color: "#f472b6", verified: true, tags: ["artistic", "photography", "exclusive"] },
  { id: 3, name: "Mariana Costa", handle: "@marianacosta", avatar: "MC", banner: "#1a0a0a", bio: "🔥 Top criadora | Conteúdo que você não encontra em outro lugar", followers: "67.8K", posts: 1243, likes: "312K", price: 29.90, color: "#fb923c", verified: true, tags: ["premium", "daily", "exclusive"] },
  { id: 4, name: "Beatriz Lima", handle: "@beatrizlima", avatar: "BL", banner: "#0a1a0a", bio: "💎 Ensaios exclusivos | Lifestyle premium", followers: "29.5K", posts: 456, likes: "67K", price: 14.90, color: "#34d399", verified: false, tags: ["ensaios", "lifestyle"] },
  { id: 5, name: "Fernanda Alves", handle: "@fernandaalves", avatar: "FA", banner: "#1a1a0a", bio: "⭐ Criadora verificada | Novos conteúdos toda semana", followers: "51.2K", posts: 934, likes: "201K", price: 19.90, color: "#facc15", verified: true, tags: ["verified", "weekly", "premium"] },
  { id: 6, name: "Camila Rodrigues", handle: "@camilarodrigues", avatar: "CR", banner: "#0a0a1a", bio: "🌙 Ensaios artísticos | Fotografia profissional", followers: "33.7K", posts: 567, likes: "89K", price: 19.90, color: "#60a5fa", verified: true, tags: ["art", "photo", "model"] },
];

export const POSTS = [
  { id: 1, modelId: 1, type: "image", locked: true, lockLevel: "premium", likes: 2847, comments: 134, views: 12400, caption: "Novo ensaio especial ✨ Vocês pediram e eu entreguei...", time: "2h", gradient: "linear-gradient(135deg, #667eea33, #764ba233)", tags: ["ensaio", "exclusivo"] },
  { id: 2, modelId: 3, type: "video", locked: false, lockLevel: "free", likes: 5623, comments: 289, views: 34500, caption: "Preview do ensaio de hoje 🔥 O completo só para assinantes!", time: "4h", gradient: "linear-gradient(135deg, #f093fb33, #f5576c33)", tags: ["preview", "grátis"] },
  { id: 3, modelId: 2, type: "album", locked: true, lockLevel: "exclusive", likes: 1934, comments: 87, views: 8900, caption: "Álbum completo — 48 fotos exclusivas do ensaio na praia 📸", time: "6h", gradient: "linear-gradient(135deg, #4facfe33, #00f2fe33)", albumCount: 48, tags: ["álbum", "praia"] },
  { id: 4, modelId: 5, type: "image", locked: true, lockLevel: "premium", likes: 3201, comments: 156, views: 15600, caption: "Conteúdo que vocês não vão querer perder 💎", time: "8h", gradient: "linear-gradient(135deg, #a18cd133, #fbc2eb33)", tags: ["premium"] },
  { id: 5, modelId: 4, type: "image", locked: false, lockLevel: "preview", likes: 1456, comments: 67, views: 6700, caption: "Sneak peek do próximo ensaio... quem quer ver mais? 👀", time: "10h", gradient: "linear-gradient(135deg, #30cfd033, #330867aa)", tags: ["preview"] },
  { id: 6, modelId: 6, type: "video", locked: true, lockLevel: "premium", likes: 4521, comments: 213, views: 23400, caption: "Vídeo exclusivo — making of do último ensaio 🎬", time: "12h", gradient: "linear-gradient(135deg, #a8edea33, #fed6e333)", tags: ["vídeo", "making-of"] },
  { id: 7, modelId: 1, type: "image", locked: true, lockLevel: "exclusive", likes: 6734, comments: 345, views: 41200, caption: "O ensaio mais pedido de todos os tempos finalmente saiu 🔥", time: "1d", gradient: "linear-gradient(135deg, #ffecd233, #fcb69f33)", tags: ["top", "exclusivo"] },
  { id: 8, modelId: 3, type: "album", locked: true, lockLevel: "premium", likes: 8912, comments: 467, views: 56700, caption: "Coletânea especial — melhores fotos do mês 📷", time: "1d", albumCount: 32, gradient: "linear-gradient(135deg, #ff9a9e33, #fecfef33)", tags: ["coletânea", "mensal"] },
  { id: 9, modelId: 2, type: "image", locked: false, lockLevel: "free", likes: 2134, comments: 98, views: 11200, caption: "Bom dia! Preview gratuito pra animar a semana 💕", time: "2d", gradient: "linear-gradient(135deg, #c3cfe233, #f5f7fa33)", tags: ["grátis", "preview"] },
  { id: 10, modelId: 5, type: "video", locked: true, lockLevel: "premium", likes: 3876, comments: 178, views: 19800, caption: "Bastidores que só assinantes podem ver 🎥", time: "2d", gradient: "linear-gradient(135deg, #e0c3fc33, #8ec5fc33)", tags: ["bastidores"] },
];

export const CATEGORIES = ["Todos", "Trending", "Novos", "Ensaios", "Vídeos", "Lifestyle", "Fashion", "Fitness", "Artístico"];

export const formatNum = (n) => {
  if (typeof n === "string") return n;
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
};
