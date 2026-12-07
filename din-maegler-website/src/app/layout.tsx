import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Din Mægler",
  description: "Vi har fulgt danskerne hjem i snart 4 årtier",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="da"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
