import { Home, PieChart, LayoutGrid } from "lucide-react";
import { useState } from "react";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const Sidebar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const navItems: NavItem[] = [
    { icon: <Home size={24} />, label: "Home" },
    { icon: <PieChart size={24} />, label: "Analyse" },
    { icon: <LayoutGrid size={24} />, label: "Control" },
  ];

  return (
    <aside className="flex flex-col items-center w-[100px] min-h-screen bg-background pt-[120px] gap-2">
      {navItems.map((item, index) => (
        <button
          key={item.label}
          onClick={() => setActiveIndex(index)}
          className={`flex flex-col items-center gap-1.5 py-4 px-3 rounded-lg w-[72px] transition-colors ${
            index === activeIndex
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {item.icon}
          <span className="text-xs font-medium">{item.label}</span>
        </button>
      ))}
    </aside>
  );
};

export default Sidebar;
