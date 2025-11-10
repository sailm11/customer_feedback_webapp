import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      <Navbar />
      <main className="pt-24 px-6 md:px-16 pb-12">
        <div className="bg-[#1e293b]/60 backdrop-blur-md border border-[#334155] rounded-2xl p-8 shadow-lg shadow-blue-900/20 transition-all duration-300 hover:shadow-blue-800/30">
          {children}
        </div>
      </main>
    </div>
  );
}
