import "@testing-library/jest-dom";

describe("main bootstrap", () => {
  it("mounts App into #root", async () => {
    const root = document.createElement("div");
    root.id = "root";
    document.body.appendChild(root);

    await import("./main");

    // Expect some app text to be present
    expect(document.body.textContent).toContain("Jurislex");
  });
});