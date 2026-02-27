import ReactECharts from "echarts-for-react";
import { Zap, MoreVertical } from "lucide-react";

const EnergyConsumptionCard = () => {
  const days = ["M", "T", "W", "T", "F", "S", "Today"];
  const values = [85, 120, 65, 130, 140, 95, 70];

  const option = {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "none" },
    },
    grid: {
      left: "3%",
      right: "3%",
      bottom: "12%",
      top: "8%",
      containLabel: false,
    },
    xAxis: {
      type: "category",
      data: days,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: "hsl(170, 10%, 55%)",
        fontSize: 12,
        fontFamily: "Outfit",
      },
    },
    yAxis: {
      type: "value",
      show: false,
    },
    series: [
      {
        data: values,
        type: "bar",
        barWidth: "40%",
        itemStyle: {
          color: "hsl(168, 100%, 45%)",
          borderRadius: [4, 4, 0, 0],
        },
        emphasis: {
          itemStyle: {
            color: "hsl(168, 100%, 55%)",
          },
        },
      },
    ],
  };

  return (
    <div className="bg-card rounded-2xl p-5 border border-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Zap size={16} className="text-primary" />
          <span className="text-base font-medium text-foreground">
            Energy Consumption
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
            Last 7 Day
          </span>
          <MoreVertical size={16} className="text-muted-foreground" />
        </div>
      </div>
      <div className="flex-1">
        <ReactECharts
          option={option}
          style={{ height: "220px", width: "100%" }}
        />
      </div>
    </div>
  );
};

export default EnergyConsumptionCard;
