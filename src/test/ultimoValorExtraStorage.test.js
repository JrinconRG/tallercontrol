import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TIPOS_EXTRA } from "../features/reparaciones/domain/entities/ExtraCofre";
import {
  guardarUltimoValorExtra,
  leerUltimoValorExtra,
} from "../features/reparaciones/utils/ultimoValorExtraStorage";

describe("ultimoValorExtraStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("stores the last value independently for each extra type", () => {
    guardarUltimoValorExtra(TIPOS_EXTRA.PINTURA, "25000");
    guardarUltimoValorExtra(TIPOS_EXTRA.EMPAQUE, "12000");

    expect(leerUltimoValorExtra(TIPOS_EXTRA.PINTURA)).toBe("25000");
    expect(leerUltimoValorExtra(TIPOS_EXTRA.EMPAQUE)).toBe("12000");
    expect(leerUltimoValorExtra(TIPOS_EXTRA.OTRO)).toBe("");
  });

  it("keeps storage failures from interrupting extra registration", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("storage unavailable");
      },
      setItem: () => {
        throw new Error("storage unavailable");
      },
    });

    expect(leerUltimoValorExtra(TIPOS_EXTRA.PINTURA)).toBe("");
    expect(() =>
      guardarUltimoValorExtra(TIPOS_EXTRA.PINTURA, "25000"),
    ).not.toThrow();
  });
});
