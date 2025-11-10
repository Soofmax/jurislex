import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ErrorBoundary } from "./errorBoundary";
import { logger } from "./logger";
import React from "react";

function Bomb() {
  throw new Error("Boom!");
}

describe("ErrorBoundary", () => {
  it("renders children when no error", () => {
    render(
      <ErrorBoundary fallback={<div>fallback</div>}>
        <div>content</div>
      </ErrorBoundary>
    );
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("catches error and renders fallback", () => {
    const spy = vi.spyOn(logger, "error").mockImplementation(() => {});
    render(
      <ErrorBoundary fallback={<div>fallback</div>}>
        <Bomb />
      </ErrorBoundary>
    );
    expect(screen.getByText("fallback")).toBeInTheDocument();
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});