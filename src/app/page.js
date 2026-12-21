import Features from "@/Components/Home/Features";
import Hero from "@/Components/Home/Hero";
import Modules from "@/Components/Home/Modules";


export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050b16] text-white">

      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Hero/>
        <Modules/>
        <Features/>
      
      </div>

    </main>
  );
}