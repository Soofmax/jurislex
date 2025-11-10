import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders brand name in header", () => {
    render(<App />);
    expect(screen.getAllByText("Jurislex")[0]).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: "Expertise" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "À Propos" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });

  it("renders hero heading and CTA buttons", () => {
    render(<App />);
    expect(
      screen.getByText(/Le Droit au service de votre/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Consulter nos experts/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /En savoir plus/i })
    ).toBeInTheDocument();
  });

  it("renders footer contact details", () => {
    render(<App />);
    expect(screen.getByText("+33 1 42 68 90 00")).toBeInTheDocument();
    expect(screen.getByText("contact@jurislex.fr")).toBeInTheDocument();
    expect(screen.getByText(/75008 Paris/i)).toBeInTheDocument();
  });
});