
import IntroductionContent from "@/Components/Phaco/Lessons/IntroductionContent";

export default function IntroductionPage() {
  return (
    <main className="min-h-screen bg-[#050b16] text-white">

      <div className="flex min-h-screen flex-col lg:flex-row">

        {/* MAIN CONTENT STARTS BESIDE SIDEBAR */}
        <div className="min-w-0 flex-1">
          <IntroductionContent />
        </div>

      </div>

    </main>
  );
}
