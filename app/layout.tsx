import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://retroboss.munhra.com.br"),
  title: "Retro Boss — MunhraSoft Games",
  description:
    "Retro Boss is an action RPG for Android. Control monsters, defend your dungeon and defeat waves of invading heroes.",
  icons: {
    icon: "/retroboss-icon.png",
    shortcut: "/retroboss-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Retro Boss",
    title: "Retro Boss — You Are the Boss",
    description:
      "Control monsters, defend your dungeon and defeat waves of invading heroes.",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "Retro Boss faces an invading hero inside the dungeon.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Retro Boss — You Are the Boss",
    description:
      "Control monsters, defend your dungeon and defeat waves of invading heroes.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
