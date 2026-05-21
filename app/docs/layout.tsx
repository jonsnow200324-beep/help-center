import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <Sidebar />
      <main className="ml-64 mt-14 min-h-screen text-slate-900 dark:text-slate-100">
        {children}
      </main>
    </div>
  );
}
