import { WeddingProvider } from "@/contexts/wedding-context";
import "./globals.css";
import BackgroundPolaroids from "./shared/components/composites/background-polaroids";
import { Kalam } from 'next/font/google';

const kalam = Kalam({ 
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={kalam.className}>
      <body className="antialiased font-sans min-h-screen max-w-full flex items-center justify-center p-4 sm:p-6 md:p-8 bg-primary relative overflow-x-hidden">
        <WeddingProvider>
          <BackgroundPolaroids />
          {children}
        </WeddingProvider>
      </body>
    </html>
  );
}
