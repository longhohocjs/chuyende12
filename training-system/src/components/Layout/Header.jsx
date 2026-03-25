export default function Header() {
  return (
    <header className="h-16 bg-[#0A3D62] flex items-center px-8 fixed w-full z-10 border-b border-blue-900">
      <div className="flex-1" />
      <div className="flex items-center gap-6 text-white">
        <div className="text-sm">Học kỳ 2025.1</div>
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30">
          🛎️
        </div>
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30">
          👤
        </div>
      </div>
    </header>
  );
}
