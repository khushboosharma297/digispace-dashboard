import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import DashboardGrid from "@/components/dashboard/DashboardGrid";

describe("DashboardGrid", () => {
  it("renders all children", () => {
    render(
      <DashboardGrid>
        <div>Card 1</div>
        <div>Card 2</div>
        <div>Card 3</div>
        <div>Card 4</div>
        <div>Card 5</div>
      </DashboardGrid>
    );
    expect(screen.getByText("Card 1")).toBeInTheDocument();
    expect(screen.getByText("Card 5")).toBeInTheDocument();
  });

  it("adapts layout for 3 cards", () => {
    const { container } = render(
      <DashboardGrid>
        <div>A</div>
        <div>B</div>
        <div>C</div>
      </DashboardGrid>
    );
    expect(container.querySelector(".grid-cols-3")).toBeTruthy();
  });

  it("adapts layout for 4 cards to 2x2 grid", () => {
    const { container } = render(
      <DashboardGrid>
        <div>A</div>
        <div>B</div>
        <div>C</div>
        <div>D</div>
      </DashboardGrid>
    );
    expect(container.querySelector(".grid-cols-2")).toBeTruthy();
  });
});
