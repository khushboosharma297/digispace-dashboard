import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import LightsCard from "@/components/dashboard/LightsCard";

describe("LightsCard", () => {
  it("renders Lights title", () => {
    render(<LightsCard />);
    expect(screen.getByText("Lights")).toBeInTheDocument();
  });

  it("renders the toggle button", () => {
    render(<LightsCard />);
    const toggles = screen.getAllByRole("button");
    expect(toggles.length).toBeGreaterThan(0);
  });
});
