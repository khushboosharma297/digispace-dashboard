import ReactECharts from "echarts-for-react";
import { Users } from "lucide-react";

const FootfallCard = () => {
  const days = ["M", "T", "W", "T", "F", "S", "Today"];
  const values = [110, 125, 105, 120, 115, 100, 105];

  const option = {
    tooltip: {
      trigger: "axis",
    },
    grid: {
      left: "12%",
      right: "5%",
      bottom: "15%",
      top: "8%",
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
      min: 0,
      max: 150,
      interval: 25,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        lineStyle: {
          color: "hsl(185, 15%, 16%)",
          type: "solid",
        },
      },
      axisLabel: {
        color: "hsl(170, 10%, 55%)",
        fontSize: 11,
        fontFamily: "Outfit",
      },
    },
    series: [
      {
        data: values,
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        showSymbol: false,
        lineStyle: {
          color: "hsl(168, 100%, 45%)",
          width: 2,
        },
        itemStyle: {
          color: "hsl(168, 100%, 45%)",
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "hsla(168, 100%, 45%, 0.15)" },
              { offset: 1, color: "hsla(168, 100%, 45%, 0)" },
            ],
          },
        },
        emphasis: {
          showSymbol: true,
        },
      },
    ],
  };

  return (
    <div className="bg-card rounded-2xl p-5 border border-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users size={16} className="text-muted-foreground" />
          <span className="text-base font-medium text-foreground">
            Footfall
          </span>
        </div>
        <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
          Last 7 Day
        </span>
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

export default FootfallCard;
