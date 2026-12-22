
import AnatomyLessonSidebar from "@/Components/Anatomy/Lessons/AnatomyLessonSidebar";

export default function AnatomyLessonsLayout({ children }) {
  return (
    <main className="min-h-screen bg-[#050b16] text-white">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)]">

        {/* Left Sidebar */}
        <AnatomyLessonSidebar />

        {/* Chapter Content */}
        <div className="min-w-0 px-4 py-8 sm:px-6 lg:px-10">
          {children}
        </div>

      </div>
    </main>
  );
}
