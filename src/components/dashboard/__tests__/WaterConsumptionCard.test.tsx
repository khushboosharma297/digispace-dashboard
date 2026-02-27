import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WaterConsumptionCard from "@/components/dashboard/WaterConsumptionCard";

describe("WaterConsumptionCard", () => {
  it("renders card title", () => {
    render(<WaterConsumptionCard />);
    expect(screen.getByText("Water Consumption")).toBeInTheDocument();
  });

  it("renders water volume", () => {
    render(<WaterConsumptionCard />);
    expect(screen.getByText("8.42")).toBeInTheDocument();
  });

  it("renders comparison text", () => {
    render(<WaterConsumptionCard />);
    expect(screen.getByText(/less water used/i)).toBeInTheDocument();
  });
});
