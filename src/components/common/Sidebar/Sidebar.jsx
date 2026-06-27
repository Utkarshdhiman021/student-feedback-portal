import SidebarHeader from "./SidebarHeader";
import SidebarItem from "./SidebarItem";
import { menu } from "./menu";

function Sidebar() {
  return (
    <aside className="h-screen w-72 border-r border-slate-200 bg-white px-5 py-6">
      <SidebarHeader />

      <nav className="mt-8 flex flex-col gap-2">
        {menu.map((item) => (
          <SidebarItem
            key={item.title}
            item={item}
          />
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;