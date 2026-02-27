import ReactECharts from "echarts-for-react";
import { AlignJustify } from "lucide-react";
import { useState } from "react";

const LightsCard = () => {
  const [isOn, setIsOn] = useState(true);

  const option = {
    series: [
      {
        type: "gauge",
        startAngle: 200,
        endAngle: -20,
        min: 2700,
        max: 5000,
        pointer: {
          show: true,
          length: "50%",
          width: 4,
          itemStyle: {
            color: "hsl(168, 100%, 45%)",
          },
        },
        anchor: {
          show: true,
          size: 12,
          itemStyle: {
            color: "hsl(168, 100%, 45%)",
            borderWidth: 2,
            borderColor: "hsl(168, 100%, 45%)",
          },
        },
        progress: {
          show: true,
          width: 12,
          itemStyle: {
            color: "hsl(168, 100%, 45%)",
          },
        },
        axisLine: {
          lineStyle: {
            width: 12,
            color: [[1, "hsl(185, 15%, 20%)"]],
          },
        },
        axisTick: {
          show: true,
          distance: -20,
          length: 6,
          lineStyle: {
            color: "hsl(170, 10%, 40%)",
            width: 1,
          },
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        detail: {
          fontSize: 32,
          fontFamily: "Outfit",
          fontWeight: 600,
          color: "hsl(168, 100%, 45%)",
          offsetCenter: [0, "10%"],
          formatter: "{value}k",
          valueAnimation: true,
        },
        title: {
          show: false,
        },
        data: [{ value: 4300 }],
      },
    ],
  };

  return (
    <div className="bg-card rounded-2xl p-5 border border-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <AlignJustify size={16} className="text-muted-foreground" />
          <span className="text-base font-medium text-foreground">Lights</span>
        </div>
        <button
          onClick={() => setIsOn(!isOn)}
          className={`w-12 h-6 rounded-full relative transition-colors ${
            isOn ? "bg-primary" : "bg-secondary"
          }`}
        >
          <div
            className={`w-5 h-5 rounded-full bg-background absolute top-0.5 transition-transform ${
              isOn ? "translate-x-6" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>
      <div className="flex-1 flex items-center justify-center relative">
        <ReactECharts
          option={option}
          style={{ height: "220px", width: "100%" }}
        />
      </div>
      <div className="flex justify-between px-6 text-sm text-muted-foreground font-light">
        <span>2700k</span>
        <span>5000k</span>
      </div>
    </div>
  );
};

export default LightsCard;
