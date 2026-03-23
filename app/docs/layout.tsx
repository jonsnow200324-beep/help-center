 import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <Sidebar />
      <main className="ml-64 mt-14 min-h-screen">
        {children}
      </main>
    </div>
  );
}

