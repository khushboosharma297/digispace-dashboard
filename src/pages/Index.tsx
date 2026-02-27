import Header from "@/components/dashboard/Header";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardGrid from "@/components/dashboard/DashboardGrid";
import LightsCard from "@/components/dashboard/LightsCard";
import WaterConsumptionCard from "@/components/dashboard/WaterConsumptionCard";
import CarbonIntensityCard from "@/components/dashboard/CarbonIntensityCard";
import EnergyConsumptionCard from "@/components/dashboard/EnergyConsumptionCard";
import FootfallCard from "@/components/dashboard/FootfallCard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background w-[1440px] mx-auto">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 px-5 pb-8">
          <DashboardGrid>
            <LightsCard />
            <WaterConsumptionCard />
            <CarbonIntensityCard />
            <EnergyConsumptionCard />
            <FootfallCard />
          </DashboardGrid>
        </main>
      </div>
    </div>
  );
};

export default Index;
