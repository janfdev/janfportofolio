import { FloatingMusicPlayer } from "@/components/floating-music-player";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteBrandPreloader } from "@/components/design-engineer/BrandPreloader";
import { ContactDock } from "@/components/design-engineer/ContactDock";
import { ModeToggle } from "@/components/mode-toggle";
import Navbar from "@/components/navbar";

// Layout situs publik: single-column editorial dengan BrandPreloader, Floating Dock navigasi, Contact/Theme dock, smooth scroll, dan audio player
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <div className="relative w-full min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
        <SiteBrandPreloader />

        {/* Floating Desktop Left Dock (Contact + Theme Toggle) */}
        <aside
          className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-1.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/90 p-1.5 backdrop-blur-md shadow-[var(--shadow-float)]"
          aria-label="Contact and theme dock"
        >
          <ContactDock placement="dock" align="start" />
          <div className="h-6 w-px bg-[var(--color-border)]" aria-hidden="true" />
          <ModeToggle />
        </aside>

        {children}

        {/* Centered Navigation Dock (Desktop & Mobile) */}
        <Navbar />
        <FloatingMusicPlayer />
      </div>
    </SmoothScroll>
  );
}
