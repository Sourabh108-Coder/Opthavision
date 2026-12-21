import PhacoChapters from "@/Components/Phaco/PhacoChapters";
import PhacoFeatures from "@/Components/Phaco/PhacoFeatures";
import PhacoHero from "@/Components/Phaco/PhacoHero";
import PhacoOverview from "@/Components/Phaco/PhacoOverview";

export default function PhacoPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050b16] text-white">

      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      </div>

      <div className="relative z-10">
        <PhacoHero/>
        <PhacoOverview/>
        <PhacoChapters/>
        <PhacoFeatures/>
      </div>

    </main>
  );
}
