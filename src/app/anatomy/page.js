
import AnatomyHero from "@/Components/Anatomy/AnatomyHero";
import AnatomyOverview from "@/Components/Anatomy/AnatomyOverview";
import AnatomyChapters from "@/Components/Anatomy/AnatomyChapters";
import AnatomyFeatures from "@/Components/Anatomy/AnatomyFeatures";

export default function AnatomyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050b16] text-white">

      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      </div>

      <div className="relative z-10">
        <AnatomyHero />
        <AnatomyOverview />
        <AnatomyChapters />
        <AnatomyFeatures />
      </div>

    </main>
  );
}
