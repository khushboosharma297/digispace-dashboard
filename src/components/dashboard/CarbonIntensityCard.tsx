import ReactECharts from "echarts-for-react";
import { Leaf } from "lucide-react";

const CarbonIntensityCard = () => {
  const option = {
    tooltip: {
      trigger: "item",
    },
    series: [
      {
        type: "pie",
        radius: ["55%", "80%"],
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "outside",
          formatter: "{d}%\n{b}",
          fontSize: 11,
          fontFamily: "Outfit",
          color: "hsl(170, 20%, 90%)",
          lineHeight: 14,
        },
        labelLine: {
          show: true,
          length: 10,
          length2: 15,
          lineStyle: {
            color: "hsl(170, 10%, 40%)",
          },
        },
        emphasis: {
          scale: false,
        },
        data: [
          {
            value: 30,
            name: "Coal",
            itemStyle: { color: "hsl(20, 50%, 45%)" },
          },
          {
            value: 20,
            name: "Hydro",
            itemStyle: { color: "hsl(30, 70%, 55%)" },
          },
          {
            value: 20,
            name: "Nuclear",
            itemStyle: { color: "hsl(168, 100%, 45%)" },
          },
          {
            value: 15,
            name: "Wind",
            itemStyle: { color: "hsl(260, 40%, 50%)" },
          },
          {
            value: 15,
            name: "Solar",
            itemStyle: { color: "hsl(200, 80%, 50%)" },
          },
        ],
      },
    ],
    graphic: [
      {
        type: "text",
        left: "center",
        top: "42%",
        style: {
          text: "95gm",
          fontSize: 22,
          fontWeight: 600,
          fontFamily: "Outfit",
          fill: "hsl(170, 20%, 90%)",
          textAlign: "center",
        },
      },
      {
        type: "text",
        left: "center",
        top: "54%",
        style: {
          text: "CO2/kWh",
          fontSize: 11,
          fontWeight: 300,
          fontFamily: "Outfit",
          fill: "hsl(170, 10%, 55%)",
          textAlign: "center",
        },
      },
    ],
  };

  return (
    <div className="bg-card rounded-2xl p-5 border border-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Leaf size={16} className="text-muted-foreground" />
          <span className="text-base font-medium text-foreground">
            Carbon Intensity
          </span>
        </div>
        <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
          Current
        </span>
      </div>
      <div className="flex-1">
        <ReactECharts
          option={option}
          style={{ height: "250px", width: "100%" }}
        />
      </div>
    </div>
  );
};

export default CarbonIntensityCard;
