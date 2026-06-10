import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "AuthorLab | Ethical AI Writing Refinement",
  description: "Refine AI-assisted writing for clarity, readability, tone, and responsible originality support."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <ToastProvider>
          <div className="min-h-screen bg-background">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
