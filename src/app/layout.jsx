import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WorkstationProvider } from "../context/WorkstationContext";
import { ReadAloudProvider } from "../context/ReadAloudContext";
import AppShell from "../components/shell/AppShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Behavioral Intelligence & Communication Atlas",
  description:
    "Personal executive communication encyclopedia: Communication Mastery (Craft + Six-Minute X-Ray + Ellipsis Manual) and The Sanctuary (closeness track).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <WorkstationProvider>
          <ReadAloudProvider>
            <AppShell>{children}</AppShell>
          </ReadAloudProvider>
        </WorkstationProvider>
      </body>
    </html>
  );
}
