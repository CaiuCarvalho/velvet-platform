import "./globals.css";

export const metadata = {
  title: "Velvet — Premium Content Platform",
  description: "Plataforma premium de conteúdo exclusivo de criadoras",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
