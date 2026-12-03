import { describe, expect, it } from "vitest";
import {
  calcularPosicionCursorTarifa,
  formatearTarifa,
  normalizarEntradaTarifa,
} from "./tarifaInput";

describe("formatearTarifa", () => {
  it("adds thousands separators to integer values", () => {
    expect(formatearTarifa("1000")).toBe("1.000");
  });

  it("formats decimals with the Colombian decimal separator", () => {
    expect(formatearTarifa("1234.50")).toBe("1.234,50");
  });
});

describe("normalizarEntradaTarifa", () => {
  it("removes thousands separators from formatted values", () => {
    expect(normalizarEntradaTarifa("1.000")).toBe("1000");
    expect(normalizarEntradaTarifa("1.234.567,50")).toBe("1234567.50");
  });

  it("continues accepting a period as a decimal separator", () => {
    expect(normalizarEntradaTarifa("12.5")).toBe("12.5");
  });
});

describe("calcularPosicionCursorTarifa", () => {
  it("keeps the cursor at the end after inserting a thousands separator", () => {
    expect(calcularPosicionCursorTarifa("1000", 4, "1.000")).toBe(5);
  });
});
