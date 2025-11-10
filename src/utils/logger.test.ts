import { logger } from "./logger";

describe("logger (dev)", () => {
  const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
  const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
  const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
  const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

  afterEach(() => {
    debugSpy.mockClear();
    infoSpy.mockClear();
    warnSpy.mockClear();
    errorSpy.mockClear();
  });

  it("logs debug/info/warn in dev mode", () => {
    logger.debug("d");
    logger.info("i");
    logger.warn("w");
    expect(debugSpy).toHaveBeenCalled();
    expect(infoSpy).toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalled();
  });

  it("logs error with error object in dev mode", () => {
    const err = new Error("boom");
    logger.error("oops", err);
    expect(errorSpy).toHaveBeenCalled();
    const call = errorSpy.mock.calls[0];
    expect(call[1]).toBe(err);
  });
});