import { Bell, Search } from "lucide-react";

const Navbar = () => {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-2">
        <Search size={18} />
        <input
          placeholder="Search..."
          className="outline-none"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell className="cursor-pointer" />

        <img
          src="https://i.pravatar.cc/100"
          className="h-10 w-10 rounded-full"
          alt="User"
        />
      </div>
    </header>
  );
};

export default Navbar;