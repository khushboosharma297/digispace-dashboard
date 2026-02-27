import { ReactNode } from "react";

interface DashboardGridProps {
  children: ReactNode[];
}

const DashboardGrid = ({ children }: DashboardGridProps) => {
  const count = children.length;

  // Adaptive grid based on number of cards
  const getGridClass = () => {
    if (count <= 2) return "grid-cols-2";
    if (count <= 3) return "grid-cols-3";
    return "grid-cols-3";
  };

  // For 5 cards: first row 3 cols (span logic), second row 2 cols
  // For 4 cards: 2x2
  // For 3 cards: 1x3
  if (count === 5) {
    return (
      <div className="flex flex-col gap-5 flex-1">
        <div className="grid grid-cols-6 gap-5" style={{ minHeight: "320px" }}>
          <div className="col-span-2">{children[0]}</div>
          <div className="col-span-2">{children[1]}</div>
          <div className="col-span-2">{children[2]}</div>
        </div>
        <div className="grid grid-cols-2 gap-5" style={{ minHeight: "320px" }}>
          <div>{children[3]}</div>
          <div>{children[4]}</div>
        </div>
      </div>
    );
  }

  if (count === 4) {
    return (
      <div className="grid grid-cols-2 gap-5 flex-1">
        {children.map((child, i) => (
          <div key={i} style={{ minHeight: "300px" }}>
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid ${getGridClass()} gap-5 flex-1`}>
      {children.map((child, i) => (
        <div key={i} style={{ minHeight: "300px" }}>
          {child}
        </div>
      ))}
    </div>
  );
};

export default DashboardGrid;
