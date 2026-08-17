import Sidebar from "./Sidebar/Sidebar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <div className="min-h-screen px-4 pb-6 pt-20 sm:px-6 sm:pb-6 sm:pt-20 md:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}