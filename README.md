# Velvet — Premium Content Platform

Plataforma moderna de assinatura de mídia premium, focada em monetização de conteúdo exclusivo. Interface inspirada no Twitter/X com feed infinito, sistema de bloqueio de mídia, assinaturas e painel administrativo.

## Stack

- **Next.js 14** — Framework React com App Router
- **Tailwind CSS 3** — Styling utilitário
- **Lucide React** — Ícones
- **Google Fonts (Outfit)** — Tipografia

## Funcionalidades

- 🔒 Age Gate com verificação de maioridade
- 📱 Feed vertical infinito estilo Twitter/X
- 🎨 Sistema de bloqueio de mídia (free/preview/premium/exclusive)
- 👤 Perfis de criadoras com feed individual
- 💳 Modal de assinatura individual e Premium Global
- 🔐 Autenticação (login/cadastro/social login)
- ❤️ Likes, comentários, views, bookmarks
- 🔍 Busca com filtros e categorias
- 📊 Painel administrativo com métricas
- 📱 Mobile-first com navegação bottom bar
- 🖥️ Layout responsivo com sidebars desktop

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Estrutura

```
src/
├── app/
│   ├── globals.css      # Estilos globais + Tailwind
│   ├── layout.js        # Root layout
│   └── page.js          # Página principal
├── components/
│   ├── AgeGate.js       # Verificação de idade
│   ├── AuthModal.js     # Login / Cadastro
│   ├── SubscribeModal.js # Assinatura individual
│   ├── PremiumModal.js  # Plano premium global
│   ├── PostCard.js      # Card de post + LockedMedia
│   ├── ModelProfile.js  # Perfil da criadora
│   ├── AdminDashboard.js # Painel admin
│   ├── SearchView.js    # Explorar / Busca
│   └── Shared.js        # Sidebar, CTAs, MobileNav
└── lib/
    └── data.js          # Dados mock (modelos, posts)
```

## Deploy

Pronto para deploy na Vercel:

```bash
npm run build
```

## Licença

Proprietary — Todos os direitos reservados.
