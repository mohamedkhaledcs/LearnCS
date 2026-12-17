import type { Metadata } from "next";
import { Sidebar } from "@/components/platform/sidebar";
import { AuthGuard } from "@/components/providers/auth-guard";

export const metadata: Metadata = {
  title: {
    absolute: "LearnCS | Platform",
  },
  description: "LearnCS Learning Platform",
};

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex flex-col md:flex-row min-h-screen bg-zinc-950 text-foreground selection:bg-indigo-500/30">
        <Sidebar />
        <div className="flex flex-1 flex-col min-w-0 relative overflow-x-hidden">
          {/* Calm top radial wash instead of heavy glowing blobs */}
          <div className="absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.06),transparent_70%)] pointer-events-none z-0" />

          <main className="flex-1 px-4 py-6 sm:px-6 md:py-8 lg:px-10 relative z-10">
            <div className="max-w-6xl mx-auto w-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
