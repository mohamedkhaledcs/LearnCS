import type { Metadata } from "next";
import { Sidebar } from "@/components/platform/sidebar";
import { AuthGuard } from "@/components/providers/auth-guard";

export const metadata: Metadata = {
  title: "Platform | LearnCS",
  description: "LearnCS Learning Platform",
};

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex flex-col md:flex-row min-h-screen bg-neutral-950 text-foreground selection:bg-indigo-500/30">
        <Sidebar />
        <div className="flex flex-1 flex-col min-w-0 relative overflow-x-hidden">
          {/* Ambient platform aura layers */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[960px] h-[540px] bg-indigo-600/8 rounded-full blur-[130px] pointer-events-none z-0" />
          <div className="absolute bottom-0 right-0 w-[720px] h-[460px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

          {/* Subtle dot grid texture */}
          <div
            className="absolute inset-0 pointer-events-none z-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage: "linear-gradient(to bottom, black 35%, transparent 100%)"
            }}
          />

          <main className="flex-1 px-3 py-5 sm:px-6 md:py-8 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto w-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
