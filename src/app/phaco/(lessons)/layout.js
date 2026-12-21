import LessonSidebar from "@/Components/Phaco/Lessons/LessonSidebar";


export default function PhacoLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#050b16] text-white">

      <div className="flex min-h-screen flex-col lg:flex-row">

        {/* SHARED SIDEBAR */}
        <LessonSidebar/>

        {/* CHAPTER CONTENT */}
        <main className="min-w-0 flex-1">
          {children}
        </main>

      </div>

    </div>
  );
}
