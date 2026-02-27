import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "@/components/dashboard/Header";

describe("Header", () => {
  it("renders DigiSpace logo text", () => {
    render(<Header />);
    expect(screen.getByText("DigiSpace")).toBeInTheDocument();
  });

  it("renders user avatar", () => {
    render(<Header />);
    expect(screen.getByAltText("User avatar")).toBeInTheDocument();
  });
});
