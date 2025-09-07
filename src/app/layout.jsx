import { Rubik, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Image from "next/image";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

const jetBrains_mono = JetBrains_Mono({
  variable: "--font-jetBrains_mono",
  subsets: ["latin"],
})

export const metadata = {
  title: "ToolKitty",
  description: "Your developer toolkit",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${rubik.variable} ${jetBrains_mono.variable}`}>
        <header className="header">
          <div className="title-container">
            <Image
            src='/icons/toolkitty-logo.svg'
            width={50}
            height={50}
            alt="logo"
          />
          <h1>Your Developer ToolKit<span>{'{ty}'}</span></h1>
          </div>
          <Navbar />
        </header>
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
