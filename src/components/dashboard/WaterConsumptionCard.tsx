import { Droplets, ArrowDown } from "lucide-react";

const WaterConsumptionCard = () => {
  return (
    <div className="bg-card rounded-2xl p-5 border border-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Droplets size={16} className="text-muted-foreground" />
          <span className="text-base font-medium text-foreground">
            Water Consumption
          </span>
        </div>
        <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
          Yesterday
        </span>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center">
          <Droplets size={20} className="text-primary" />
        </div>
        <div className="bg-secondary rounded-xl px-8 py-3">
          <span className="text-4xl font-semibold text-foreground">8.42</span>
          <span className="text-lg font-light text-muted-foreground ml-1">
            m³
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-primary">
          <ArrowDown size={14} />
          <span className="font-light">
            <strong className="font-medium">1.2m³</strong> less water used
            compare to last tuesday
          </span>
        </div>
      </div>
    </div>
  );
};

export default WaterConsumptionCard;
