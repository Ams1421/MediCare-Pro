import Sidebar from "./Sidebar/Sidebar";
import Navbar from "./Navbar/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
