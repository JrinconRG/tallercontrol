import { describe, expect, it } from "vitest";
import { TIPOS_EXTRA } from "../features/reparaciones/domain/entities/ExtraCofre";
import { validarFormularioExtra } from "../features/reparaciones/utils/validarFormularioExtra";

describe("validarFormularioExtra", () => {
  const datosValidos = {
    seleccion: new Set(["proceso-1"]),
    tipo: TIPOS_EXTRA.PINTURA,
    descripcion: "",
    trabajadorId: "trabajador-1",
    valor: "25000",
  };

  it("accepts a complete extra form", () => {
    expect(validarFormularioExtra(datosValidos)).toBe("");
  });

  it("requires at least one selected process", () => {
    expect(
      validarFormularioExtra({
        ...datosValidos,
        seleccion: new Set(),
      }),
    ).toBe("Selecciona al menos un cofre");
  });

  it("requires a description for the other extra type", () => {
    expect(
      validarFormularioExtra({
        ...datosValidos,
        tipo: TIPOS_EXTRA.OTRO,
        descripcion: "   ",
      }),
    ).toBe("Escribe el nombre del trabajo");
  });

  it("requires a positive value", () => {
    expect(
      validarFormularioExtra({
        ...datosValidos,
        valor: "0",
      }),
    ).toBe("Escribe un valor mayor a cero");
  });
});
